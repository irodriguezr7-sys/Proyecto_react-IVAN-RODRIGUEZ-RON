import { useState } from "react"

export default function Votacion() {

  const [votoAlineacion, setVotoAlineacion] = useState(null)
  const [votoMundial, setVotoMundial]       = useState(null)

  return (
    <div style={estilos.contenedor}>

      <div style={estilos.pregunta}>
        <p style={estilos.texto}>¿Te gusta esta alineación?</p>
        <div style={estilos.botones}>
          <button
            style={{ ...estilos.btn, background: votoAlineacion === "si" ? "#0a7a5a" : "rgba(255,255,255,0.08)" }}
            onClick={() => setVotoAlineacion("si")}
          >
            👍 Sí
          </button>
          <button
            style={{ ...estilos.btn, background: votoAlineacion === "no" ? "#8a2020" : "rgba(255,255,255,0.08)" }}
            onClick={() => setVotoAlineacion("no")}
          >
            👎 No
          </button>
        </div>
        {votoAlineacion === "si" && <p style={estilos.mensaje}>Es que asi deberia ser los titulares verdad #fueraBecassese #vuelveProfeAlfaro</p>}
        {votoAlineacion === "no" && <p style={estilos.mensaje}>¿Toco poner a Paez titular? o Ramirez por Galindez mejor</p>}
      </div>

      <div style={estilos.pregunta}>
        <p style={estilos.texto}>¿Ecuador ganará este Mundial?</p>
        <div style={estilos.botones}>
          <button
            style={{ ...estilos.btn, background: votoMundial === "si" ? "#0a7a5a" : "rgba(255,255,255,0.08)" }}
            onClick={() => setVotoMundial("si")}
          >
            👍 Sí
          </button>
          <button
            style={{ ...estilos.btn, background: votoMundial === "no" ? "#8a2020" : "rgba(255,255,255,0.08)" }}
            onClick={() => setVotoMundial("no")}
          >
            👎 No
          </button>
        </div>
        {votoMundial === "si" && <p style={estilos.mensaje}>Si se puedeeeeeee! Vamos por la primera copa</p>}
        {votoMundial === "no" && <p style={estilos.mensaje}>Confiee no sea así, le ganamos a todos </p>}
      </div>

    </div>
  )
}

const estilos = {
  contenedor: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    marginTop: "20px",
  },
  pregunta: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
  },
  texto: {
    color: "rgba(255,255,255,0.8)",
    fontSize: "0.85rem",
    letterSpacing: "0.05em",
    textAlign: "center",
  },
  botones: {
    display: "flex",
    gap: "10px",
  },
  btn: {
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "8px",
    padding: "8px 20px",
    color: "white",
    fontSize: "0.85rem",
    cursor: "pointer",
    transition: "background 0.2s ease",
    fontFamily: "'Segoe UI', sans-serif",
  },
  mensaje: {
    color: "rgba(255,255,255,0.6)",
    fontSize: "0.75rem",
    letterSpacing: "0.05em",
    textAlign: "center",
    marginTop: "2px",
  },
}