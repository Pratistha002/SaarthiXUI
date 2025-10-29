import React, { useEffect, useRef, useState } from "react";
import { LOGO_SX } from "../assets/images";

function Counter({ target, label, startOnVisible = true }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (!startOnVisible) {
      animate();
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            animate();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
    // eslint-disable-next-line
  }, [target]);

  function animate() {
    const duration = 1200;
    const start = performance.now();
    const initial = 0;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const current = Math.floor(initial + (target - initial) * easeOutCubic(t));
      setValue(current);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function easeOutCubic(x) {
    return 1 - Math.pow(1 - x, 3);
  }

  return (
    <div className="stat" ref={ref}>
      <div className="stat-number">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Hero() {
  const [showModal, setShowModal] = useState(false);

  const handleWatchDemo = () => {
    window.open("https://www.nattlabs.com/", "_blank");
  };

  const handleImageClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Image clicked, opening modal");
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-left">
          <h1>
            Career Journey — <br /> One Platform, Three Pillars
          </h1>

          <p className="lead">
            Empowering <strong>Students</strong> with career-focused jobs,
            enabling <strong>Institutes</strong> with placements & internships,
            and supporting <strong>Industry</strong> with skilled talent.
          </p>

          <div className="hero-ctas">
            <button
              className="primary"
              onClick={() => document.getElementById("students")?.scrollIntoView({ behavior: "smooth" })}
            >
              Start Your Journey
            </button>

            <button className="ghost" onClick={handleWatchDemo}>
              ▶ Watch Demo
            </button>
          </div>

          <div className="hero-stats">
            <Counter target={1300} label="Students Placed" />
            <Counter target={120} label="Partner Companies" />
            <Counter target={96} label="Success Rate %" />
          </div>
        </div>

        <div className="hero-right">
          <img 
            src={LOGO_SX} 
            alt="SaarthiX logo/illustration" 
            className="hero-image" 
            onClick={handleImageClick}
            style={{ cursor: 'pointer' }}
            title="Click to view larger"
          />
        </div>
      </section>

      {showModal && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            padding: '20px',
          }}
          onClick={handleCloseModal}
        >
          <div style={{ position: 'relative', maxWidth: '90%', maxHeight: '90%' }}>
            <button
              onClick={handleCloseModal}
              style={{
                position: 'absolute',
                top: '-40px',
                right: '0',
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '32px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              ×
            </button>
            <img 
              src={LOGO_SX} 
              alt="Student Workflow - Enlarged View" 
              style={{
                maxWidth: '100%',
                maxHeight: '90vh',
                objectFit: 'contain',
                borderRadius: '8px',
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  );
}
