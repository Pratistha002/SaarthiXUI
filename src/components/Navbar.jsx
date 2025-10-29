import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [active, setActive] = useState("students");
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleScroll = (id) => {
    if (id === "pricing") {
      navigate("/pricing");
      setOpen(false);
      return;
    }
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  const handleLogin = () => {
    // For demo purposes, we'll just toggle the login state
    // In a real app, this would handle actual authentication
    setIsLoggedIn(true);
    setOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setOpen(false);
  };

  useEffect(() => {
    const sections = ["students", "institute", "industry", "resources", "pricing", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar" role="navigation" aria-label="Main navigation">
      <div className="brand">SaarthiX</div>

      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="hamburger" aria-hidden="true" />
      </button>

      <nav className={`navlinks ${open ? "open" : ""}`}>
        <div className="nav-item dropdown">
          <button 
            onClick={() => handleScroll("students")} 
            className={`dropdown-toggle ${active === "students" ? "active" : ""}`}
            aria-current={active === "students" ? "page" : undefined}
          >
            Students
          </button>
          <div className="dropdown-menu">
            <div className="dropdown-section">
              <h6 className="dropdown-title">Services</h6>
              <a href="#job-blueprint" className="dropdown-item">Job Blueprint</a>
              <a href="/hire-me" className="dropdown-item" onClick={e => { e.preventDefault(); navigate('/hire-me'); setOpen(false); }}>Hire me Profile</a>
              <a href="/resume/templates" className="dropdown-item" onClick={e => { e.preventDefault(); navigate('/resume/templates'); setOpen(false); }}>Enhance Your Resume</a>
              <a href="/courses" className="dropdown-item" onClick={e => { e.preventDefault(); navigate('/courses'); setOpen(false); }}>Courses</a>
              <a href="/interview" className="dropdown-item" onClick={e => { e.preventDefault(); navigate('/interview'); setOpen(false); }}>Interview Preparation</a>
              <a href="#career-counselling" className="dropdown-item">Career Counselling</a>
            </div>
            <div className="dropdown-section">
              <h6 className="dropdown-title">Additional Services</h6>
              <a href="#psychometric-test" className="dropdown-item">Psychometric Test</a>
              <a href="/apply" className="dropdown-item" onClick={e => { e.preventDefault(); navigate('/apply'); setOpen(false); }}>Apply Jobs/ Internships/ Hackathons</a>
              <a href="#advance-training" className="dropdown-item">Advance Role-ready 🎓 Training</a>
            </div>
          </div>
        </div>
        <div className="nav-item dropdown">
          <button 
            onClick={() => handleScroll("institute")} 
            className={`dropdown-toggle ${active === "institute" ? "active" : ""}`}
            aria-current={active === "institute" ? "page" : undefined}
          >
            Institute
          </button>
          <div className="dropdown-menu">
            <div className="dropdown-section">
              <h6 className="dropdown-title">Services</h6>
              <a href="#internship-placement" className="dropdown-item">Internship and Placement Access</a>
              <a href="#trainings" className="dropdown-item">Trainings</a>
              <a href="#workshop" className="dropdown-item">Workshop</a>
              <a href="#expert-sessions" className="dropdown-item">Expert Sessions</a>
            </div>
            <div className="dropdown-section">
              <h6 className="dropdown-title">Collaboration</h6>
              <a href="#student-training-demand" className="dropdown-item">Student Training (On demand)</a>
              <a href="#student-training-ready" className="dropdown-item">Student Training (Role-Ready)</a>
            </div>
          </div>
        </div>
        <div className="nav-item dropdown">
          <button 
            onClick={() => handleScroll("industry")} 
            className={`dropdown-toggle ${active === "industry" ? "active" : ""}`}
            aria-current={active === "industry" ? "page" : undefined}
          >
            Industry
          </button>
          <div className="dropdown-menu">
            <div className="dropdown-section">
              <h6 className="dropdown-title">Services</h6>
              <a href="/post-job" className="dropdown-item" onClick={e => { e.preventDefault(); navigate('/post-job'); setOpen(false); }}>Post Jobs / Internship</a>
              <a href="#database-access" className="dropdown-item">Database Access</a>
              <a href="#technical-interview" className="dropdown-item">Technical Interview / Assessment</a>
              <a href="#post-hackathons" className="dropdown-item">Post Hackathons</a>
              <a href="#access-universities" className="dropdown-item">Access To Universities</a>
              <a href="#expert-session" className="dropdown-item">Expert 💬 Session</a>
            </div>
          </div>
        </div>
        <div className="nav-item dropdown">
          <button 
            onClick={() => handleScroll("resources")} 
            className={`dropdown-toggle ${active === "resources" ? "active" : ""}`}
            aria-current={active === "resources" ? "page" : undefined}
          >
            Resources
          </button>
          <div className="dropdown-menu">
            <div className="dropdown-section">
              <h6 className="dropdown-title">Student Resources</h6>
              <a href="/job" className="dropdown-item" onClick={e => { e.preventDefault(); navigate('/job'); setOpen(false); }}>Jobs</a>
              <a href="#blogs-articles" className="dropdown-item">Blogs & Articles</a>
            </div>
          </div>
        </div>
        <button 
          onClick={() => handleScroll("pricing")} 
          className={active === "pricing" ? "active" : ""}
          aria-current={active === "pricing" ? "page" : undefined}
        >
          Pricing
        </button>
        <button 
          onClick={() => handleScroll("contact")} 
          className={active === "contact" ? "active" : ""}
          aria-current={active === "contact" ? "page" : undefined}
        >
          Contact
        </button>

        <div className="nav-cta">
          {isLoggedIn ? (
            <button onClick={handleLogout} className="logout-btn" aria-label="Sign out of your account">
              Logout
            </button>
          ) : (
            <button onClick={handleLogin} className="login-btn" aria-label="Sign in to your account">
              Login
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
