import React from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

export default function ResumeEducationDetails() {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const location = useLocation();
  const [form, setForm] = React.useState({ degree: "", school: "", year: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleNext(e) {
    e.preventDefault();
    navigate(`/resume/experience/${templateId}`, { state: { ...location.state, ...form } });
  }

  return (
    <div className="resume-form-card">
      <form className="resume-form colorful" onSubmit={handleNext}>
        <h2 className="form-title">Education Details</h2>
        <input name="degree" placeholder="Degree" value={form.degree} onChange={handleChange} required />
        <input name="school" placeholder="School/College" value={form.school} onChange={handleChange} required />
        <input name="year" placeholder="Year of Graduation" value={form.year} onChange={handleChange} required />
        <button type="submit" className="form-btn">Next</button>
      </form>
    </div>
  );
}
