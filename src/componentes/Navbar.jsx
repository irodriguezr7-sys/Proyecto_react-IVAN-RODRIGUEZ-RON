export default function Navbar() {
  return (
    <nav style={estilos.barra}>
      <span style={estilos.logo}>🇪🇨 La Tri</span>
      <span style={estilos.texto}>MUNDIAL 2026</span>
    </nav>
  )
}

const estilos = {
  barra: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    zIndex: 100,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 28px",
    background: "rgba(0,0,0,0.5)",
    backdropFilter: "blur(6px)",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    boxSizing: "border-box",
  },
  logo: {
    color: "white",
    fontWeight: 900,
    fontSize: "1rem",
    letterSpacing: "0.1em",
  },
  texto: {
    color: "rgba(255,255,255,0.5)",
    fontSize: "0.75rem",
    letterSpacing: "0.1em",
  },
}