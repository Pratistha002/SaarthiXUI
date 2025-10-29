import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const initialForm = {
  title: "",
  type: "Job",
  paid: "paid",
  role: "",
  company: "",
  location: "",
  description: "",
};

const roles = ["Developer", "Marketing", "Data Analyst", "HR", "Designer", "AI/ML", "Other"];
const types = ["Job", "Internship"];
const paidOptions = ["paid", "unpaid"];

const PostJobPage = () => {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    // Here you would send the form data to your backend
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e3f0ff 0%, #f8fbff 100%)",
      color: "#222",
      fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      <Navbar />
      <div style={{
        flex: 1,
        maxWidth: 600,
        margin: "80px auto 0 auto",
        background: "#fff",
        borderRadius: 20,
        boxShadow: "0 4px 24px 0 rgba(31, 38, 135, 0.10)",
        padding: "40px 32px",
        textAlign: "left",
      }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 18, color: "#2193b0" }}>Post a Job or Internship</h1>
        <p style={{ fontSize: 16, color: "#6dd5ed", marginBottom: 24 }}>
          Fill out the form below to post a new job or internship opportunity for students.
        </p>
        {submitted ? (
          <div style={{ color: "#2193b0", fontWeight: 700, fontSize: 18, textAlign: "center", marginTop: 32 }}>
            Thank you! Your job/internship has been posted.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <label style={{ fontWeight: 700 }}>Title</label>
            <input name="title" value={form.title} onChange={handleChange} required style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #e3f0ff", fontSize: 16 }} />

            <label style={{ fontWeight: 700 }}>Type</label>
            <select name="type" value={form.type} onChange={handleChange} style={{ padding: "10px 16px", borderRadius: 8, fontSize: 16 }}>
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>

            <label style={{ fontWeight: 700 }}>Paid/Unpaid</label>
            <select name="paid" value={form.paid} onChange={handleChange} style={{ padding: "10px 16px", borderRadius: 8, fontSize: 16 }}>
              {paidOptions.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
            </select>

            <label style={{ fontWeight: 700 }}>Role</label>
            <select name="role" value={form.role} onChange={handleChange} style={{ padding: "10px 16px", borderRadius: 8, fontSize: 16 }} required>
              <option value="">Select Role</option>
              {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>

            <label style={{ fontWeight: 700 }}>Company</label>
            <input name="company" value={form.company} onChange={handleChange} required style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #e3f0ff", fontSize: 16 }} />

            <label style={{ fontWeight: 700 }}>Location</label>
            <input name="location" value={form.location} onChange={handleChange} required style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #e3f0ff", fontSize: 16 }} />

            <label style={{ fontWeight: 700 }}>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} required rows={4} style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #e3f0ff", fontSize: 16 }} />

            <button type="submit" style={{
              background: "linear-gradient(90deg, #6dd5ed 0%, #2193b0 100%)",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              padding: "14px 0",
              fontWeight: 700,
              fontSize: 18,
              cursor: "pointer",
              marginTop: 12,
              boxShadow: "0 2px 8px 0 rgba(31, 38, 135, 0.10)",
              transition: "background 0.2s",
            }}>Post</button>
          </form>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default PostJobPage;
