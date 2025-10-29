import React from "react";

export default function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-image-wrapper">
        <img 
          src={project.image || "/assets/images/placeholder-avatar.svg"} 
          alt={project.title}
          className="project-image"
        />
      </div>
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        {project.technologies && (
          <div className="project-tech">
            {project.technologies.map((tech, i) => (
              <span key={i} className="tech-pill">{tech}</span>
            ))}
          </div>
        )}
        {project.link && (
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="project-link"
          >
            View Project →
          </a>
        )}
      </div>
    </div>
  );
}
