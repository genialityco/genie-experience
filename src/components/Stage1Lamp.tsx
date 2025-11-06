/**
 * Stage1Lamp - Primera etapa: Soplar para liberar al genio
 * Muestra la lámpara mágica y detecta el soplido del usuario
 * con feedback visual del progreso y nivel de audio
 */

interface Stage1LampProps {
  blowDetected: boolean;
  micStatus: "idle" | "ok" | "denied";
  genieRevealed: boolean;
  blowProgress: number;
  isBlowing: boolean;
  currentRMS: number;
  threshold: number;
  simulateBlow: () => void;
}

export default function Stage1Lamp({
  blowDetected,
  micStatus,
  genieRevealed,
  blowProgress,
  isBlowing,
  currentRMS,
  threshold,
  simulateBlow,
}: Stage1LampProps) {
  return (
    <div 
      className="animate-fadeIn"
      style={{ 
        textAlign: "center", 
        maxWidth: "500px",
        width: "100%",
        padding: "var(--space-md)",
        display: "flex",
        flexDirection: "column",
        gap: "clamp(0.5rem, 2vh, 1rem)",
        maxHeight: "95vh",
        justifyContent: "center",
      }}
    >
      {/* Título con instrucciones */}
      <h2 
        className="animate-slideDown"
        style={{ 
          fontSize: "clamp(1.25rem, 3vh, 1.75rem)",
          margin: 0,
          fontWeight: 700,
        }}
      >
        {micStatus === "ok"
          ? isBlowing
            ? `🌬️ Soplando... ${Math.round(blowProgress)}%`
            : "💨 Sopla para liberar al genio"
          : micStatus === "denied"
          ? "🎤 Micrófono denegado"
          : "⏳ Preparando micrófono..."}
      </h2>

      {/* Debug info (solo si está activo el mic) */}
      {micStatus === "ok" && (
        <div 
          style={{ 
            fontSize: "clamp(0.65rem, 1.2vh, 0.75rem)", 
            opacity: 0.5,
            fontFamily: "monospace",
          }}
        >
          <div>RMS: {currentRMS.toFixed(3)} | Umbral: {threshold.toFixed(3)}</div>
          <div>
            {currentRMS > threshold && "✓ DETECTADO"}
            {isBlowing && " | 🌬️ SOPLANDO"}
          </div>
        </div>
      )}

      {/* Barra de progreso mejorada */}
      {isBlowing && (
        <div 
          className="progress-bar animate-scaleIn"
          style={{
            width: "min(280px, 80%)",
            margin: "0 auto",
          }}
        >
          <div
            className="progress-fill"
            style={{
              width: `${blowProgress}%`,
            }}
          />
        </div>
      )}

      {/* Lámpara mágica mejorada */}
      <div
        className={genieRevealed ? "animate-pulse" : ""}
        style={{
          width: "min(240px, 40vh, 80vw)",
          height: "min(240px, 40vh, 80vw)",
          margin: "0 auto",
          borderRadius: "50%",
          background: genieRevealed
            ? "radial-gradient(circle at 50% 30%, #a8edea 0%, #fed6e3 50%, rgba(0,0,0,0) 70%)"
            : "radial-gradient(circle at 50% 30%, #f6d365 0%, #fda085 40%, #8d6e63 70%)",
          boxShadow: genieRevealed
            ? "0 0 60px 20px rgba(168, 237, 234, 0.6), inset 0 0 40px rgba(254, 214, 227, 0.3)"
            : blowDetected
            ? "0 0 40px 10px rgba(246, 211, 101, 0.5), inset 0 0 30px rgba(253, 160, 133, 0.2)"
            : "0 0 20px 6px rgba(251, 192, 45, 0.35)",
          transition: "all 0.5s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "clamp(3rem, 10vh, 5rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {genieRevealed ? "🧞" : "🪔"}
        
        {/* Efecto de brillo cuando sopla */}
        {isBlowing && !genieRevealed && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)",
              animation: "pulse 1s ease-in-out infinite",
            }}
          />
        )}
      </div>

      {/* Mensaje de feedback */}
      <div 
        style={{ 
          minHeight: "clamp(40px, 8vh, 60px)",
        }}
      >
        {blowDetected && !genieRevealed && (
          <div 
            className="animate-scaleIn text-gradient-magic"
            style={{ 
              fontSize: "clamp(1rem, 2vh, 1.125rem)",
              fontWeight: 600,
            }}
          >
            ¡Soplido detectado! ✨
          </div>
        )}
        
        {genieRevealed && (
          <div 
            className="animate-slideUp text-gradient-genie"
            style={{ 
              fontSize: "clamp(1.25rem, 2.5vh, 1.5rem)",
              fontWeight: 700,
            }}
          >
            ¡El genio ha sido liberado! 🎉
          </div>
        )}
        
        {!blowDetected && micStatus === "ok" && (
          <div 
            style={{ 
              fontSize: "clamp(0.75rem, 1.5vh, 0.875rem)", 
              opacity: 0.7,
              color: "rgba(255, 255, 255, 0.6)",
            }}
          >
            💡 Acerca tu boca al micrófono y sopla por ~3 segundos
          </div>
        )}
      </div>

      {/* Botón de simulación (solo si hay problemas con el mic) */}
      {(micStatus === "denied" || micStatus === "ok") && !genieRevealed && (
        <button
          onClick={simulateBlow}
          disabled={isBlowing}
          className="btn btn-secondary"
          style={{
            fontSize: "clamp(0.75rem, 1.5vh, 0.875rem)",
            padding: "var(--space-sm) var(--space-md)",
          }}
        >
          {isBlowing ? "Soplando..." : "🔧 Simular soplido"}
        </button>
      )}
    </div>
  );
}
