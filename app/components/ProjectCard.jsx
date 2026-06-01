export default function ProjectCard({
  title, 
  description,
  status,
  technologies,
}) {
  return (
    <div className="project-card">
      <h2>{title}</h2>

      <p>{description}</p>

      <span className="status">{status}</span>

      <div className="tech-list">
        {technologies.map((tech, index) => (
          <span key={index} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}