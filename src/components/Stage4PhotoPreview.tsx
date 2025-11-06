import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * Stage4PhotoPreview - Cuarta etapa: Previsualización de foto
 * Muestra la foto capturada y da opciones para repetir o continuar
 * al proceso de revelado del deseo
 */

interface Stage4PhotoPreviewProps {
  photoCanvasRef: RefObject<HTMLCanvasElement | null>;
  onRepeat: () => void;
  onReveal: () => void;
  name: string;
  photoDataUrl: string | null;
  redrawPhotoFromDataURLAsync: (
    canvas: HTMLCanvasElement,
    dataURL: string
  ) => Promise<void>;
}

export default function Stage4PhotoPreview({
  photoCanvasRef,
  onRepeat,
  onReveal,
  name,
  photoDataUrl,
  redrawPhotoFromDataURLAsync,
}: Stage4PhotoPreviewProps) {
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
        gap: "clamp(0.5rem, 2vh, 1rem)", 
        alignItems: "center",
        padding: "var(--space-md)",
        maxHeight: "95vh",
        justifyContent: "center",
      }}
    >
      {/* Título */}
      <div style={{ textAlign: "center" }}>
        <div 
          className="animate-scaleIn"
          style={{ fontSize: "clamp(2.5rem, 5vh, 3.5rem)", marginBottom: "0.25rem" }}
        >
          ✅
        </div>
        <h2 
          className="text-gradient-primary animate-slideDown"
          style={{ 
            margin: 0,
            fontSize: "clamp(1.5rem, 3vh, 2rem)",
            fontWeight: 700,
          }}
        >
          ¡Foto capturada!
        </h2>
      </div>

      {/* Canvas con marco mejorado */}
      <div 
        className="canvas-container animate-scaleIn"
        style={{
          position: "relative",
          width: "min(280px, 70vw)",
          height: "min(420px, 105vw, 55vh)",
          maxWidth: "280px",
          maxHeight: "420px",
        }}
      >
        <canvas
          ref={photoCanvasRef}
          style={{
            width: "100%",
            height: "100%",
            display: "block",
            borderRadius: "var(--radius-xl)",
          }}
        />
        
        {/* Brillo decorativo */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "50%",
          background: "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 100%)",
          pointerEvents: "none",
          borderRadius: "var(--radius-xl) var(--radius-xl) 0 0",
        }} />
      </div>

      {/* Mensaje personalizado */}
      <div 
        className="card animate-slideUp"
        style={{ 
          textAlign: "center",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <div style={{ 
          fontSize: "1.125rem", 
          marginBottom: "var(--space-sm)",
          fontWeight: 600,
        }}>
          Hola, <span className="text-gradient-genie">{name}</span> 👋
        </div>
        <div style={{ 
          fontSize: "0.95rem", 
          opacity: 0.8,
          lineHeight: 1.6,
        }}>
          Tu momento ha sido capturado. ¿Estás listo para revelar tu deseo?
        </div>
      </div>

      {/* Botones mejorados */}
      <div style={{ 
        display: "flex", 
        gap: "var(--space-md)",
        flexWrap: "wrap",
        justifyContent: "center",
        width: "100%",
      }}>
        <button 
          onClick={onRepeat} 
          className="btn btn-secondary"
          style={{
            flex: "1 1 140px",
            minWidth: "140px",
          }}
        >
          � Repetir foto
        </button>
        <button 
          onClick={onReveal} 
          className="btn btn-magic"
          style={{
            flex: "1 1 140px",
            minWidth: "140px",
          }}
        >
          ✨ Revelar deseo
        </button>
      </div>
    </div>
  );
}
