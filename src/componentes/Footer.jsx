export default function Footer() {
  return (
    <footer style={estilos.contenedor}>
      <p style={estilos.texto}>🏆 COPA MUNDIAL 2026 </p>
      <p style={estilos.slogan}>Vamos la Trii! 🇪🇨</p>
    </footer>
  )
}

const estilos = {
  contenedor: {
    width: "100%",
    textAlign: "center",
    padding: "20px",
    background: "rgba(0,0,0,0.75)",
    borderTop: "1px solid rgba(255,255,255,0.1)",
    marginTop: "10px",
    boxSizing: "border-box",
  },
  texto: {
    color: "rgba(255,255,255,0.75)",
    fontSize: "0.72rem",
    letterSpacing: "0.1em",
    margin: 0,
  },
  slogan: {
    color: "rgba(255,255,255,0.65)",
    fontSize: "0.9rem",
    fontWeight: 700,
    letterSpacing: "0.15em",
    marginTop: "6px",
  },
}