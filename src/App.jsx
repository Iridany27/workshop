import Tarjeta from './components/Tarjeta';
import './App.css';

export default function App() {
  const datosUsuario = {
    nombre: "Alondra Iridany Saucedo Jiménez",
    profesion: "Desarrolladora Frontend React",
    biografia: "Apasionada por la creación de interfaces web modernas, reactivas y accesibles utilizando JavaScript, React y Vite.",
    habilidades: ["React.js", "JavaScript ES6+", "Vite", "CSS3 / Flexbox", "Zod", "Git / GitHub"],
    redes: {
      github: "https://github.com/Iridany27",
      linkedin: "https://linkedin.com"
    }
  };

  return (
    <main className="app-container">
      <h1>✨ Card Showcase</h1>
      <Tarjeta {...datosUsuario} />
    </main>
  );
}