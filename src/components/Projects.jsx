import { useEffect, useState } from "react";
import { apiRequest } from "../api.js";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/api/projects")
      .then(setProjects)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="projects" className="section-wrap section">
      <p className="eyebrow">SOME THINGS I HAVE BUILT</p>
      <h2 className="section-title">Featured <span>Projects</span></h2>
      {loading && <p className="notice">Loading projects...</p>}
      {error && <p className="notice error">{error}. Check that the backend and MongoDB are running.</p>}
      {!loading && !error && projects.length === 0 && (
        <p className="notice">No projects found. Run <code>npm run seed</code> in the backend folder.</p>
      )}
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project._id}>
            {project.image ? (
              <img className="project-image" src={project.image} alt={project.title} />
            ) : (
              <div className="project-placeholder">PROJECT</div>
            )}
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {(project.technologies || []).map((tech) => <span key={tech}>{tech}</span>)}
              </div>
              <div className="project-actions">
                {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
                {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noreferrer">Live Demo ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
