import type { FormEvent } from "react";

/**
 * Stage2Form - Segunda etapa: Formulario de nombre y deseo
 * Captura el nombre del usuario y su deseo
 * Permite ajustar la sensibilidad de detección de soplido
 */

interface Stage2FormProps {
  name: string;
  wish: string;
  setName: (v: string) => void;
  setWish: (v: string) => void;
  onSubmit: (e: FormEvent) => void;
  threshold: number;
  setThreshold: (v: number) => void;
}

export default function Stage2Form({
  name,
  wish,
  setName,
  setWish,
  onSubmit,
  threshold,
  setThreshold,
}: Stage2FormProps) {
  const isValid = name.trim().length > 0 && wish.trim().length > 0;

  return (
    <form 
      onSubmit={onSubmit} 
      className="card animate-fadeIn"
      style={{ 
        maxWidth: "500px",
        width: "100%",
        display: "grid", 
        gap: "clamp(0.75rem, 2vh, 1rem)",
        maxHeight: "95vh",
        overflowY: "auto",
        padding: "clamp(1rem, 3vh, 1.5rem)",
      }}
    >
      {/* Encabezado */}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "clamp(2rem, 5vh, 3rem)", marginBottom: "0.5rem" }}>✨</div>
        <h2 
          className="text-gradient-primary"
          style={{ 
            margin: 0,
            fontSize: "clamp(1.5rem, 3vh, 2rem)",
            fontWeight: 700,
          }}
        >
          Cuéntanos sobre ti
        </h2>
        <p style={{ 
          opacity: 0.7, 
          marginTop: "0.25rem",
          fontSize: "clamp(0.85rem, 1.5vh, 0.95rem)",
        }}>
          El genio necesita saber quién eres y qué deseas
        </p>
      </div>

      {/* Campo Nombre */}
      <label style={{ display: "grid", gap: "0.25rem" }}>
        <div style={{ 
          fontWeight: 600, 
          fontSize: "clamp(0.85rem, 1.5vh, 0.95rem)",
          display: "flex",
          alignItems: "center",
          gap: "var(--space-sm)",
        }}>
          <span>👤</span>
          <span>Tu nombre</span>
        </div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="¿Cómo te llamas?"
          className="input"
          autoFocus
          required
          style={{ padding: "clamp(0.5rem, 1.5vh, 0.75rem) var(--space-md)" }}
        />
      </label>

      {/* Campo Deseo */}
      <label style={{ display: "grid", gap: "0.25rem" }}>
        <div style={{ 
          fontWeight: 600, 
          fontSize: "clamp(0.85rem, 1.5vh, 0.95rem)",
          display: "flex",
          alignItems: "center",
          gap: "var(--space-sm)",
        }}>
          <span>🌟</span>
          <span>Tu deseo</span>
        </div>
        <textarea
          value={wish}
          onChange={(e) => setWish(e.target.value)}
          placeholder="Escribe tu deseo más profundo..."
          className="input textarea"
          rows={2}
          required
          style={{ 
            padding: "clamp(0.5rem, 1.5vh, 0.75rem) var(--space-md)",
            minHeight: "clamp(60px, 10vh, 80px)",
          }}
        />
      </label>

      {/* Sensibilidad de soplido */}
      <fieldset
        className="card"
        style={{ 
          border: "2px solid rgba(255, 255, 255, 0.1)", 
          padding: "clamp(0.5rem, 2vh, 1rem)",
          background: "var(--bg-darker)",
        }}
      >
        <legend style={{ 
          padding: "0 0.5rem",
          fontWeight: 600,
          fontSize: "clamp(0.8rem, 1.5vh, 0.9rem)",
        }}>
          🎚️ Sensibilidad de soplido
        </legend>
        
        <div style={{ marginTop: "0.25rem" }}>
          <input
            type="range"
            min={0.05}
            max={0.3}
            step={0.01}
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            style={{ 
              width: "100%",
              height: "6px",
              borderRadius: "var(--radius-full)",
              appearance: "none",
              background: "var(--gradient-primary)",
              outline: "none",
              cursor: "pointer",
            }}
          />
          
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between",
            marginTop: "0.5rem",
            fontSize: "clamp(0.65rem, 1.2vh, 0.75rem)",
            opacity: 0.6,
          }}>
            <span>Más sensible</span>
            <span style={{ fontWeight: 600, opacity: 1 }}>
              {threshold.toFixed(2)}
            </span>
            <span>Menos sensible</span>
          </div>
          
          <div style={{
            marginTop: "0.25rem",
            fontSize: "clamp(0.7rem, 1.3vh, 0.8rem)",
            opacity: 0.7,
            textAlign: "center",
          }}>
            {threshold < 0.1 ? "💨 Muy sensible" :
             threshold < 0.2 ? "🌬️ Normal" :
             "💪 Poco sensible"}
          </div>
        </div>
      </fieldset>

      {/* Botón de envío */}
      <button 
        type="submit" 
        className="btn btn-primary"
        disabled={!isValid}
        style={{
          fontSize: "clamp(0.9rem, 1.8vh, 1.05rem)",
          padding: "clamp(0.6rem, 1.8vh, 0.85rem) var(--space-lg)",
        }}
      >
        {isValid ? "📸 Continuar a la foto" : "✏️ Completa el formulario"}
      </button>
    </form>
  );
}
