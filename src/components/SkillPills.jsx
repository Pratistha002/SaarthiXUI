import React from "react";

export default function SkillPills({ skills }) {
  return (
    <div className="skills-container">
      {skills.map((skill, index) => (
        <div key={index} className="skill-pill-wrapper">
          <div className="skill-pill">
            <span className="skill-name">{skill.name}</span>
            {skill.proficiency && (
              <div className="skill-proficiency">
                <div 
                  className="skill-progress-bar"
                  style={{ width: `${skill.proficiency}%` }}
                ></div>
              </div>
            )}
          </div>
          {skill.proficiency && (
            <span className="skill-percentage">{skill.proficiency}%</span>
          )}
        </div>
      ))}
    </div>
  );
}
