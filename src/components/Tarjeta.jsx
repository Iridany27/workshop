/**
 * Componente: Tarjeta de Presentación
 * Estudiante: Alondra Iridany Saucedo Jiménez
 */

export default function Tarjeta({ nombre, profesion, biografia, habilidades, redes }) {
  return (
    <div className="card-container">
      <div className="card-header">
        <div className="avatar">{nombre.charAt(0)}</div>
        <h2>{nombre}</h2>
        <span className="badge-profesion">{profesion}</span>
      </div>
      
      <p className="card-bio">{biografia}</p>

      <div className="card-section">
        <h3>🚀 Habilidades Principales</h3>
        <div className="skills-container">
          {habilidades.map((skill, index) => (
            <span key={index} className="skill-chip">{skill}</span>
          ))}
        </div>
      </div>

      <div className="card-footer">
        <a href={redes.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={redes.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </div>
  );
}