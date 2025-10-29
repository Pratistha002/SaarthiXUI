import React from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function ResumePersonalDetails() {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const [form, setForm] = React.useState({ name: "", email: "", phone: "", address: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleNext(e) {
    e.preventDefault();
    navigate(`/resume/education/${templateId}`, { state: { ...form } });
  }

  return (
    <div className="resume-form-card">
      <form className="resume-form colorful" onSubmit={handleNext}>
        <h2 className="form-title">Personal Details</h2>
        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
        <button type="submit" className="form-btn">Next</button>
      </form>
    </div>
  );
}
