export default function Hero() {
  return (
    <div style={estilos.contenedor}>
      <h1 style={estilos.titulo}>🇪🇨 ECUADOR</h1>
      <p style={estilos.subtitulo}> Alineación Titular que yo usaría para este Mundial 2026  </p>
    </div>
  )
}

const estilos = {
  contenedor: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "10px",
    paddingBottom: "10px",
  },
  titulo: {
    fontSize: "2.4rem",
    color: "white",
    fontWeight: 900,
    letterSpacing: "0.25em",
    margin: 0,
    textShadow: "0 2px 10px rgba(0,0,0,0.5)",
  },
  subtitulo: {
    color: "rgba(255,255,255,0.55)",
    fontSize: "0.75rem",
    letterSpacing: "0.15em",
    margin: "6px 0 0",
    textTransform: "uppercase",
  },
}