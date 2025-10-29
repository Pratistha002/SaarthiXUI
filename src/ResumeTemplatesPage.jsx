import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const templates = [
  {
    id: 1,
    name: "Modern",
    image: "/assets/images/template1.jpg",
    description: "A clean, modern layout for tech roles.",
    cardClass: "template-modern",
    modalBg: "linear-gradient(135deg,#6366f1 0%,#818cf8 100%)",
    accent: "#6366f1"
  },
  {
    id: 2,
    name: "Classic",
    image: "/assets/images/template2.jpg",
    description: "Traditional format for all industries.",
    cardClass: "template-classic",
    modalBg: "linear-gradient(135deg,#fbbf24 0%,#f59e42 100%)",
    accent: "#f59e42"
  },
  {
    id: 3,
    name: "Minimal",
    image: "/assets/images/template3.jpg",
    description: "Simple, elegant, and focused.",
    cardClass: "template-minimal",
    modalBg: "linear-gradient(135deg,#10b981 0%,#34d399 100%)",
    accent: "#10b981"
  }
];

export default function ResumeTemplatesPage() {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);

  return (
    <section className="resume-templates-page container">
      <h2 style={{textAlign: 'center', fontWeight: 800, fontSize: '2.5rem', marginBottom: '1.5rem', background: 'linear-gradient(90deg,#6366f1,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
        Choose a Resume Template
      </h2>
      <div className="templates-grid">
        {templates.map((tpl) => (
          <div key={tpl.id} className={`template-card interactive ${tpl.cardClass}`}
            onClick={() => navigate(`/resume/personal/${tpl.id}`)}
            onMouseEnter={() => setPreview(tpl)}
            onMouseLeave={() => setPreview(null)}
            style={{cursor: 'pointer', position: 'relative'}}>
            <img src={tpl.image} alt={tpl.name} className="template-img" />
            <h3 style={{fontWeight: 700, margin: '1rem 0 0.5rem 0', color: tpl.accent}}>{tpl.name}</h3>
            <p style={{color: '#6b7280', fontSize: '1rem', marginBottom: 0}}>{tpl.description}</p>
            <span className="template-hover">Click to use</span>
            {preview && preview.id === tpl.id && (
              <div className="template-preview-modal" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: tpl.modalBg, borderRadius: '1rem', boxShadow: '0 8px 32px #6366f133', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 10}}>
                <img src={tpl.image} alt={tpl.name} style={{width: '90%', height: 'auto', borderRadius: '0.75rem', marginBottom: '1rem', boxShadow: '0 2px 12px #6366f133'}} />
                <div style={{fontWeight: 600, fontSize: '1.1rem', color: tpl.accent, marginBottom: '0.5rem'}}>{tpl.name} Preview</div>
                <div style={{color: '#fff', fontSize: '0.95rem', marginBottom: '1rem', textAlign: 'center'}}>{tpl.description}</div>
                <button className="use-template-btn" style={{padding: '0.5rem 1.5rem', background: tpl.accent, color: '#fff', border: 'none', borderRadius: '0.5rem', fontWeight: 700, cursor: 'pointer', fontSize: '1rem'}} onClick={e => {e.stopPropagation(); navigate(`/resume/personal/${tpl.id}`);}}>Use this template</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
