import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const applyData = [
  { id: 1, title: "Frontend Developer", type: "Job", paid: true, role: "Developer", company: "TechNova", location: "Remote" },
  { id: 2, title: "Marketing Intern", type: "Internship", paid: false, role: "Marketing", company: "Brandify", location: "Delhi" },
  { id: 3, title: "Data Analyst Intern", type: "Internship", paid: true, role: "Data Analyst", company: "InsightX", location: "Bangalore" },
  { id: 4, title: "Backend Developer", type: "Job", paid: true, role: "Developer", company: "CodeWorks", location: "Remote" },
  { id: 5, title: "HR Intern", type: "Internship", paid: false, role: "HR", company: "PeopleFirst", location: "Mumbai" },
  { id: 6, title: "UI/UX Designer", type: "Job", paid: true, role: "Designer", company: "Creatify", location: "Remote" },
  { id: 7, title: "AI Hackathon", type: "Hackathon", paid: true, role: "AI/ML", company: "OpenAI", location: "Online" },
  { id: 8, title: "Web Dev Hackathon", type: "Hackathon", paid: false, role: "Developer", company: "HackClub", location: "Online" },
];

const roles = ["All", "Developer", "Marketing", "Data Analyst", "HR", "Designer", "AI/ML"];
const types = ["All", "Job", "Internship", "Hackathon"];
const sorts = [
  { id: "relevant", label: "Most relevant" },
  { id: "latest", label: "Latest" },
  { id: "paid", label: "Paid first" },
];

const ApplyPage = () => {
  const [paidFilter, setPaidFilter] = React.useState("all");
  const [roleFilter, setRoleFilter] = React.useState("All");
  const [typeFilter, setTypeFilter] = React.useState("All");
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState("relevant");
  const [saved, setSaved] = React.useState(() => new Set());
  const [showModal, setShowModal] = React.useState(false);
  const [activeJob, setActiveJob] = React.useState(null);
  const [form, setForm] = React.useState({ name: "", email: "", resume: "" });
  const [formError, setFormError] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const filteredApply = applyData
    .filter(item => {
    const paidMatch = paidFilter === "all" || (paidFilter === "paid" ? item.paid : !item.paid);
    const roleMatch = roleFilter === "All" || item.role === roleFilter;
    const typeMatch = typeFilter === "All" || item.type === typeFilter;
      const q = query.trim().toLowerCase();
      const searchMatch = !q || [item.title, item.company, item.location, item.role].some(v => v.toLowerCase().includes(q));
      return paidMatch && roleMatch && typeMatch && searchMatch;
    })
    .sort((a, b) => {
      if (sort === "latest") return b.id - a.id;
      if (sort === "paid") return (b.paid === a.paid) ? 0 : (b.paid ? 1 : -1);
      return 0;
    });

  function toggleSave(id) {
    setSaved(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function openApply(job) {
    setActiveJob(job);
    setForm({ name: "", email: "", resume: "" });
    setSubmitted(false);
    setFormError("");
    setShowModal(true);
  }

  function submitForm(e) {
    e.preventDefault();
    if (!form.name || !form.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email) || !form.resume) {
      setFormError("Please fill name, valid email, and resume URL.");
      return;
    }
    setFormError("");
    setSubmitted(true);
    setTimeout(() => {
      setShowModal(false);
      alert(`Application submitted for ${activeJob?.title} at ${activeJob?.company}!`);
    }, 900);
  }

  const chip = (label, active, onClick) => (
    <button
      onClick={onClick}
      aria-pressed={active}
      style={{
        padding: "8px 12px",
        borderRadius: 999,
        border: active ? "2px solid #0ea5e9" : "1px solid #e5e7eb",
        background: active ? "#e0f2fe" : "#fff",
        color: "#0f172a",
        fontWeight: 700,
        cursor: "pointer",
      }}
    >{label}</button>
  );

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
        maxWidth: 1100,
        margin: "0 auto",
        textAlign: "center",
        paddingTop: 40,
        paddingBottom: 40,
        marginTop: 80,
      }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 10, letterSpacing: "-1px", textShadow: "0 2px 8px #e3f0ff" }}>Apply for Jobs, Internships & Hackathons</h1>
        <p style={{ fontSize: 18, color: "#2193b0", marginBottom: 14, fontWeight: 500 }}>Find opportunities by role, type, and compensation. Save interesting listings and apply in one click.</p>

        {/* Controls bar */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr 1fr",
          gap: 12,
          margin: "14px 0 14px",
          alignItems: "center",
        }}>
          <input
            placeholder="Search title, company, location..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 16 }}
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid #e5e7eb", fontWeight: 600 }}>
            {sorts.map(s => (<option key={s.id} value={s.id}>{s.label}</option>))}
          </select>
          <div style={{ textAlign: "right", color: "#0f172a", fontWeight: 700 }}>{filteredApply.length} results</div>
        </div>

        {/* Filter chips */}
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
          {chip(`Type: ${typeFilter}`, typeFilter !== "All", () => setTypeFilter(typeFilter === "All" ? "Job" : "All"))}
          {chip(`Internship: ${paidFilter}`, paidFilter !== "all", () => setPaidFilter(paidFilter === "all" ? "paid" : "all"))}
          {chip(`Role: ${roleFilter}`, roleFilter !== "All", () => setRoleFilter(roleFilter === "All" ? "Developer" : "All"))}
        </div>

        {/* Drop-down filters for precision */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: 12,
          marginBottom: 18,
          flexWrap: "wrap",
        }}>
          <div>
            <label style={{ fontWeight: 700, marginRight: 8, color: "#72bfe6" }}>Type:</label>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ padding: "10px 14px", borderRadius: 10, fontWeight: 600, fontSize: 15 }}>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 700, marginRight: 8, color: "#72bfe6" }}>Internship Type:</label>
            <select value={paidFilter} onChange={e => setPaidFilter(e.target.value)} style={{ padding: "10px 14px", borderRadius: 10, fontWeight: 600, fontSize: 15 }}>
              <option value="all">All</option>
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 700, marginRight: 8, color: "#72bfe6" }}>Role:</label>
            <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} style={{ padding: "10px 14px", borderRadius: 10, fontWeight: 600, fontSize: 15 }}>
              {roles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 16,
        }}>
          {filteredApply.length === 0 ? (
            <div style={{ gridColumn: "1/-1", color: "#64748b", fontSize: 18, fontWeight: 600, background: "#fff", border: "1px dashed #cbd5e1", borderRadius: 14, padding: 18 }}>No opportunities found. Try different filters.</div>
          ) : (
            filteredApply.map(item => (
              <div key={item.id} style={{
                background: "#fff",
                borderRadius: 16,
                boxShadow: "0 6px 22px rgba(2,6,23,0.06)",
                padding: "18px 16px",
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                minHeight: 200,
                border: "1px solid #eef2ff",
                transition: "transform .2s, box-shadow .2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 14px 36px rgba(2,6,23,0.12)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 6px 22px rgba(2,6,23,0.06)'; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#0f172a" }}>{item.title}</div>
                  <button aria-label="Save listing" onClick={() => toggleSave(item.id)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: 18 }}>
                    {saved.has(item.id) ? "★" : "☆"}
                  </button>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, background: "#f1f5f9", color: "#0f172a", padding: "4px 8px", borderRadius: 999 }}>{item.type}</span>
                  <span style={{ fontSize: 12, background: item.paid ? "#ecfeff" : "#fff7ed", color: "#0f172a", padding: "4px 8px", borderRadius: 999 }}>{item.paid ? "Paid" : "Unpaid"}</span>
                  <span style={{ fontSize: 12, background: "#f1f5f9", color: "#0f172a", padding: "4px 8px", borderRadius: 999 }}>{item.role}</span>
                  <span style={{ fontSize: 12, background: "#f1f5f9", color: "#0f172a", padding: "4px 8px", borderRadius: 999 }}>{item.location}</span>
                </div>
                <div style={{ fontSize: 14, color: "#334155" }}>Company: <b>{item.company}</b></div>
                <div style={{ display: "flex", gap: 8, marginTop: "auto" }}>
                  <button onClick={() => openApply(item)} style={{
                  background: "linear-gradient(90deg, #6dd5ed 0%, #2193b0 100%)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                    padding: "10px 16px",
                  fontWeight: 700,
                    fontSize: 15,
                  cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(31,38,135,0.10)",
                }}>Apply</button>
                  <button onClick={() => toggleSave(item.id)} style={{
                    background: "#fff",
                    color: "#0f172a",
                    border: "1px solid #e5e7eb",
                    borderRadius: 10,
                    padding: "10px 14px",
                    fontWeight: 700,
                    fontSize: 15,
                    cursor: "pointer",
                  }}>{saved.has(item.id) ? "Saved" : "Save"}</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Apply modal */}
      {showModal && (
        <div role="dialog" aria-modal="true" style={{ position: "fixed", inset: 0, background: "rgba(2,6,23,0.48)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 60 }}>
          <div style={{ width: 520, maxWidth: "92vw", background: "#fff", borderRadius: 16, boxShadow: "0 24px 60px rgba(2,6,23,0.3)", padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div>
                <div style={{ fontWeight: 800, color: "#0f172a" }}>Apply to {activeJob?.title}</div>
                <div style={{ color: "#64748b", fontSize: 14 }}>{activeJob?.company} • {activeJob?.location}</div>
              </div>
              <button onClick={() => setShowModal(false)} aria-label="Close" style={{ background: "transparent", border: "none", fontSize: 20, cursor: "pointer" }}>×</button>
            </div>

            {submitted ? (
              <div style={{
                background: "#ecfeff",
                border: "1px solid #e0f2fe",
                borderRadius: 12,
                padding: 16,
                color: "#0f172a",
                fontWeight: 600,
                textAlign: "center",
              }}>
                ✅ Application sent! We emailed a confirmation to <b>{form.email}</b>.
              </div>
            ) : (
              <form onSubmit={submitForm}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }}>
                  <label style={{ textAlign: "left", fontWeight: 700, color: "#0f172a" }}>
                    Full name
                    <input value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #e5e7eb", marginTop: 6 }} />
                  </label>
                  <label style={{ textAlign: "left", fontWeight: 700, color: "#0f172a" }}>
                    Email
                    <input type="email" value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #e5e7eb", marginTop: 6 }} />
                  </label>
                  <label style={{ textAlign: "left", fontWeight: 700, color: "#0f172a" }}>
                    Resume URL (PDF)
                    <input value={form.resume} onChange={(e) => setForm(f => ({ ...f, resume: e.target.value }))} placeholder="https://.../resume.pdf" style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #e5e7eb", marginTop: 6 }} />
                  </label>
                  <label style={{ textAlign: "left", fontWeight: 700, color: "#0f172a" }}>
                    Note (optional)
                    <textarea rows={3} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #e5e7eb", marginTop: 6 }} placeholder={`Why are you a great fit for ${activeJob?.title}?`} />
                  </label>
                </div>
                {formError && <div style={{ color: "#dc2626", fontWeight: 700, marginTop: 8 }}>{formError}</div>}
                <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 12 }}>
                  <button type="button" onClick={() => setShowModal(false)} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: "10px 14px", fontWeight: 700, cursor: "pointer" }}>Cancel</button>
                  <button type="submit" style={{ background: "#10b981", color: "#fff", border: "none", borderRadius: 10, padding: "10px 16px", fontWeight: 800, cursor: "pointer" }}>Submit Application</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ApplyPage;
