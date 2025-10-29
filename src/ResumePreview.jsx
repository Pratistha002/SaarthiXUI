import React from "react";
import { useLocation, useParams } from "react-router-dom";

export default function ResumePreview() {
  const location = useLocation();
  const { templateId } = useParams();
  const data = location.state || {};

  function handleDownload() {
    window.print(); // Simple print-to-PDF for now
  }

  return (
    <div className="resume-preview colorful container">
      <h2 className="form-title" style={{marginBottom: '2rem'}}>Resume Preview</h2>
      <div className="resume-template-card">
        <div className="resume-template-header">
          <h3 style={{fontWeight: 800, fontSize: '2rem', background: 'linear-gradient(90deg,#6366f1,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>{data.name}</h3>
          <div style={{color: '#6b7280', fontSize: '1.1rem'}}>{data.email} | {data.phone}</div>
        </div>
        <div className="resume-template-section">
          <h4>Address</h4>
          <p>{data.address}</p>
        </div>
        <div className="resume-template-section">
          <h4>Education</h4>
          <p><strong>Degree:</strong> {data.degree}</p>
          <p><strong>School:</strong> {data.school}</p>
          <p><strong>Year:</strong> {data.year}</p>
        </div>
        <div className="resume-template-section">
          <h4>Experience</h4>
          <p><strong>Company:</strong> {data.company}</p>
          <p><strong>Role:</strong> {data.role}</p>
          <p><strong>Duration:</strong> {data.duration}</p>
        </div>
      </div>
      <button onClick={handleDownload} className="form-btn" style={{marginTop: '2rem'}}>Download Resume</button>
    </div>
  );
}
