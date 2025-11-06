import type { CSSProperties } from "react";

/**
 * Estilos compartidos para los componentes de la aplicación
 */

export function btn(): CSSProperties {
  return {
    appearance: "none",
    background: "linear-gradient(135deg, #7c4dff, #00e5ff)",
    border: 0,
    color: "#08111f",
    fontWeight: 700,
    borderRadius: 12,
    padding: "12px 18px",
    cursor: "pointer",
    boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
  };
}

export function input(): CSSProperties {
  return {
    width: "100%",
    background: "#101728",
    border: "1px solid #2a3246",
    color: "#fff",
    padding: "10px 12px",
    borderRadius: 10,
    outline: "none",
  };
}
