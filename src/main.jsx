import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import PricingPage from "./PricingPage";
import JobPage from "./JobPage";
import ApplyPage from "./ApplyPage";
import PostJobPage from "./PostJobPage";
import ResumeTemplatesPage from "./ResumeTemplatesPage";
import ResumePersonalDetails from "./ResumePersonalDetails";
import ResumeEducationDetails from "./ResumeEducationDetails";
import ResumeExperienceDetails from "./ResumeExperienceDetails";
import ResumePreview from "./ResumePreview";
import HireMeDirectory from "./HireMeDirectory";
import PublicProfile from "./PublicProfile";
import ProfileEditor from "./ProfileEditor";
import "./index.css";
import CoursesMarketplace from "./CoursesMarketplace";
import StudentDashboard from "./StudentDashboard";
import CourseDetail from "./routes/CourseDetail";
import CourseLearn from "./routes/CourseLearn";
import MyCourses from "./routes/MyCourses";
import InterviewPrep from "./InterviewPrep";

console.log('[main.jsx] mounting React app');
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/job" element={<JobPage />} />
        <Route path="/apply" element={<ApplyPage />} />
        <Route path="/post-job" element={<PostJobPage />} />
        <Route path="/resume/templates" element={<ResumeTemplatesPage />} />
        <Route path="/resume/personal/:templateId" element={<ResumePersonalDetails />} />
        <Route path="/resume/education/:templateId" element={<ResumeEducationDetails />} />
        <Route path="/resume/experience/:templateId" element={<ResumeExperienceDetails />} />
        <Route path="/resume/preview/:templateId" element={<ResumePreview />} />
        <Route path="/hire-me" element={<HireMeDirectory />} />
        <Route path="/hire-me/create" element={<ProfileEditor />} />
        <Route path="/hire-me/:username" element={<PublicProfile />} />
        <Route path="/hire-me/:username/edit" element={<ProfileEditor />} />
        <Route path="/courses" element={<CoursesMarketplace />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/courses/:id/learn" element={<CourseLearn />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/interview" element={<InterviewPrep />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
