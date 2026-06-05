import Navbar  from "./componentes/Navbar.jsx"
import Hero    from "./componentes/Hero.jsx"
import Jugador from "./componentes/Jugador.jsx"
import Footer  from "./componentes/Footer.jsx"
import Votacion from "./componentes/Votacion.jsx"

const jugadores = [
  { id: 1,  nombre: "Hernán Galíndez", dorsal: 1,  posicion: "Portero",           club: "Huracan",           edad: 39, posX: "50%", posY: "90%", color: "#c59434" },
  { id: 2,  nombre: "Piero Hincapié",  dorsal: 3,  posicion: "Lateral Izquierdo", club: "Arsenal",           edad: 24, posX: "12%", posY: "68%", color: "#1a5a9a" },
  { id: 3,  nombre: "Willian Pacho",   dorsal: 6,  posicion: "Defensa Central",   club: "PSG",               edad: 24, posX: "35%", posY: "72%", color: "#1a5a9a" },
  { id: 4,  nombre: "Joel Ordóñez",    dorsal: 4,  posicion: "Defensa Central",   club: "Brujas",            edad: 22, posX: "65%", posY: "72%", color: "#1a5a9a" },
  { id: 5,  nombre: "Alan Franco",     dorsal: 21, posicion: "Lateral Derecho",   club: "Atlético Mineiro",  edad: 27, posX: "88%", posY: "68%", color: "#1a5a9a" },
  { id: 6,  nombre: "Moisés Caicedo",  dorsal: 23, posicion: "Pivote",            club: "Chelsea",           edad: 24, posX: "35%", posY: "53%", color: "#0a7a5a" },
  { id: 7,  nombre: "Pedro Vite",      dorsal: 15, posicion: "Pivote",            club: "Pumas",             edad: 24, posX: "65%", posY: "53%", color: "#0a7a5a" },
  { id: 8,  nombre: "Nilson Angulo",   dorsal: 20, posicion: "Extremo Izquierdo", club: "Sunderland",        edad: 22, posX: "12%", posY: "27%", color: "#8a2020" },
  { id: 9,  nombre: "Gonzalo Plata",   dorsal: 19, posicion: "Mediapunta",        club: "Flamengo",          edad: 25, posX: "50%", posY: "40%", color: "#e65525e1" },
  { id: 10, nombre: "John Yeboah",     dorsal: 9,  posicion: "Extremo Derecho",   club: "Venezia",           edad: 25, posX: "88%", posY: "27%", color: "#8a2020" },
  { id: 11, nombre: "Enner Valencia",  dorsal: 13, posicion: "Delantero Centro",  club: "Pachuca",           edad: 36, posX: "50%", posY: "13%", color: "#8a2020" },
]

export default function App() {
  return (
    <div style={estilos.pagina}>

      <div style={estilos.fondo}>
        <div style={{ flex: 2, background: "#7a5a06" }} />
        <div style={{ flex: 1, background: "#001f55" }} />
        <div style={{ flex: 1, background: "#6e0a12" }} />
      </div>

      <Navbar />

      <div style={estilos.contenido}>
        <Hero />

        <div style={estilos.cancha}>
          <div style={lineas.lineaCentro} />
          <div style={lineas.circulo} />
          <div style={lineas.areaArriba} />
          <div style={lineas.areaAbajo} />

          {jugadores.map((j) => (
            <Jugador
              key={j.id}
              nombre={j.nombre}
              dorsal={j.dorsal}
              posicion={j.posicion}
              club={j.club}
              edad={j.edad}
              posX={j.posX}
              posY={j.posY}
              color={j.color}
            />
          ))}
        </div>

        <p style={estilos.ayuda}>
          Coloca el Mouse encima de cualquier jugador para ver sus datos
        </p>

        <Votacion />

        <Footer />
      </div>
    </div>
  )
}

const estilos = {
  pagina: {
    minHeight: "100vh",
    fontFamily: "'Segoe UI', sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
  },
  fondo: {
    position: "fixed",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    zIndex: 0,
  },
  contenido: {
    position: "relative",
    zIndex: 10,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    maxWidth: "500px",
    padding: "80px 20px 20px",
    boxSizing: "border-box",
  },
  cancha: {
    position: "relative",
    width: "100%",
    aspectRatio: "7/10",
    background: "linear-gradient(180deg, rgba(14,85,42,0.92), rgba(10,60,28,0.95))",
    border: "2px solid rgba(255,255,255,0.2)",
    borderRadius: "10px",
    marginTop: "14px",
    boxShadow: "0 4px 30px rgba(0,0,0,0.55)",
  },
  ayuda: {
    marginTop: "12px",
    color: "rgba(255,255,255,0.45)",
    fontSize: "0.68rem",
    letterSpacing: "0.08em",
  },
}

const lineas = {
  lineaCentro: {
    position: "absolute",
    top: "50%", left: "5%",
    width: "90%", height: "1px",
    background: "rgba(255,255,255,0.2)",
    transform: "translateY(-50%)",
  },
  circulo: {
    position: "absolute",
    top: "50%", left: "50%",
    width: "20%", aspectRatio: "1",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "50%",
    transform: "translate(-50%,-50%)",
  },
  areaArriba: {
    position: "absolute",
    top: "2%", left: "25%",
    width: "50%", height: "16%",
    border: "1px solid rgba(255,255,255,0.2)",
    borderTop: "none",
  },
  areaAbajo: {
    position: "absolute",
    bottom: "2%", left: "25%",
    width: "50%", height: "16%",
    border: "1px solid rgba(255,255,255,0.2)",
    borderBottom: "none",
  },
}