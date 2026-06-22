import { useState } from "react";
import "./App.css";

// ===== IMÁGENES =====
import astridLeonFoto from "./assets/coreografia/astrid.png";
import astridLeonVideo from "./assets/coreografia/astrid.mp4";

import marilusFoto from "./assets/coreografia/Marilus torres.png";
import marilusVideo from "./assets/coreografia/Marilus torres.mp4";

import KeiverFoto from "./assets/coreografia/Keiver.png";
import KeiverVideo from "./assets/coreografia/Keiver.mp4";

import PaulaFoto from "./assets/coreografia/Paula.png";
import PaulaVideo from "./assets/coreografia/Paula.mp4";

import SamuelFoto from "./assets/coreografia/Samuel.png";
import SamuelVideo from "./assets/coreografia/Samuel.mp4";

import LauraLopezFoto from "./assets/coreografia/LauraLópez.png";
import LauraLopezVideo from "./assets/coreografia/LauraLópez.mp4";

import ASTRIDFoto from "./assets/coreografia/astrid.png";
import ASTRIDVideo from "./assets/coreografia/astrid.mp4";

import DanielOspinaFoto from "./assets/coreografia/DanielOspina.png";
import DanielOspinaVideo from "./assets/coreografia/DanielOspina.mp4";

import AndresFelipeRianoFoto from "./assets/literatura/AndrésFelipeRiaño.png";
import JuanDavidcuervoFoto from "./assets/literatura/JuanDavidcuervo.png";

import YilderFoto from "./assets/musica/Yilder.png";
import YilderVideo from "./assets/musica/Yilder.mp4";

import RicardopinzonFoto from "./assets/musica/Ricardopinzon.png";
import RicardopinzonVideo from "./assets/musica/Ricardopinzon.mp4";

// ===== GANADORES =====
import GranganadorFoto from "./assets/ganador/Granganador.png";
import AstridFoto from "./assets/ganador/Astrid.png";
import YilderMusicaFoto from "./assets/ganador/YilderMusica.png";

// ===== DATOS =====
const podioGanadores = [
  { puesto: "2", nombre: "Astrid Leon", categoria: "Talento destacado", foto: AstridFoto },
  { puesto: "1", nombre: "Laura Lopez", categoria: "Gran ganador", foto: GranganadorFoto },
  { puesto: "3", nombre: "Yilder", categoria: "Mencion especial", foto: YilderMusicaFoto },
];

const coreografiaParticipantes = [
  { nombre: "Astrid León", foto: astridLeonFoto, video: astridLeonVideo },
  { nombre: "Marilus Torres", foto: marilusFoto, video: marilusVideo },
  { nombre: "Keiver", foto: KeiverFoto, video: KeiverVideo },
  { nombre: "Paula", foto: PaulaFoto, video: PaulaVideo },
  { nombre: "Samuel Ramírez", foto: SamuelFoto, video: SamuelVideo },
  { nombre: "Laura López", foto: LauraLopezFoto, video: LauraLopezVideo },
  { nombre: "Astrid", foto: ASTRIDFoto, video: ASTRIDVideo },
  { nombre: "Daniel Ospina", foto: DanielOspinaFoto, video: DanielOspinaVideo },
];

const literaturaParticipantes = [
  { nombre: "Andrés Felipe Riaño", libro: "Voy tarde para el Sena", foto: AndresFelipeRianoFoto },
  { nombre: "Juan David Cuervo", libro: "El hombre que se tenía a sí mismo", foto: JuanDavidcuervoFoto },
];

const musicaParticipantes = {
  interpretes: [{ nombre: "Yilder", foto: YilderFoto, video: YilderVideo }],
  cantantes: [{ nombre: "Ricardo Pinzón", foto: RicardopinzonFoto, video: RicardopinzonVideo }],
};

const categoriasCatalogo = [
  {
    id: "coreografia",
    boton: "Coreografía",
    descripcion: "Movimiento y creatividad en escena.",
    participantes: coreografiaParticipantes,
  },
  {
    id: "literatura",
    boton: "Literatura",
    descripcion: "Historias y escritura creativa.",
    participantes: literaturaParticipantes,
  },
  {
    id: "musica",
    boton: "Música",
    descripcion: "Interpretación musical.",
    participantes: [
      ...musicaParticipantes.interpretes,
      ...musicaParticipantes.cantantes,
    ],
  },
];

function App() {
  const [categoriaActiva, setCategoriaActiva] = useState("todos");

  const categoriaSeleccionada = categoriasCatalogo.find(
    (c) => c.id === categoriaActiva
  );

  return (
    <main className="talentos-page">

      <header className="hero-talentos">
        <nav className="topbar">
          <a className="brand-mark" href="#">BT<span>26</span></a>
          <div>
            <a href="#categorias">Categorías</a>
            <a href="#podio">Podio</a>
          </div>
        </nav>

        <div className="hero-content">
          <h1>Batalla de Talentos</h1>
          <p>Gala artística 2026</p>
          <span>Plataforma de danza, música y literatura.</span>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#categorias">Ver</a>
            <a className="btn btn-secondary" href="#podio">Ganadores</a>
          </div>
        </div>
      </header>

      {/* PODIO */}
      <section id="podio" className="podio-section">
        <h2>Ganadores</h2>
        <div className="podio-grid">
          {podioGanadores.map((g) => (
            <div key={g.puesto} className="podio-card">
              <img src={g.foto} alt={g.nombre} />
              <h3>{g.nombre}</h3>
              <p>{g.categoria}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section id="categorias">
        <h2>Categorías</h2>

        <div className="category-tabs">
          <button onClick={() => setCategoriaActiva("todos")}>Todos</button>
          {categoriasCatalogo.map((c) => (
            <button key={c.id} onClick={() => setCategoriaActiva(c.id)}>
              {c.boton}
            </button>
          ))}
        </div>

        {categoriaActiva === "todos" ? (
          <p>Selecciona una categoría</p>
        ) : (
          <div className="cards-grid">
            {categoriaSeleccionada.participantes.map((p, i) => (
              <div key={i} className="participant-card">
                <img src={p.foto} alt={p.nombre} />
                <h3>{p.nombre}</h3>
                {p.libro && <p>{p.libro}</p>}
              </div>
            ))}
          </div>
        )}
      </section>

    </main>
  );
}

export default App;