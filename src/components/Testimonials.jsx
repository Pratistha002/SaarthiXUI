import React, { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Pratistha Singh",
    title: "Software Developer",
    image: "/assets/images/Pratistha.jpg",
    text: "I've experienced how this platform empowers learners to master both breadth and depth of development. With mentorship, AI-driven insights, and real-world projects, it transforms students into versatile professionals ready for the industry."
  },
  {
    id: 2,
    name: "Priyanshu Pandey",
    title: "Frontend Developer",
    image: "/assets/images/Priyanshu.jpg",
    text: "This platform bridges learning with real-world application. The blend of mentoring, AI-powered upskilling, and hands-on projects helped me sharpen my technical skills and advance my career significantly."
  },
  {
    id: 3,
    name: "Raja C",
    title: "Program Lead",
    image: "/assets/images/Raja C.jpg",
    text: "I've witnessed how this platform transforms potential into performance. With the right mix of mentorship, structured training, and AI-driven insights, students become career-ready professionals."
  },
  {
    id: 4,
    name: "Hariom",
    title: "Android Developer",
    image: "/assets/images/Hari om.jpg",
    text: "The comprehensive approach to skill development and career guidance makes this platform exceptional. It provides the perfect balance of technical training and professional mentorship."
  },
  {
    id: 5,
    name: "Khushi Gupta",
    title: "Project Manager",
    image: "/assets/images/khushi.jpg",
    text: "I've seen how structured planning, expert guidance, and AI-powered tools accelerate outcomes. This platform creates a seamless bridge between learning and professional success."
  },
  {
    id: 6,
    name: "Meenakshi Tripathi",
    title: "Backend Developer",
    image: "/assets/images/Meenakshi .jpg",
    text: "The personalized learning paths and expert mentorship helped me transition into a data-driven career. The platform's AI tools and structured approach made all the difference."
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay || testimonials.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <h2>What Our Community Says</h2>
          <p>Hear from students, professionals, and industry leaders who've transformed their careers with SaarthiX</p>
        </div>

        <div 
          className="testimonials-slider"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          <button className="slider-nav prev" onClick={goToPrevious} aria-label="Previous testimonial">
            <span>‹</span>
          </button>

          <div className="testimonials-track">
            <div 
              className="testimonials-container"
              style={{ 
                transform: `translateX(-${currentIndex * (100 / 6)}%)`
              }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="testimonial-card">
                  <div className="testimonial-content">
                    <div className="quote-mark">"</div>
                    <p className="testimonial-text">{testimonial.text}</p>
                    
                    <div className="testimonial-author">
                      <div className="author-image">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name}
                          onError={(e) => {
                            e.target.src = '/assets/images/placeholder-avatar.svg';
                          }}
                        />
                      </div>
                      <div className="author-info">
                        <h4 className="author-name">{testimonial.name}</h4>
                        <p className="author-title">{testimonial.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="slider-nav next" onClick={goToNext} aria-label="Next testimonial">
            <span>›</span>
          </button>
        </div>

        <div className="testimonials-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}