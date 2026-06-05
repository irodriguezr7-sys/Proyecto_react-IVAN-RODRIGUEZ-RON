import { useState } from "react"

export default function Jugador({ nombre, dorsal, posicion, club, edad, posX, posY, color }) {
  const [activo, setActivo] = useState(false)

  return (
    <div
      style={{ ...estilos.contenedor, left: posX, top: posY, zIndex: activo ? 999 : 20 }}
      onMouseEnter={() => setActivo(true)}
      onMouseLeave={() => setActivo(false)}
    >
      <div style={{ ...estilos.circulo, background: color }}>
        {dorsal}
      </div>

      <span style={estilos.nombre}>{nombre.split(" ")[1]}</span>

      {activo && (
        <div style={estilos.tarjeta}>
          <strong style={{ color: color }}>#{dorsal} {nombre}</strong>
          <span>{posicion}</span>
          <span>Club: {club}</span>
          <span>Edad: {edad} años</span>
        </div>
      )}
    </div>
  )
}

const estilos = {
  contenedor: {
    position: "absolute",
    transform: "translate(-50%, -50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    cursor: "pointer",
  },
  circulo: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: 700,
    fontSize: "0.72rem",
    border: "2px solid rgba(255,255,255,0.4)",
    boxShadow: "0 2px 8px rgba(0,0,0,0.45)",
  },
  nombre: {
    marginTop: "3px",
    fontSize: "0.52rem",
    color: "rgba(255,255,255,0.82)",
    background: "rgba(0,0,0,0.62)",
    padding: "1px 5px",
    borderRadius: "3px",
    whiteSpace: "nowrap",
  },
  tarjeta: {
    position: "absolute",
    bottom: "calc(100% + 8px)",
    left: "50%",
    transform: "translateX(-50%)",
    background: "rgba(8,8,20,0.97)",
    border: "1px solid rgba(200,150,0,0.4)",
    borderRadius: "8px",
    padding: "10px 14px",
    minWidth: "160px",
    display: "flex",
    flexDirection: "column",
    gap: "3px",
    fontSize: "0.73rem",
    color: "rgba(255,255,255,0.85)",
    boxShadow: "0 6px 20px rgba(0,0,0,0.7)",
    pointerEvents: "none",
    lineHeight: "1.6",
    whiteSpace: "nowrap",
  },
}