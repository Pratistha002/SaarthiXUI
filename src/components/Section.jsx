import React, { useRef, useEffect, useState } from "react";

export default function Section({ id, title, text, img, reverse = false, bullets = [] }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`section ${reverse ? "reverse" : ""} ${isVisible ? "fade-in" : "hidden"}`}
    >
      <div className="section-text">
        <h2>{title}</h2>
        <p>{text}</p>

        {bullets.length > 0 && (
          <ul className="section-bullets">
            {bullets.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        )}
      </div>

      {img && (
        <div className="section-image">
          <img src={img} alt={title} />
        </div>
      )}
    </section>
  );
}
