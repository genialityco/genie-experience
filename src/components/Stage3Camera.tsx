import type { RefObject } from "react";

/**
 * Stage3Camera - Tercera etapa: Captura de foto
 * Activa la cámara del dispositivo y permite capturar una foto
 * del usuario para la experiencia de revelado
 */

interface Stage3CameraProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  photoCanvasRef: RefObject<HTMLCanvasElement | null>;
  cameraReady: boolean;
  takePhoto: () => void;
}

export default function Stage3Camera({
  videoRef,
  photoCanvasRef,
  cameraReady,
  takePhoto,
}: Stage3CameraProps) {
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
        <h2 
          className="text-gradient-primary"
          style={{ 
            margin: 0,
            fontSize: "clamp(1.5rem, 3vh, 2rem)",
            fontWeight: 700,
            marginBottom: "0.25rem",
          }}
        >
          📸 Captura tu momento
        </h2>
        <p style={{ 
          opacity: 0.7,
          fontSize: "clamp(0.85rem, 1.5vh, 0.95rem)",
          margin: 0,
        }}>
          Esta foto se revelará mágicamente
        </p>
      </div>

      {/* Canvas oculto */}
      <canvas
        ref={photoCanvasRef}
        style={{ display: "none" }}
      />

      {/* Video con frame decorativo */}
      <div 
        className="canvas-container animate-scaleIn"
        style={{
          position: "relative",
          width: "min(280px, 70vw)",
          height: "min(420px, 105vw, 60vh)",
          maxWidth: "280px",
          maxHeight: "420px",
        }}
      >
        {/* Esquinas decorativas */}
        <div style={{
          position: "absolute",
          top: "-8px",
          left: "-8px",
          width: "40px",
          height: "40px",
          borderTop: "4px solid var(--color-primary)",
          borderLeft: "4px solid var(--color-primary)",
          borderRadius: "var(--radius-sm) 0 0 0",
          zIndex: 10,
        }} />
        <div style={{
          position: "absolute",
          top: "-8px",
          right: "-8px",
          width: "40px",
          height: "40px",
          borderTop: "4px solid var(--color-primary)",
          borderRight: "4px solid var(--color-primary)",
          borderRadius: "0 var(--radius-sm) 0 0",
          zIndex: 10,
        }} />
        <div style={{
          position: "absolute",
          bottom: "-8px",
          left: "-8px",
          width: "40px",
          height: "40px",
          borderBottom: "4px solid var(--color-primary)",
          borderLeft: "4px solid var(--color-primary)",
          borderRadius: "0 0 0 var(--radius-sm)",
          zIndex: 10,
        }} />
        <div style={{
          position: "absolute",
          bottom: "-8px",
          right: "-8px",
          width: "40px",
          height: "40px",
          borderBottom: "4px solid var(--color-primary)",
          borderRight: "4px solid var(--color-primary)",
          borderRadius: "0 0 var(--radius-sm) 0",
          zIndex: 10,
        }} />

        {/* Video stream */}
        <video
          ref={videoRef}
          style={{
            width: "100%",
            height: "100%",
            background: "var(--bg-darker)",
            objectFit: "cover",
            borderRadius: "var(--radius-lg)",
            display: "block",
          }}
          playsInline
          muted
        />

        {/* Overlay de estado */}
        {!cameraReady && (
          <div style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "var(--radius-lg)",
            flexDirection: "column",
            gap: "var(--space-md)",
          }}>
            <div 
              className="animate-spin"
              style={{ 
                fontSize: "3rem",
              }}
            >
              📹
            </div>
            <div style={{ fontSize: "0.95rem", opacity: 0.9 }}>
              Activando cámara...
            </div>
          </div>
        )}
      </div>

      {/* Botón de captura */}
      <button 
        onClick={takePhoto} 
        className="btn btn-primary"
        disabled={!cameraReady}
        style={{
          fontSize: "clamp(0.9rem, 1.8vh, 1.05rem)",
          padding: "clamp(0.6rem, 1.5vh, 0.85rem) var(--space-xl)",
          minWidth: "180px",
        }}
      >
        {cameraReady ? "📷 Capturar foto" : "⏳ Preparando..."}
      </button>

      {/* Indicador de estado */}
      {cameraReady && (
        <div 
          className="animate-pulse"
          style={{ 
            fontSize: "clamp(0.75rem, 1.5vh, 0.875rem)", 
            color: "var(--color-success)",
            display: "flex",
            alignItems: "center",
            gap: "var(--space-sm)",
          }}
        >
          <span style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "var(--color-success)",
            display: "inline-block",
          }} />
          Cámara lista
        </div>
      )}
    </div>
  );
}
