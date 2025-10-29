import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const jobData = [
  { id: 1, title: "Frontend Developer", type: "Job", paid: true, role: "Developer", company: "TechNova", location: "Remote" },
  { id: 2, title: "Marketing Intern", type: "Internship", paid: false, role: "Marketing", company: "Brandify", location: "Delhi" },
  { id: 3, title: "Data Analyst Intern", type: "Internship", paid: true, role: "Data Analyst", company: "InsightX", location: "Bangalore" },
  { id: 4, title: "Backend Developer", type: "Job", paid: true, role: "Developer", company: "CodeWorks", location: "Remote" },
  { id: 5, title: "HR Intern", type: "Internship", paid: false, role: "HR", company: "PeopleFirst", location: "Mumbai" },
  { id: 6, title: "UI/UX Designer", type: "Job", paid: true, role: "Designer", company: "Creatify", location: "Remote" },
];
const roles = ["All", "Developer", "Marketing", "Data Analyst", "HR", "Designer"];
const types = ["All", "Job", "Internship"];

const JobPage = () => {
  const [paidFilter, setPaidFilter] = React.useState("all");
  const [roleFilter, setRoleFilter] = React.useState("All");
  const [typeFilter, setTypeFilter] = React.useState("All");
  const [search, setSearch] = React.useState("");
  const [sort, setSort] = React.useState("relevant");
  const [page, setPage] = React.useState(1);
  const pageSize = 6;

  const baseFiltered = jobData.filter(item => {
    const paidMatch = paidFilter === "all" || (paidFilter === "paid" ? item.paid : !item.paid);
    const roleMatch = roleFilter === "All" || item.role === roleFilter;
    const typeMatch = typeFilter === "All" || item.type === typeFilter;
    const s = search.trim().toLowerCase();
    const searchMatch = !s || [item.title, item.company, item.location, item.role].some(v => v.toLowerCase().includes(s));
    return paidMatch && roleMatch && typeMatch && searchMatch;
  });

  const sorted = [...baseFiltered].sort((a, b) => {
    if (sort === "title") return a.title.localeCompare(b.title);
    if (sort === "company") return a.company.localeCompare(b.company);
    // relevant: keep data order
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = sorted.slice((page - 1) * pageSize, page * pageSize);

  React.useEffect(() => {
    setPage(1);
  }, [paidFilter, roleFilter, typeFilter, search]);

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
        <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, letterSpacing: "-1px", textShadow: "0 2px 8px #e3f0ff" }}>Job & Internship Opportunities</h1>
        <p style={{ fontSize: 20, color: "#2193b0", marginBottom: 32, fontWeight: 500 }}>
          Browse and apply for jobs and internships across different roles. Use the filters below to find paid/unpaid opportunities, specific roles, and types.
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 16,
          marginBottom: 28,
        }}>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(240px, 1fr) 180px 180px 180px 180px", gap: 12, alignItems: "center" }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search job title, company, location..."
              style={{ padding: "12px 14px", borderRadius: 12, border: "1px solid #d7e9ff", background: "#fff", fontSize: 16 }}
            />
            <div>
              <label style={{ fontWeight: 700, marginRight: 8, color: "#4a90e2" }}>Type</label>
              <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={{ padding: "10px 14px", borderRadius: 10, fontWeight: 600, fontSize: 16 }}>
                {types.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontWeight: 700, marginRight: 8, color: "#4a90e2" }}>Internship</label>
              <select value={paidFilter} onChange={e => setPaidFilter(e.target.value)} style={{ padding: "10px 14px", borderRadius: 10, fontWeight: 600, fontSize: 16 }}>
                <option value="all">All</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
              </select>
            </div>
            <div>
              <label style={{ fontWeight: 700, marginRight: 8, color: "#4a90e2" }}>Role</label>
              <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} style={{ padding: "10px 14px", borderRadius: 10, fontWeight: 600, fontSize: 16 }}>
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontWeight: 700, marginRight: 8, color: "#4a90e2" }}>Sort</label>
              <select value={sort} onChange={e => setSort(e.target.value)} style={{ padding: "10px 14px", borderRadius: 10, fontWeight: 600, fontSize: 16 }}>
                <option value="relevant">Most relevant</option>
                <option value="title">Title (A-Z)</option>
                <option value="company">Company (A-Z)</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ color: "#666" }}>{sorted.length} results</span>
            {(paidFilter !== "all" || roleFilter !== "All" || typeFilter !== "All" || search) ? (
              <button onClick={() => { setPaidFilter("all"); setRoleFilter("All"); setTypeFilter("All"); setSearch(""); }} style={{ marginLeft: 4, background: "#eef6ff", color: "#2b6cb0", border: "1px solid #c6e0ff", borderRadius: 20, padding: "6px 12px", cursor: "pointer" }}>Clear filters</button>
            ) : null}
          </div>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "36px",
        }}>
          {current.length === 0 ? (
            <div style={{ gridColumn: "1/-1", color: "#888", fontSize: 20, fontWeight: 600 }}>No opportunities found for selected filters.</div>
          ) : (
            current.map(item => (
              <div key={item.id} style={{
                background: "#fff",
                borderRadius: 16,
                boxShadow: "0 8px 24px rgba(17, 24, 39, 0.08)",
                padding: 20,
                textAlign: "left",
                display: "grid",
                gridTemplateRows: "auto auto 1fr auto",
                gap: 10,
                minHeight: 200,
                border: "1px solid #eef2f7",
                transition: "transform .15s ease, box-shadow .15s ease",
                cursor: "pointer",
              }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 28px rgba(17,24,39,.12)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(17,24,39,.08)'; }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#0f5ba7" }}>{item.title}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ background: item.type === 'Job' ? '#e8f5e9' : '#e3f2fd', color: item.type === 'Job' ? '#2e7d32' : '#1565c0', border: '1px solid #d0e6ff', borderRadius: 999, padding: '6px 10px', fontSize: 12, fontWeight: 700 }}>{item.type}</span>
                    <span style={{ background: item.paid ? '#fff7e6' : '#f3e8ff', color: item.paid ? '#b26a00' : '#7b1fa2', border: '1px solid #fbe0a3', borderRadius: 999, padding: '6px 10px', fontSize: 12, fontWeight: 700 }}>{item.paid ? 'Paid' : 'Unpaid'}</span>
                  </div>
                </div>
                <div style={{ color: '#374151', fontSize: 14 }}>
                  <span style={{ marginRight: 8 }}>Company:</span>
                  <strong>{item.company}</strong>
                  <span style={{ marginLeft: 16, marginRight: 8 }}>• Location:</span>
                  <strong>{item.location}</strong>
                </div>
                <div style={{ color: '#4b5563', fontSize: 14 }}>
                  Role: <strong>{item.role}</strong>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                  {[item.role, item.location, item.type].map((t, i) => (
                    <span key={i} style={{ border: '1px solid #e5e7eb', background: '#f9fafb', color: '#374151', borderRadius: 999, padding: '4px 10px', fontSize: 12 }}>{t}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                  <button style={{
                    background: "linear-gradient(90deg, #6dd5ed 0%, #2193b0 100%)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 10,
                    padding: "10px 18px",
                    fontWeight: 700,
                    fontSize: 15,
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(31, 38, 135, 0.15)",
                  }}>Apply</button>
                  <button style={{
                    background: '#fff',
                    color: '#0f5ba7',
                    border: '1px solid #cfe2ff',
                    borderRadius: 10,
                    padding: '10px 14px',
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: 'pointer'
                  }}>Save</button>
                </div>
              </div>
            ))
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 28 }}>
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid #dbeafe', background: page === 1 ? '#f3f4f6' : '#fff', color: '#1f2937', cursor: page === 1 ? 'not-allowed' : 'pointer' }}>Prev</button>
          <span style={{ color: '#6b7280', fontWeight: 600 }}>Page {page} of {totalPages}</span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid #dbeafe', background: page === totalPages ? '#f3f4f6' : '#fff', color: '#1f2937', cursor: page === totalPages ? 'not-allowed' : 'pointer' }}>Next</button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default JobPage;
