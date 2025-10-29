import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NavbarNoPricing() {
  const [active, setActive] = useState("students");
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleScroll = (id) => {
    if (id === "pricing" || id === "institute" || id === "industry") return; // These buttons removed
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setOpen(false);
  };

  useEffect(() => {
    const sections = ["students", "resources", "contact"];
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
        <button onClick={() => navigate("/")} aria-label="Go to homepage">Home</button>
        <button 
          onClick={() => handleScroll("students")} 
          className={active === "students" ? "active" : ""}
          aria-current={active === "students" ? "page" : undefined}
        >
          Students
        </button>
        <button 
          onClick={() => handleScroll("resources")} 
          className={active === "resources" ? "active" : ""}
          aria-current={active === "resources" ? "page" : undefined}
        >
          Resources
        </button>
        {/* Pricing button removed */}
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
