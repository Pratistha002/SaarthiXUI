import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProfileByUsername, generateShortLink } from "./api/profileAPI";
// ProfileHero removed in new layout
import ProjectCard from "./components/ProjectCard";
import ExperienceTimeline from "./components/ExperienceTimeline";
import SkillPills from "./components/SkillPills";
import CVDownloadButton from "./components/CVDownloadButton";
import PublicBadge from "./components/PublicBadge";

export default function PublicProfile() {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadProfile();
  }, [username]);

  async function loadProfile() {
    try {
      const data = await getProfileByUsername(username);
      setProfile(data);
      
      // Set SEO meta tags
      if (data.seo) {
        document.title = data.seo.metaTitle || `${data.name} - Hire Me`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute('content', data.seo.metaDescription || data.headline);
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleShare() {
    const shortLink = generateShortLink(username);
    navigator.clipboard.writeText(shortLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) return <div className="loading-state">Loading profile...</div>;
  if (error) return <div className="error-state">Error: {error}</div>;
  if (!profile) return <div className="error-state">Profile not found</div>;

  return (
    <div className="public-profile-page">
      <a href="#main-content" className="skip-to-content">Skip to main content</a>
      
      <div className="profile-header-actions">
        <PublicBadge visibility={profile.visibility} />
        <button className="share-btn" onClick={handleShare}>
          {copied ? '✓ Copied!' : '🔗 Share Profile'}
        </button>
      </div>

      {/* New compact hero */}
      <section className="profile-hero-pro">
        <div className="hero-left">
          <img src={profile.photo || "/assets/images/placeholder-avatar.svg"} alt={`${profile.name}'s avatar`} className="profile-photo" />
          <div className="hero-text">
            <h1>{profile.name}</h1>
            <p className="hero-headline">{profile.headline}</p>
            {profile.tagline ? <p className="hero-tagline">{profile.tagline}</p> : null}
            <div className="social-links-row">
              {profile.contact?.linkedin && (<a href={profile.contact.linkedin} target="_blank" rel="noreferrer">in</a>)}
              {profile.contact?.github && (<a href={profile.contact.github} target="_blank" rel="noreferrer">gh</a>)}
              {profile.contact?.portfolio && (<a href={profile.contact.portfolio} target="_blank" rel="noreferrer">www</a>)}
            </div>
            <div className="hero-ctas">
              {profile.contact?.email && (<a className="primary" href={`mailto:${profile.contact.email}`}>Contact Me</a>)}
              <CVDownloadButton resumeUrl={profile.resumeUrl} name={profile.name} />
              {profile.contact?.whatsapp && (<a className="ghost" href={`https://wa.me/${String(profile.contact.whatsapp).replace(/\D/g,'')}`} target="_blank" rel="noreferrer">WhatsApp</a>)}
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <div className="profile-layout" id="main-content">
        <div className="profile-main">
          {profile.about && (
            <section className="profile-section">
              <h2>About</h2>
              <div className="about-content">{profile.about}</div>
            </section>
          )}

          {profile.projects && profile.projects.length > 0 && (
            <section className="profile-section">
              <h2>Projects</h2>
              <div className="projects-grid">
                {profile.projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </section>
          )}

          {profile.experience && profile.experience.length > 0 && (
            <section className="profile-section">
              <h2>Experience</h2>
              <ExperienceTimeline experiences={profile.experience} />
            </section>
          )}

          {profile.skills && profile.skills.length > 0 && (
            <section className="profile-section">
              <h2>Skills</h2>
              <SkillPills skills={profile.skills} />
            </section>
          )}

          {profile.testimonials && profile.testimonials.length > 0 && (
            <section className="profile-section">
              <h2>Testimonials</h2>
              <div className="testimonials-list">
                {profile.testimonials.map((test) => (
                  <div key={test.id} className="testimonial-item">
                    <p className="testimonial-text">"{test.text}"</p>
                    <div className="testimonial-author">— {test.author}, {test.role}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="profile-aside">
          <div className="contact-card">
            <h3>Reach Out</h3>
            <div className="contact-actions">
              {profile.contact?.email && (<a href={`mailto:${profile.contact.email}`} className="contact-btn">📧 Email</a>)}
              {profile.contact?.whatsapp && (<a href={`https://wa.me/${String(profile.contact.whatsapp).replace(/\D/g,'')}`} target="_blank" rel="noreferrer" className="contact-btn">💬 WhatsApp</a>)}
              {profile.contact?.linkedin && (<a href={profile.contact.linkedin} target="_blank" rel="noreferrer" className="contact-btn">💼 LinkedIn</a>)}
              {profile.contact?.github && (<a href={profile.contact.github} target="_blank" rel="noreferrer" className="contact-btn">🐙 GitHub</a>)}
              {profile.contact?.portfolio && (<a href={profile.contact.portfolio} target="_blank" rel="noreferrer" className="contact-btn">🌐 Portfolio</a>)}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
