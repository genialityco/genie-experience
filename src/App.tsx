/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState, useCallback } from "react";

// Componentes de las etapas
import {
  StartScreen,
  Stage1Lamp,
  Stage2Form,
  Stage3Camera,
  Stage4PhotoPreview,
  Stage4Loading,
  Stage5Reveal,
  Stage6Complete,
} from "./components";

/**
 * App.tsx – MVP completo con 6 etapas (fix revelado)
 * 1) Soplar para liberar al genio (latch + progreso)
 * 2) Formulario (nombre + deseo) + sensibilidad
 * 3) Cámara y captura
 * 4) Previsualización
 * 5) Revelado con arena (BORRADO CONTINUO mientras soplas)
 * 6) Completo
 *
 * Cambios clave vs versión anterior:
 * - Redibujado de foto ahora es ASÍNCRONO con Promise para evitar race-condition.
 * - initSandLayer se dispara SOLO después que la imagen terminó de cargar y el canvas tiene dimensiones correctas.
 * - Flag sandReady para no intentar borrar arena antes de inicializarla.
 * - En etapa 5 no usamos un contador artificial; borramos por frame mientras soplas.
 */

export default function App() {
  const [started, setStarted] = useState(false);
  const [stage, setStage] = useState<1 | 2 | 3 | 4 | 4.5 | 5 | 6>(1);

  // ---- Micrófono ----
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const stageRef = useRef<1 | 2 | 3 | 4 | 4.5 | 5 | 6>(1);
  const photoTakenRef = useRef(false);
  const sandReadyRef = useRef(false);

  const [micStatus, setMicStatus] = useState<"idle" | "ok" | "denied">("idle");
  const [blowDetected, setBlowDetected] = useState(false);

  // Progreso (solo útil en etapa 1 visualmente)
  const [blowProgress, setBlowProgress] = useState(0);
  const [isBlowing, setIsBlowing] = useState(false);
  const [currentRMS, setCurrentRMS] = useState(0);

  // Sensibilidad (RMS 0..1)
  const [threshold, setThreshold] = useState(0.1);

  // ---- Momento 1 ----
  const [genieRevealed, setGenieRevealed] = useState(false);
  const [genieTriggered, setGenieTriggered] = useState(false);

  // ---- Momento 2 ----
  const [name, setName] = useState("");
  const [wish, setWish] = useState("");

  // ---- Momento 3/4/5 ----
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const photoCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sandCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [photoTaken, setPhotoTaken] = useState(false);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [revealedPct, setRevealedPct] = useState(0);
  const [sandReady, setSandReady] = useState(false);

  // Mantener refs sincronizados con states
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    photoTakenRef.current = photoTaken;
  }, [photoTaken]);

  useEffect(() => {
    sandReadyRef.current = sandReady;
  }, [sandReady]);

  // Arranque (mic)
  const handleStart = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      const ctx = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      source.connect(analyser);
      analyserRef.current = analyser;
      setMicStatus("ok");
      setStarted(true);
      loopAudio();
    } catch (e) {
      console.error(e);
      setMicStatus("denied");
      setStarted(true);
    }
  };

  // Loop de audio
  const loopAudio = () => {
    if (!analyserRef.current) return;
    const analyser = analyserRef.current;
    const buffer = new Uint8Array(analyser.fftSize);

    const tick = () => {
      analyser.getByteTimeDomainData(buffer);
      let sum = 0;
      for (let i = 0; i < buffer.length; i++) {
        const v = (buffer[i] - 128) / 128; // -1..1
        sum += v * v;
      }
      const rms = Math.sqrt(sum / buffer.length);
      setCurrentRMS(Number(rms.toFixed(4)));

      const blowing = rms > threshold;
      const currentStage = stageRef.current;

      if (blowing) {
        if (!isBlowing) {
          setIsBlowing(true);
          setBlowDetected(true);
        }

        // ETAPA 1: progreso + disparo único
        if (currentStage === 1 && !genieTriggered) {
          setBlowProgress((prev) => {
            const next = Math.min(100, prev + 1.6);
            if (next >= 100 && prev < 100) {
              triggerGenieOnce();
              return 0;
            }
            return next;
          });
        }

        // ETAPA 5: progreso acumulativo + borrado de arena
        if (currentStage === 5) {
          const isPhotoTaken = photoTakenRef.current;
          const isSandReady = sandReadyRef.current;
          
          if (isPhotoTaken && isSandReady) {
            // Incrementar progreso
            setRevealedPct((prev) => {
              const next = Math.min(100, prev + 1.6);
              
              if (next >= 100 && prev < 100) {
                setSandReady(false);
                setTimeout(() => setStage(6), 600);
              }
              
              return next;
            });
            
            // Borrar arena en cada frame mientras sopla
            eraseSandBurst();
          } else {
            // Stage 5 pero condiciones no se cumplen - mantener log para debugging
            console.log('Stage 5 pero condiciones no se cumplen:', { isPhotoTaken, isSandReady });
          }
        }
      } else {
        if (isBlowing) {
          setIsBlowing(false);
          setBlowDetected(false);
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const triggerGenieOnce = () => {
    if (genieTriggered) return;
    setGenieTriggered(true);
    setGenieRevealed(true);
    setTimeout(() => setStage(2), 1000);
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      audioCtxRef.current?.close();
      micStreamRef.current?.getTracks().forEach((t) => t.stop());
      const v = videoRef.current?.srcObject as MediaStream | undefined;
      v?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  // Cámara
  useEffect(() => {
    if (stage === 3 && !cameraReady) {
      setupCamera();
    }
    if (stage === 3 && photoTaken) {
      setPhotoTaken(false);
    }
  }, [stage]);

  const setupCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 720 },
          height: { ideal: 1280 },
        },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => setCameraReady(true);
        await videoRef.current.play();
      }
    } catch (e) {
      console.error("Error configurando cámara:", e);
    }
  };

  const takePhoto = () => {
    if (!videoRef.current || !photoCanvasRef.current) return;
    const video = videoRef.current;
    const canvas = photoCanvasRef.current;

    if (video.videoWidth === 0 || video.videoHeight === 0) {
      setTimeout(takePhoto, 100);
      return;
    }

    const w = video.videoWidth;
    const h = video.videoHeight;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, w, h);
    setPhotoTaken(true);
    setStage(4);

    try {
      const url = canvas.toDataURL("image/png");
      setPhotoDataUrl(url);
    } catch (e) {
      console.error("toDataURL failed:", e);
    }
  };

  // Redibujar la foto de forma ASÍNCRONA y saber cuándo terminó
  const redrawPhotoFromDataURLAsync = useCallback((
    canvas: HTMLCanvasElement,
    dataURL: string
  ) => {
    return new Promise<void>((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        try {
          // Mantener proporción de la imagen original
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          const ctx = canvas.getContext("2d");
          if (!ctx) return reject(new Error("Canvas 2D ctx null"));
          
          // Dibujar imagen completa manteniendo proporción
          ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight);
          resolve();
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = reject as any;
      img.src = dataURL;
    });
  }, []);

    const initSandLayer = useCallback((w: number, h: number) => {
    const sand = sandCanvasRef.current;
    if (!sand) return;

    sand.width = w;
    sand.height = h;

    const sctx = sand.getContext("2d");
    if (!sctx) return;

    // Textura de arena
    sctx.fillStyle = "#c2a26a";
    sctx.fillRect(0, 0, w, h);

    const particles = Math.floor(w * h * 0.15);
    for (let i = 0; i < particles; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = Math.random() * 2 + 0.5;
      sctx.globalAlpha = Math.random() * 0.5 + 0.25;
      sctx.beginPath();
      sctx.arc(x, y, r, 0, Math.PI * 2);
      sctx.fillStyle = Math.random() > 0.5 ? "#c9a86e" : "#b8945b";
      sctx.fill();
    }
    sctx.globalAlpha = 1;
    setRevealedPct(0);
    setSandReady(true);
  }, []);

  const eraseSandBurst = () => {
    const sand = sandCanvasRef.current;
    if (!sand) return;
    
    const sctx = sand.getContext("2d");
    if (!sctx) return;

    const w = sand.width;
    const h = sand.height;

    // Borrar arena gradualmente
    sctx.globalCompositeOperation = "destination-out";
    
    // Crear varios círculos para borrar arena mientras sopla
    const numCircles = 15;
    for (let i = 0; i < numCircles; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const r = Math.random() * 30 + 20; // Radio entre 20-50px
      
      const grad = sctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, "rgba(0,0,0,0.8)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      
      sctx.fillStyle = grad;
      sctx.beginPath();
      sctx.arc(x, y, r, 0, Math.PI * 2);
      sctx.fill();
    }
    
    sctx.globalCompositeOperation = "source-over";
  };

  // Repetir foto
  const handleRepeatPhoto = () => {
    setPhotoTaken(false);
    setRevealedPct(0);
    setBlowProgress(0);
    setStage(3);
  };

  // Ir al loading de generación IA (etapa 4.5)
  const handleRevealWish = () => {
    setStage(4.5);
  };

  // Cuando la generación de IA termina exitosamente
  const handleAIGenerationComplete = async (generatedUrl: string) => {
    setGeneratedImageUrl(generatedUrl);
    setStage(5);
    setBlowProgress(0);
    setRevealedPct(0);
    setSandReady(false);

    // Asegurar que el loop de audio esté funcionando
    if (!rafRef.current && analyserRef.current) {
      loopAudio();
    }

    if (photoCanvasRef.current) {
      try {
        // Usar la imagen generada por IA
        await redrawPhotoFromDataURLAsync(photoCanvasRef.current, generatedUrl);
        initSandLayer(
          photoCanvasRef.current.width,
          photoCanvasRef.current.height
        );
      } catch (e) {
        console.error("Error al redibujar imagen generada:", e);
      }
    }
  };

  // Cuando hay error en la generación de IA
  const handleAIGenerationError = (error: string) => {
    console.error('Error en generación IA:', error);
    alert(`Error al generar la imagen: ${error}\n\nUsando la foto original.`);
    
    // Continuar con la foto original si falla la IA
    setStage(5);
    setBlowProgress(0);
    setRevealedPct(0);
    setSandReady(false);

    if (!rafRef.current && analyserRef.current) {
      loopAudio();
    }

    if (photoCanvasRef.current && photoDataUrl) {
      try {
        redrawPhotoFromDataURLAsync(photoCanvasRef.current, photoDataUrl).then(() => {
          initSandLayer(
            photoCanvasRef.current!.width,
            photoCanvasRef.current!.height
          );
        });
      } catch (e) {
        console.error("Error al redibujar foto original:", e);
      }
    }
  };

  // Simular soplido
  const simulateBlow = () => {
    if (stage === 1) {
      if (isBlowing) return;
      setIsBlowing(true);
      setBlowDetected(true);
      const iv = setInterval(() => {
        setBlowProgress((prev) => {
          const next = Math.min(100, prev + 4);
          if (next >= 100 && prev < 100) {
            clearInterval(iv);
            triggerGenieOnce();
            setIsBlowing(false);
            setBlowDetected(false);
            return 0;
          }
          return next;
        });
      }, 60);
      return;
    }

    if (stage === 5) {
      if (!sandReady) return;
      let ticks = 0;
      const iv = setInterval(() => {
        eraseSandBurst();
        ticks++;
        if (ticks > 24) clearInterval(iv);
      }, 60);
      return;
    }
  };

  // Restart total
  const handleGoToStart = () => {
    setStage(1);
    setStarted(false);
    setGenieRevealed(false);
    setGenieTriggered(false);
    setBlowProgress(0);
    setIsBlowing(false);
    setBlowDetected(false);
    setName("");
    setWish("");
    setPhotoTaken(false);
    setPhotoDataUrl(null);
    setGeneratedImageUrl(null);
    setRevealedPct(0);
    setCameraReady(false);
    setSandReady(false);

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((t) => t.stop());
      micStreamRef.current = null;
    }
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setMicStatus("idle");
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !wish.trim()) return;
    setStage(3);
  };

  return (
    <div className="app-container">
      {!started ? (
        <StartScreen onStart={handleStart} />
      ) : stage === 1 ? (
        <Stage1Lamp
          blowDetected={blowDetected}
          micStatus={micStatus}
          genieRevealed={genieRevealed}
          blowProgress={blowProgress}
          isBlowing={isBlowing}
          currentRMS={currentRMS}
          threshold={threshold}
          simulateBlow={simulateBlow}
        />
      ) : stage === 2 ? (
        <Stage2Form
          name={name}
          wish={wish}
          setName={setName}
          setWish={setWish}
          onSubmit={handleSubmitForm}
          threshold={threshold}
          setThreshold={setThreshold}
        />
      ) : stage === 3 ? (
        <Stage3Camera
          videoRef={videoRef}
          photoCanvasRef={photoCanvasRef}
          cameraReady={cameraReady}
          takePhoto={takePhoto}
        />
      ) : stage === 4 ? (
        <Stage4PhotoPreview
          photoCanvasRef={photoCanvasRef}
          onRepeat={handleRepeatPhoto}
          onReveal={handleRevealWish}
          name={name}
          photoDataUrl={photoDataUrl}
          redrawPhotoFromDataURLAsync={redrawPhotoFromDataURLAsync}
        />
      ) : stage === 4.5 ? (
        photoDataUrl ? (
          <Stage4Loading
            photoDataUrl={photoDataUrl}
            name={name}
            wish={wish}
            onComplete={handleAIGenerationComplete}
            onError={handleAIGenerationError}
          />
        ) : (
          <div>Error: No hay foto capturada</div>
        )
      ) : stage === 5 ? (
        <Stage5Reveal
          photoCanvasRef={photoCanvasRef}
          sandCanvasRef={sandCanvasRef}
          revealedPct={revealedPct}
          isBlowing={isBlowing}
          name={name}
          wish={wish}
          photoDataUrl={generatedImageUrl || photoDataUrl}
          redrawPhotoFromDataURLAsync={redrawPhotoFromDataURLAsync}
          initSandLayer={initSandLayer}
          sandReady={sandReady}
        />
      ) : (
        <Stage6Complete
          photoCanvasRef={photoCanvasRef}
          name={name}
          wish={wish}
          photoDataUrl={generatedImageUrl || photoDataUrl}
          redrawPhotoFromDataURLAsync={redrawPhotoFromDataURLAsync}
          onGoToStart={handleGoToStart}
        />
      )}
    </div>
  );
}
