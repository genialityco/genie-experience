import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * Stage6Complete - Sexta etapa: Pantalla de finalización
 * Muestra la foto revelada con el deseo cumplido
 * Permite reiniciar la experiencia desde el inicio
 */

interface Stage6CompleteProps {
  photoCanvasRef: RefObject<HTMLCanvasElement | null>;
  name: string;
  wish: string;
  photoDataUrl: string | null;
  redrawPhotoFromDataURLAsync: (
    canvas: HTMLCanvasElement,
    dataURL: string
  ) => Promise<void>;
  onGoToStart: () => void;
}

export default function Stage6Complete({
  photoCanvasRef,
  name,
  wish,
  photoDataUrl,
  redrawPhotoFromDataURLAsync,
  onGoToStart,
}: Stage6CompleteProps) {
  useEffect(() => {
    (async () => {
      if (photoCanvasRef.current && photoDataUrl) {
        await redrawPhotoFromDataURLAsync(photoCanvasRef.current, photoDataUrl);
      }
    })();
  }, [photoDataUrl, photoCanvasRef, redrawPhotoFromDataURLAsync]);

  return (
    <div
      className="animate-fadeIn"
      style={{ 
        maxWidth: "500px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "clamp(0.5rem, 1.5vh, 1rem)", 
        alignItems: "center",
        padding: "var(--space-md)",
        maxHeight: "95vh",
        justifyContent: "center",
        overflowY: "auto",
      }}
    >
      {/* Celebración visual */}
      <div 
        className="animate-scaleIn"
        style={{
          textAlign: "center",
        }}
      >
        <div style={{
          fontSize: "clamp(2.5rem, 6vh, 3.5rem)",
          marginBottom: "0.5rem",
          animation: "float 3s ease-in-out infinite",
        }}>
          🎉✨🧞✨🎉
        </div>
        
        <h2
          className="text-gradient-reveal animate-slideDown"
          style={{
            margin: 0,
            fontSize: "clamp(1.75rem, 3.5vh, 2.25rem)",
            fontWeight: 800,
            marginBottom: "0.25rem",
          }}
        >
          ¡Deseo Cumplido!
        </h2>
        
        <p style={{
          fontSize: "clamp(0.95rem, 1.8vh, 1.125rem)",
          opacity: 0.8,
          maxWidth: "400px",
          margin: "0 auto",
        }}>
          El genio ha escuchado tu petición
        </p>
      </div>

      {/* Foto con efecto especial */}
      <div 
        className="canvas-container animate-scaleIn"
        style={{
          position: "relative",
          width: "min(260px, 65vw)",
          height: "min(390px, 97.5vw, 50vh)",
          maxWidth: "260px",
          maxHeight: "390px",
        }}
      >
        {/* Aura mágica */}
        <div
          className="animate-glow"
          style={{
            position: "absolute",
            inset: "-12px",
            borderRadius: "var(--radius-xl)",
            background: "var(--gradient-reveal)",
            opacity: 0.4,
            filter: "blur(20px)",
            zIndex: -1,
            animation: "glow 2s ease-in-out infinite, float 4s ease-in-out infinite",
          }}
        />

        <canvas
          ref={photoCanvasRef}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "var(--radius-xl)",
            boxShadow: "var(--shadow-lg), 0 0 40px rgba(168, 237, 234, 0.5)",
            border: "3px solid rgba(168, 237, 234, 0.6)",
          }}
        />

        {/* Marco decorativo brillante */}
        <div style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          right: "10px",
          height: "40%",
          background: "linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 100%)",
          pointerEvents: "none",
          borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
        }} />
      </div>

      {/* Información del deseo */}
      <div 
        className="card card-glow animate-slideUp"
        style={{
          textAlign: "center",
          width: "100%",
          maxWidth: "400px",
          background: "linear-gradient(135deg, rgba(168, 237, 234, 0.1) 0%, rgba(254, 214, 227, 0.1) 100%)",
          border: "2px solid rgba(168, 237, 234, 0.2)",
          padding: "clamp(0.75rem, 2vh, 1rem)",
        }}
      >
        <div style={{ 
          fontSize: "clamp(1.1rem, 2.2vh, 1.25rem)", 
          marginBottom: "0.5rem",
          fontWeight: 700,
        }}>
          <span className="text-gradient-magic">{name}</span> 🌟
        </div>
        
        <div
          style={{
            fontSize: "clamp(0.95rem, 1.8vh, 1.1rem)",
            fontStyle: "italic",
            marginBottom: "0.5rem",
            lineHeight: 1.5,
            opacity: 0.95,
            padding: "0 0.5rem",
          }}
        >
          "{wish}"
        </div>
        
        <div style={{ 
          fontSize: "clamp(0.8rem, 1.5vh, 0.9rem)", 
          opacity: 0.7, 
          lineHeight: 1.5,
        }}>
          Tu deseo ha sido registrado ✨
        </div>
      </div>

      {/* Botón para reiniciar */}
      <button
        onClick={onGoToStart}
        className="btn animate-pulse"
        style={{
          background: "var(--gradient-reveal)",
          color: "var(--bg-dark)",
          fontSize: "clamp(0.95rem, 1.8vh, 1.1rem)",
          padding: "clamp(0.6rem, 1.8vh, 0.85rem) var(--space-xl)",
          fontWeight: 700,
          boxShadow: "0 0 30px rgba(168, 237, 234, 0.4)",
        }}
      >
        🔄 Nueva experiencia
      </button>

      {/* Mensaje final */}
      <div style={{
        fontSize: "clamp(0.75rem, 1.4vh, 0.85rem)",
        opacity: 0.5,
        textAlign: "center",
        fontStyle: "italic",
      }}>
        Gracias por vivir esta experiencia mágica 🧞‍♂️
      </div>
    </div>
  );
}
