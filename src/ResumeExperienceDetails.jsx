import React from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

export default function ResumeExperienceDetails() {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const location = useLocation();
  const [form, setForm] = React.useState({ company: "", role: "", duration: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    navigate(`/resume/preview/${templateId}`, { state: { ...location.state, ...form } });
  }

  return (
    <div className="resume-form-card">
      <form className="resume-form colorful" onSubmit={handleSubmit}>
        <h2 className="form-title">Experience Details</h2>
        <input name="company" placeholder="Company" value={form.company} onChange={handleChange} />
        <input name="role" placeholder="Role" value={form.role} onChange={handleChange} />
        <input name="duration" placeholder="Duration" value={form.duration} onChange={handleChange} />
        <button type="submit" className="form-btn">Submit</button>
      </form>
    </div>
  );
}
