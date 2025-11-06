import { useEffect, useState } from "react";
import { generateImageWithGemini } from "../utils/geminiService";

interface Stage4AIGenerationProps {
  photoDataUrl: string;
  name: string;
  wish: string;
  onComplete: (generatedImageUrl: string) => void;
  onError: (error: string) => void;
}

export default function Stage4AIGeneration({
  photoDataUrl,
  name,
  wish,
  onComplete,
  onError,
}: Stage4AIGenerationProps) {
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState("Preparando tu transformación mágica...");

  useEffect(() => {
    let cancelled = false;

    const generateImage = async () => {
      try {
        // Simular progreso mientras se genera
        const progressInterval = setInterval(() => {
          setProgress((prev) => {
            if (prev >= 90) {
              clearInterval(progressInterval);
              return 90;
            }
            return prev + 10;
          });
        }, 1000);

        // Actualizar mensajes de estado
        const messages = [
          "Preparando tu transformación mágica...",
          "Analizando tu foto...",
          "Creando tu imagen con IA...",
          "Aplicando efectos especiales...",
          "Finalizando los detalles...",
        ];

        let messageIndex = 0;
        const messageInterval = setInterval(() => {
          messageIndex = (messageIndex + 1) % messages.length;
          setStatusMessage(messages[messageIndex]);
        }, 2000);

        // Llamar a Gemini
        const result = await generateImageWithGemini({
          photoDataUrl,
          name,
          wish,
        });

        clearInterval(progressInterval);
        clearInterval(messageInterval);

        if (cancelled) return;

        if (result.success && result.imageDataUrl) {
          setProgress(100);
          setStatusMessage("¡Imagen generada! 🎉");
          
          // Esperar un momento para mostrar el 100%
          setTimeout(() => {
            if (!cancelled) {
              onComplete(result.imageDataUrl!);
            }
          }, 500);
        } else {
          onError(result.error || "Error desconocido");
        }
      } catch (error) {
        if (!cancelled) {
          const errorMessage = error instanceof Error ? error.message : "Error al generar la imagen";
          onError(errorMessage);
        }
      }
    };

    generateImage();

    return () => {
      cancelled = true;
    };
  }, [photoDataUrl, name, wish, onComplete, onError]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(1rem, 3vh, 2rem)",
        padding: "clamp(1rem, 3vh, 2rem)",
        maxHeight: "95vh",
        overflow: "hidden",
      }}
    >
      {/* Icono de magia animado */}
      <div
        style={{
          fontSize: "clamp(3rem, 10vh, 5rem)",
          animation: "spin 2s linear infinite, pulse 2s ease-in-out infinite",
        }}
      >
        ✨
      </div>

      {/* Título */}
      <h2
        className="text-gradient"
        style={{
          fontSize: "clamp(1.75rem, 4vh, 2.5rem)",
          fontWeight: "bold",
          textAlign: "center",
          margin: 0,
        }}
      >
        Creando tu Imagen Mágica
      </h2>

      {/* Mensaje de estado */}
      <p
        style={{
          fontSize: "clamp(1rem, 2vh, 1.25rem)",
          color: "var(--color-text-secondary)",
          textAlign: "center",
          margin: 0,
        }}
      >
        {statusMessage}
      </p>

      {/* Barra de progreso */}
      <div
        className="card"
        style={{
          width: "min(400px, 90vw)",
          padding: "clamp(1rem, 2.5vh, 1.5rem)",
        }}
      >
        <div className="progress-bar">
          <div
            className="progress-bar-fill"
            style={{
              width: `${progress}%`,
              transition: "width 0.3s ease",
            }}
          />
        </div>
        <p
          style={{
            textAlign: "center",
            marginTop: "clamp(0.5rem, 1.5vh, 1rem)",
            fontSize: "clamp(0.9rem, 1.8vh, 1.1rem)",
            color: "var(--color-primary)",
            fontWeight: "600",
          }}
        >
          {progress}%
        </p>
      </div>

      {/* Info adicional */}
      <div
        style={{
          textAlign: "center",
          fontSize: "clamp(0.8rem, 1.5vh, 0.95rem)",
          color: "var(--color-text-tertiary)",
          maxWidth: "min(400px, 90vw)",
        }}
      >
        <p style={{ margin: 0 }}>
          Estamos usando inteligencia artificial para transformar tu foto en algo increíble...
        </p>
        <p style={{ margin: "clamp(0.5rem, 1vh, 0.75rem) 0 0 0" }}>
          Esto puede tomar entre 10-30 segundos
        </p>
      </div>
    </div>
  );
}
