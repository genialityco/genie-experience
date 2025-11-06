import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * Stage5Reveal - Quinta etapa: Revelado del deseo
 * El usuario sopla para remover la arena que cubre su foto
 * Detecta soplido en tiempo real y muestra progreso del revelado
 */

interface Stage5RevealProps {
  photoCanvasRef: RefObject<HTMLCanvasElement | null>;
  sandCanvasRef: RefObject<HTMLCanvasElement | null>;
  revealedPct: number;
  isBlowing: boolean;
  name: string;
  wish: string;
  photoDataUrl: string | null;
  redrawPhotoFromDataURLAsync: (
    canvas: HTMLCanvasElement,
    dataURL: string
  ) => Promise<void>;
  initSandLayer: (w: number, h: number) => void;
  sandReady: boolean;
}

export default function Stage5Reveal({
  photoCanvasRef,
  sandCanvasRef,
  revealedPct,
  isBlowing,
  name,
  wish,
  photoDataUrl,
  redrawPhotoFromDataURLAsync,
  initSandLayer,
  sandReady,
}: Stage5RevealProps) {
  useEffect(() => {
    (async () => {
      if (photoCanvasRef.current && photoDataUrl) {
        await redrawPhotoFromDataURLAsync(photoCanvasRef.current, photoDataUrl);
        initSandLayer(
          photoCanvasRef.current.width,
          photoCanvasRef.current.height
        );
      }
    })();
  }, [photoDataUrl, photoCanvasRef, redrawPhotoFromDataURLAsync, initSandLayer]);

  return (
    <div
      className="animate-fadeIn"
      style={{ 
        maxWidth: "500px",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "clamp(0.5rem, 1.5vh, 0.75rem)", 
        alignItems: "center",
        padding: "var(--space-md)",
        maxHeight: "95vh",
        justifyContent: "center",
      }}
    >
      {/* Título con el deseo */}
      <div style={{ textAlign: "center", maxWidth: "400px" }}>
        <h2 
          className="text-gradient-reveal"
          style={{ 
            margin: 0,
            fontSize: "clamp(1.1rem, 2.5vh, 1.5rem)",
            fontWeight: 700,
            marginBottom: "0.25rem",
          }}
        >
          🌟 "{wish}"
        </h2>
        <p style={{ 
          opacity: 0.7, 
          fontSize: "clamp(0.8rem, 1.5vh, 0.9rem)",
          margin: 0,
        }}>
          {isBlowing ? "¡Sigue soplando!" : `Sopla para revelar, ${name}`}
        </p>
      </div>

      {/* Barra de progreso mejorada */}
      <div 
        className="card"
        style={{
          width: "min(300px, 85%)",
          padding: "clamp(0.5rem, 1.5vh, 0.75rem)",
          display: "grid",
          gap: "0.25rem",
        }}
      >
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "clamp(0.75rem, 1.4vh, 0.85rem)",
        }}>
          <span style={{ opacity: 0.7 }}>
            {isBlowing ? "🌬️ Soplando..." : "💨 Listo para soplar"}
          </span>
          <span style={{ 
            fontWeight: 700,
            fontSize: "clamp(0.85rem, 1.6vh, 1rem)",
            color: revealedPct >= 100 ? "var(--color-success)" : "inherit",
          }}>
            {Math.round(revealedPct)}%
          </span>
        </div>
        
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${revealedPct}%`,
              background: revealedPct >= 100 
                ? "var(--gradient-reveal)" 
                : "var(--gradient-magic)",
            }}
          />
        </div>

        {!sandReady && (
          <div style={{ 
            fontSize: "clamp(0.65rem, 1.2vh, 0.75rem)", 
            opacity: 0.6,
            textAlign: "center",
          }}>
            ⏳ Preparando arena mágica...
          </div>
        )}
      </div>

      {/* Canvas con arena */}
      <div 
        className="canvas-container animate-scaleIn"
        style={{
          position: "relative",
          width: "min(280px, 70vw)",
          height: "min(420px, 105vw, 52vh)",
          maxWidth: "280px",
          maxHeight: "420px",
        }}
      >
        <canvas
          ref={photoCanvasRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            borderRadius: "var(--radius-xl)",
            zIndex: 0,
          }}
        />
        <canvas
          ref={sandCanvasRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            borderRadius: "var(--radius-xl)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        {/* Efecto de brillo cuando sopla */}
        {isBlowing && revealedPct < 100 && (
          <div
            className="animate-pulse"
            style={{
              position: "absolute",
              inset: "-4px",
              borderRadius: "var(--radius-xl)",
              background: "var(--gradient-magic)",
              opacity: 0.3,
              filter: "blur(12px)",
              zIndex: -1,
              pointerEvents: "none",
            }}
          />
        )}

        {/* Indicador visual de soplar */}
        {!sandReady && (
          <div style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 0, 0, 0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "var(--radius-xl)",
            zIndex: 2,
          }}>
            <div 
              className="animate-spin"
              style={{ fontSize: "3rem" }}
            >
              ⏳
            </div>
          </div>
        )}
      </div>

      {/* Mensaje de completado */}
      {revealedPct >= 100 && (
        <div
          className="card card-glow animate-scaleIn"
          style={{
            textAlign: "center",
            background: "var(--gradient-reveal)",
            color: "var(--bg-dark)",
            padding: "clamp(0.75rem, 2vh, 1rem)",
            maxWidth: "400px",
          }}
        >
          <div style={{
            fontSize: "clamp(2rem, 4vh, 2.5rem)",
            marginBottom: "0.25rem",
          }}>
            ✨🎉✨
          </div>
          <div
            style={{
              fontSize: "clamp(1.1rem, 2.2vh, 1.25rem)",
              fontWeight: 700,
            }}
          >
            ¡Tu deseo ha sido revelado!
          </div>
          <div style={{
            fontSize: "clamp(0.8rem, 1.5vh, 0.9rem)",
            marginTop: "0.25rem",
            opacity: 0.9,
          }}>
            El genio ha escuchado tu petición
          </div>
        </div>
      )}

      {/* Consejos */}
      {revealedPct < 100 && sandReady && !isBlowing && (
        <div 
          className="animate-pulse"
          style={{
            fontSize: "clamp(0.75rem, 1.4vh, 0.85rem)",
            opacity: 0.6,
            textAlign: "center",
            maxWidth: "280px",
          }}
        >
          💡 Sopla continuamente sobre el micrófono
        </div>
      )}
    </div>
  );
}
