
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ResumeTemplatesPage from "./ResumeTemplatesPage";
import ResumePersonalDetails from "./ResumePersonalDetails";
import ResumeEducationDetails from "./ResumeEducationDetails";
import ResumeExperienceDetails from "./ResumeExperienceDetails";
import ResumePreview from "./ResumePreview";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import { WORKFLOW, INSTITUTE, INDUSTRY } from "./assets/images";

function App() {
  return (
    <>
      {/* Debug banner to verify App is rendering */}
      <div style={{ background: '#fff2f2', color: '#9b1c1c', padding: '8px', textAlign: 'center', fontWeight: 700 }}>
        DEBUG: App rendered
      </div>
      <Navbar />
      <div style={{marginTop: '48px'}}>
        <Hero />
      </div>
      <Routes>
        <Route path="/" element={
          <>
            <main className="container">
              <Section
                id="students"
                title="Students"
                text="We guide students on a career-aligned learning and development journey through role-ready training, Gen AI workshops, and expert mentorship."
                img={WORKFLOW}
              />
              <Section
                id="institute"
                title="Institute"
                text="We help institutes build placement pipelines with mentorship, internships, and industry partnerships."
                img={INSTITUTE}
                reverse
              />
              <Section
                id="industry"
                title="Industry"
                text="We help industries access skilled candidates through job postings, AI assessments and expert sessions."
                img={INDUSTRY}
              />
            </main>
            <Testimonials />
            <Footer />
          </>
        } />
        <Route path="/resume/templates" element={<ResumeTemplatesPage />} />
        <Route path="/resume/personal/:templateId" element={<ResumePersonalDetails />} />
        <Route path="/resume/education/:templateId" element={<ResumeEducationDetails />} />
        <Route path="/resume/experience/:templateId" element={<ResumeExperienceDetails />} />
        <Route path="/resume/preview/:templateId" element={<ResumePreview />} />
      </Routes>
    </>
  );
}

export default App;