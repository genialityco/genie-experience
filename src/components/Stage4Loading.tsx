import { useEffect, useState, useRef } from "react";

interface Stage4LoadingProps {
  name: string;
  wish: string;
  onComplete: (imageUrl: string) => void;
  onError: (error: string) => void;
  photoDataUrl: string;
}

export default function Stage4Loading({
  name,
  wish,
  photoDataUrl,
  onComplete,
  onError,
}: Stage4LoadingProps) {
  const [progress, setProgress] = useState(0);
  const [currentMessage, setCurrentMessage] = useState("Conectando con la magia...");
  const hasStartedRef = useRef(false);
  
  // Capturar valores iniciales para evitar dependencias cambiantes
  const paramsRef = useRef({ name, wish, photoDataUrl, onComplete, onError });
  
  // Actualizar refs si cambian las props (aunque idealmente no deberían cambiar)
  paramsRef.current = { name, wish, photoDataUrl, onComplete, onError };

  useEffect(() => {
    // Evitar múltiples llamadas
    if (hasStartedRef.current) {
      return;
    }

    hasStartedRef.current = true;
    let cancelled = false;

    const messages = [
      "Conectando con la magia...",
      "Analizando tu foto...",
      "Leyendo tu deseo...",
      `Transformando a ${paramsRef.current.name}...`,
      "Aplicando efectos mágicos...",
      "Haciendo realidad tu deseo...",
      "Añadiendo los toques finales...",
      "¡Casi listo!",
    ];

    const generateImage = async () => {
      try {
        // Simular progreso gradual
        const progressInterval = setInterval(() => {
          setProgress((prev) => {
            if (prev >= 90) {
              clearInterval(progressInterval);
              return 90;
            }
            return prev + Math.random() * 8 + 2; // Progreso más realista
          });
        }, 1500);

        // Cambiar mensajes cada 3 segundos
        let messageIndex = 0;
        const messageInterval = setInterval(() => {
          if (messageIndex < messages.length - 1) {
            messageIndex++;
            setCurrentMessage(messages[messageIndex]);
          }
        }, 3000);

        // Llamar al servicio real
        const { generateImageWithGemini } = await import('../utils/geminiService');
        
        const { photoDataUrl: photo, name: userName, wish: userWish, onComplete: completeFn, onError: errorFn } = paramsRef.current;
        
        const result = await generateImageWithGemini({
          photoDataUrl: photo,
          name: userName,
          wish: userWish,
        });

        clearInterval(progressInterval);
        clearInterval(messageInterval);

        if (cancelled) {
          return;
        }

        if (result.success && result.imageDataUrl) {
          setProgress(100);
          setCurrentMessage("¡Transformación completada! ✨");
          
          setTimeout(() => {
            if (!cancelled) {
              completeFn(result.imageDataUrl!);
            }
          }, 1000);
        } else {
          errorFn(result.error || "Error desconocido al generar la imagen");
        }
      } catch (error) {
        if (!cancelled) {
          const errorMessage = error instanceof Error ? error.message : "Error al conectar con el servicio";
          paramsRef.current.onError(errorMessage);
        }
      }
    };

    generateImage();

    return () => {
      cancelled = true;
      hasStartedRef.current = false; // Reset para futuras instancias
    };
  }, []); // Sin dependencias - solo se ejecuta una vez al montar. Los valores se capturan en paramsRef

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(1.5rem, 4vh, 2.5rem)",
        padding: "clamp(1rem, 3vh, 2rem)",
        maxHeight: "95vh",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Icono de magia animado */}
      <div
        style={{
          fontSize: "clamp(4rem, 12vh, 6rem)",
          animation: "spin 3s linear infinite, pulse 2s ease-in-out infinite",
          filter: "drop-shadow(0 0 20px rgba(255, 215, 0, 0.7))",
        }}
      >
        🧞‍♂️
      </div>

      {/* Título principal */}
      <div>
        <h1
          className="text-gradient"
          style={{
            fontSize: "clamp(2rem, 5vh, 3rem)",
            fontWeight: "bold",
            margin: 0,
            marginBottom: "clamp(0.5rem, 1vh, 0.75rem)",
          }}
        >
          Haciendo Realidad tu Deseo
        </h1>
        
        <p
          style={{
            fontSize: "clamp(1.1rem, 2.2vh, 1.4rem)",
            color: "var(--color-text-secondary)",
            margin: 0,
          }}
        >
          {name}, tu transformación está en proceso...
        </p>
      </div>

      {/* Mensaje dinámico */}
      <div
        className="card"
        style={{
          width: "min(450px, 90vw)",
          padding: "clamp(1.5rem, 3vh, 2rem)",
          background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
          border: "1px solid rgba(255,255,255,0.2)",
          backdropFilter: "blur(10px)",
        }}
      >
        <p
          style={{
            fontSize: "clamp(1rem, 2vh, 1.25rem)",
            color: "var(--color-primary)",
            fontWeight: "600",
            margin: 0,
            marginBottom: "clamp(1rem, 2vh, 1.5rem)",
          }}
        >
          {currentMessage}
        </p>

        {/* Barra de progreso */}
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{
              width: `${progress}%`,
              transition: "width 0.5s ease-out",
              background: "var(--gradient-magic)",
            }}
          />
        </div>
        
        <p
          style={{
            textAlign: "center",
            marginTop: "clamp(0.75rem, 1.5vh, 1rem)",
            fontSize: "clamp(0.95rem, 1.8vh, 1.1rem)",
            color: "var(--color-primary)",
            fontWeight: "600",
          }}
        >
          {Math.round(progress)}%
        </p>
      </div>

      {/* Información del deseo */}
      <div
        style={{
          background: "rgba(0,0,0,0.3)",
          padding: "clamp(1rem, 2vh, 1.5rem)",
          borderRadius: "var(--radius-md)",
          border: "1px solid rgba(255,255,255,0.1)",
          maxWidth: "min(400px, 85vw)",
        }}
      >
        <p
          style={{
            fontSize: "clamp(0.85rem, 1.6vh, 1rem)",
            color: "var(--color-text-tertiary)",
            margin: 0,
            marginBottom: "clamp(0.5rem, 1vh, 0.75rem)",
          }}
        >
          <strong>Tu deseo:</strong>
        </p>
        <p
          style={{
            fontSize: "clamp(0.9rem, 1.7vh, 1.05rem)",
            color: "var(--color-text-secondary)",
            margin: 0,
            fontStyle: "italic",
          }}
        >
          "{wish}"
        </p>
      </div>

      {/* Nota informativa */}
      <p
        style={{
          fontSize: "clamp(0.75rem, 1.4vh, 0.85rem)",
          color: "var(--color-text-tertiary)",
          textAlign: "center",
          maxWidth: "min(350px, 80vw)",
          margin: 0,
          lineHeight: 1.4,
        }}
      >
        El genio está combinando tu imagen con la magia de la inteligencia artificial.
        <br />
        Esto puede tomar entre 15-45 segundos.
      </p>
    </div>
  );
}