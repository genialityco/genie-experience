/**
 * StartScreen - Pantalla inicial de bienvenida
 * Solicita permisos de micrófono para la experiencia
 */

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div 
      className="animate-fadeIn"
      style={{ 
        textAlign: "center",
        maxWidth: "500px",
        padding: "var(--space-md)",
        display: "flex",
        flexDirection: "column",
        gap: "clamp(1rem, 3vh, 2rem)",
      }}
    >
      {/* Logo/Icono animado */}
      <div 
        className="animate-float"
        style={{
          fontSize: "clamp(4rem, 12vh, 6rem)",
          filter: "drop-shadow(0 10px 30px rgba(245, 87, 108, 0.4))",
        }}
      >
        🧞
      </div>

      {/* Título principal */}
      <h1 
        className="animate-slideDown text-gradient-genie"
        style={{
          fontSize: "clamp(2rem, 6vh, 3rem)",
          fontWeight: 800,
          margin: 0,
          letterSpacing: "-0.02em",
        }}
      >
        Genie Experience
      </h1>

      {/* Subtítulo */}
      <p 
        className="animate-slideUp"
        style={{
          fontSize: "clamp(0.9rem, 2vh, 1.1rem)",
          color: "rgba(255, 255, 255, 0.7)",
          lineHeight: 1.5,
          maxWidth: "400px",
          margin: "0 auto",
        }}
      >
        Libera al genio, pide tu deseo y captura el momento mágico ✨
      </p>

      {/* Botón mejorado */}
      <button 
        onClick={onStart}
        className="btn btn-genie animate-scaleIn"
        style={{
          fontSize: "clamp(0.95rem, 2vh, 1.1rem)",
          padding: "clamp(0.75rem, 2vh, 1rem) var(--space-xl)",
          minWidth: "200px",
        }}
      >
        Comenzar experiencia
      </button>

      {/* Nota de permisos */}
      <p 
        style={{
          fontSize: "clamp(0.75rem, 1.5vh, 0.875rem)",
          color: "rgba(255, 255, 255, 0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "var(--space-sm)",
          margin: 0,
        }}
      >
        <span>🎤</span>
        <span>Necesitarás micrófono y cámara</span>
      </p>
    </div>
  );
}
