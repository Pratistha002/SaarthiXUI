import React from "react";

export default function ExperienceTimeline({ experiences }) {
  return (
    <div className="experience-timeline">
      {experiences.map((exp, index) => (
        <div key={exp.id || index} className="timeline-item">
          <div className="timeline-marker"></div>
          <div className="timeline-content">
            <h3 className="experience-title">{exp.title}</h3>
            <div className="experience-company">{exp.company}</div>
            <div className="experience-duration">{exp.duration}</div>
            <p className="experience-description">{exp.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
