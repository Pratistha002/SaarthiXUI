

import React, { useState } from "react";
import NavbarNoPricing from "./components/NavbarNoPricing";
import Footer from "./components/Footer";
import "./index.css";

const TABS = ["Students", "Institutes", "Industry"];

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState("Students");

  return (
    <div>
      <NavbarNoPricing />
      <main className="container">
        <section id="pricing" className="pricing-section">
          <div className="pricing-tabs">
            {TABS.map((tab) => (
              <button
                key={tab}
                className={`pricing-tab${activeTab === tab ? " active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="container">
            {activeTab === "Students" && (
              <>
                <h2 style={{ color: '#7c3aed', textAlign: 'left', marginBottom: '2rem' }}>Students</h2>
                <div className="pricing-grid">
                  {/* ...existing student cards... */}
                  <div className="pricing-card">
                    <h3 className="plan-title free">FREE</h3>
                    <div className="price">
                      <span className="currency">₹</span>0
                      <span className="price-period">forever</span>
                    </div>
                    <button className="pricing-btn green">Get Started</button>
                    <p className="plan-desc">Kick the tires and explore the basics.</p>
                    <ul>
                      <li>Basic Job Requirement by Industry Metric</li>
                      <li>Basic Profiling</li>
                      <li>Resume Building with Watermark</li>
                      <li>Interview Question Topic Wise</li>
                      <li>Career Counselling through AI</li>
                    </ul>
                  </div>
                  <div className="pricing-card">
                    <h3 className="plan-title basic">BASIC</h3>
                    <div className="price">
                      <span className="currency">₹</span>1,499
                      <span className="price-period">for 6 months</span>
                    </div>
                    <button className="pricing-btn green">Get Started</button>
                    <p className="plan-desc">Activate AI-powered tools and assessments.</p>
                    <ul>
                      <li><b>Everything in FREE, plus:</b></li>
                      <li>AI-Based Profiling & Interest Evaluation</li>
                      <li>AI-Based Resume Building (No Watermark) & AI Resume Review</li>
                      <li>AI-Based Interview Preparation & Test + Video Demo</li>
                      <li>Psychometric Test</li>
                    </ul>
                  </div>
                  <div className="pricing-card">
                    <h3 className="plan-title premium">PREMIUM</h3>
                    <div className="price">
                      <span className="currency">₹</span>5,999
                      <span className="price-period">for 6 months</span>
                    </div>
                    <button className="pricing-btn green">Get Started</button>
                    <p className="plan-desc">Unlock mentor-led guidance and pro features.</p>
                    <ul>
                      <li><b>Everything in BASIC, plus:</b></li>
                      <li>Resume Review by Industry Expert</li>
                      <li>Interview by Video Conferencing + Communication & Soft Skills</li>
                      <li>Career Counselling through Mentor</li>
                      <li>Psychometric Test</li>
                    </ul>
                  </div>
                </div>
                <div className="additional-services-box">
                  <h4>Additional Services</h4>
                  <ul>
                    <li>Apply to Job/Internship/Hackathon</li>
                    <li>Advanced Role-Ready Training</li>
                  </ul>
                  <button className="contact-btn">Contact Us</button>
                </div>
              </>
            )}
            {activeTab === "Institutes" && (
              <>
                <h2 style={{ color: '#7c3aed', textAlign: 'left', marginBottom: '2rem' }}>Institutes</h2>
                {/* Institutes pricing table and cards go here */}
                <div className="institutes-table">
                  <div className="institutes-row header">
                    <div>Institute Services Package Charge</div>
                    <div>₹5,000/-</div>
                    <div>₹10,000/-</div>
                    <div>₹1,00,000/-</div>
                    <div>₹2,00,000/-</div>
                  </div>
                  <div className="institutes-row">
                    <div className="highlight">Internship and Placement Access</div>
                    <div>Access to 10 Industries with actual HR Contacts</div>
                    <div>Access to 25 Industries with actual HR Contacts</div>
                    <div>Access to 250 Industries with actual HR Contacts + 5% off on independent services</div>
                    <div>Access to unlimited Industries with actual HR Contacts + 10% off on independent services</div>
                  </div>
                </div>
                <h4 style={{marginTop:'2.5rem'}}>Additional Services</h4>
                <div className="institutes-services-grid">
                  <div className="service-card"><b>Trainings</b><div>1 Day Training</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Trainings</b><div>10-15 Day Training</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Workshop(Technical/Soft Skills)</b><div>1 Day Workshop</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Workshop(Technical/Soft Skills)</b><div>2-7 Days Workshop</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Expert Session</b><div>Virtual Sessions</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Expert Session</b><div>Offline Session</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Collaboration with Industries</b><div>Conduct events in collaboration</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Student Training (Role Ready)</b><div>Role Ready Trainings</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Student Training (On-Demand)</b><div>On-Demand Trainings</div><button className="buy-btn">buy now</button></div>
                </div>
              </>
            )}
            {activeTab === "Industry" && (
              <>
                <h2 style={{ color: '#7c3aed', textAlign: 'left', marginBottom: '2rem' }}>Industry</h2>
                {/* Industry pricing table and cards go here */}
                <div className="industry-table">
                  <div className="industry-row header">
                    <div>Industry Services - Package Charges</div>
                    <div>₹5,000/-</div>
                    <div>₹10,000/-</div>
                    <div>₹50,000/-</div>
                    <div>₹2,00,000/-</div>
                  </div>
                  <div className="industry-row">
                    <div className="highlight">Job/Internship Posting</div>
                    <div>Job Posting (5)</div>
                    <div>Job Posting (10)</div>
                    <div>Job Posting (Unlimited)</div>
                    <div>Job Posting (Unlimited)</div>
                  </div>
                  <div className="industry-row">
                    <div className="highlight">Database Access / Talent Pool</div>
                    <div>150 Resume Database</div>
                    <div>250 Resume Database</div>
                    <div>Unlimited Resume Database + 5% Off on independent services</div>
                    <div>Unlimited Resume Database + Hackathon posting (Unlimited) + 10% Off on independent services</div>
                  </div>
                </div>
                <h4 style={{marginTop:'2.5rem'}}>Additional Services</h4>
                <div className="industry-services-grid">
                  <div className="service-card"><b>Expert Session</b><div>Direct access to trainers and mentors for 1:1 sessions or group mentoring</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Technical Interview / Assessment</b><div>Valid for 30 Candidates</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Post Hackathon</b><div>Post a hackathon (problem statement, rules, rewards)</div><button className="buy-btn">buy now</button></div>
                  <div className="service-card"><b>Access to universities or Institutes</b><div>Universities Data</div><button className="buy-btn">buy now</button></div>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
