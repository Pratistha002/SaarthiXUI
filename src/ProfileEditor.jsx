import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createProfile, updateProfile, getProfileByUsername, defaultProfileTemplate } from "./api/profileAPI";

export default function ProfileEditor() {
  const { username } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(username);
  
  const [profile, setProfile] = useState(defaultProfileTemplate);
  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    if (isEditing) {
      loadProfile();
    }
  }, [username]);

  async function loadProfile() {
    try {
      const data = await getProfileByUsername(username);
      setProfile(data);
      setImagePreview(data.photo);
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  }

  function handleChange(field, value) {
    setProfile(prev => ({ ...prev, [field]: value }));
  }

  function handleNestedChange(parent, field, value) {
    setProfile(prev => ({
      ...prev,
      [parent]: { ...prev[parent], [field]: value }
    }));
  }

  function handleArrayChange(field, index, key, value) {
    setProfile(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      )
    }));
  }

  function addArrayItem(field, template) {
    setProfile(prev => ({
      ...prev,
      [field]: [...prev[field], { ...template, id: Date.now() }]
    }));
  }

  function removeArrayItem(field, index) {
    setProfile(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  }

  function moveArrayItem(field, index, direction) {
    const newArray = [...profile[field]];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= newArray.length) return;
    
    [newArray[index], newArray[newIndex]] = [newArray[newIndex], newArray[index]];
    setProfile(prev => ({ ...prev, [field]: newArray }));
  }

  function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        handleChange('photo', reader.result);
      };
      reader.readAsDataURL(file);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      if (isEditing) {
        await updateProfile(username, profile);
        alert('Profile updated successfully!');
      } else {
        if (!profile.username) {
          alert('Please enter a username');
          setSaving(false);
          return;
        }
        await createProfile(profile);
        alert('Profile created successfully!');
        navigate(`/hire-me/${profile.username}`);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="profile-editor-page">
      <div className="editor-header">
        <h1>{isEditing ? 'Edit Profile' : 'Create Your Hire Me Profile'}</h1>
        <div className="editor-actions">
          <label className="visibility-toggle">
            <input
              type="checkbox"
              checked={profile.visibility === 'public'}
              onChange={(e) => handleChange('visibility', e.target.checked ? 'public' : 'private')}
            />
            <span>Public Profile</span>
          </label>
          <button className="save-btn" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </div>

      <div className="editor-container">
        {/* Basic Info */}
        <section className="editor-section">
          <h2>Basic Information</h2>
          <div className="form-group">
            <label>Username *</label>
            <input
              type="text"
              value={profile.username}
              onChange={(e) => handleChange('username', e.target.value)}
              disabled={isEditing}
              placeholder="your-username"
            />
          </div>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Your Name"
            />
          </div>
          <div className="form-group">
            <label>Headline *</label>
            <input
              type="text"
              value={profile.headline}
              onChange={(e) => handleChange('headline', e.target.value)}
              placeholder="Frontend Engineer - React & TypeScript"
            />
          </div>
          <div className="form-group">
            <label>Tagline</label>
            <input
              type="text"
              value={profile.tagline}
              onChange={(e) => handleChange('tagline', e.target.value)}
              placeholder="One-liner about yourself"
            />
          </div>
          <div className="form-group">
            <label>Profile Photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />
            {imagePreview && (
              <img src={imagePreview} alt="Preview" className="image-preview" />
            )}
          </div>
        </section>

        {/* About */}
        <section className="editor-section">
          <h2>About</h2>
          <div className="form-group">
            <textarea
              value={profile.about}
              onChange={(e) => handleChange('about', e.target.value)}
              placeholder="Tell us about yourself..."
              rows="6"
            />
          </div>
        </section>

        {/* Projects */}
        <section className="editor-section">
          <h2>Projects</h2>
          {profile.projects.map((project, index) => (
            <div key={project.id} className="editor-block">
              <div className="block-header">
                <span>Project {index + 1}</span>
                <div className="block-actions">
                  <button onClick={() => moveArrayItem('projects', index, 'up')} disabled={index === 0}>↑</button>
                  <button onClick={() => moveArrayItem('projects', index, 'down')} disabled={index === profile.projects.length - 1}>↓</button>
                  <button onClick={() => removeArrayItem('projects', index)}>✕</button>
                </div>
              </div>
              <input
                type="text"
                placeholder="Project Title"
                value={project.title}
                onChange={(e) => handleArrayChange('projects', index, 'title', e.target.value)}
              />
              <textarea
                placeholder="Description"
                value={project.description}
                onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)}
                rows="3"
              />
              <input
                type="text"
                placeholder="Project Link (URL)"
                value={project.link}
                onChange={(e) => handleArrayChange('projects', index, 'link', e.target.value)}
              />
              <input
                type="text"
                placeholder="Image URL"
                value={project.image}
                onChange={(e) => handleArrayChange('projects', index, 'image', e.target.value)}
              />
              <input
                type="text"
                placeholder="Technologies (comma-separated)"
                value={project.technologies?.join(', ') || ''}
                onChange={(e) => handleArrayChange('projects', index, 'technologies', e.target.value.split(',').map(t => t.trim()))}
              />
            </div>
          ))}
          <button 
            className="add-block-btn"
            onClick={() => addArrayItem('projects', { title: '', description: '', link: '', image: '', technologies: [] })}
          >
            + Add Project
          </button>
        </section>

        {/* Experience */}
        <section className="editor-section">
          <h2>Experience</h2>
          {profile.experience.map((exp, index) => (
            <div key={exp.id} className="editor-block">
              <div className="block-header">
                <span>Experience {index + 1}</span>
                <div className="block-actions">
                  <button onClick={() => moveArrayItem('experience', index, 'up')} disabled={index === 0}>↑</button>
                  <button onClick={() => moveArrayItem('experience', index, 'down')} disabled={index === profile.experience.length - 1}>↓</button>
                  <button onClick={() => removeArrayItem('experience', index)}>✕</button>
                </div>
              </div>
              <input
                type="text"
                placeholder="Job Title"
                value={exp.title}
                onChange={(e) => handleArrayChange('experience', index, 'title', e.target.value)}
              />
              <input
                type="text"
                placeholder="Company"
                value={exp.company}
                onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)}
              />
              <input
                type="text"
                placeholder="Duration (e.g., 2023 - Present)"
                value={exp.duration}
                onChange={(e) => handleArrayChange('experience', index, 'duration', e.target.value)}
              />
              <textarea
                placeholder="Description"
                value={exp.description}
                onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)}
                rows="3"
              />
            </div>
          ))}
          <button 
            className="add-block-btn"
            onClick={() => addArrayItem('experience', { title: '', company: '', duration: '', description: '' })}
          >
            + Add Experience
          </button>
        </section>

        {/* Skills */}
        <section className="editor-section">
          <h2>Skills</h2>
          {profile.skills.map((skill, index) => (
            <div key={index} className="editor-block-inline">
              <input
                type="text"
                placeholder="Skill Name"
                value={skill.name}
                onChange={(e) => handleArrayChange('skills', index, 'name', e.target.value)}
              />
              <input
                type="number"
                placeholder="Proficiency %"
                min="0"
                max="100"
                value={skill.proficiency}
                onChange={(e) => handleArrayChange('skills', index, 'proficiency', parseInt(e.target.value))}
              />
              <button onClick={() => removeArrayItem('skills', index)}>✕</button>
            </div>
          ))}
          <button 
            className="add-block-btn"
            onClick={() => addArrayItem('skills', { name: '', proficiency: 50 })}
          >
            + Add Skill
          </button>
        </section>

        {/* Contact */}
        <section className="editor-section">
          <h2>Contact Information</h2>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={profile.contact.email}
              onChange={(e) => handleNestedChange('contact', 'email', e.target.value)}
              placeholder="your@email.com"
            />
          </div>
          <div className="form-group">
            <label>LinkedIn</label>
            <input
              type="url"
              value={profile.contact.linkedin}
              onChange={(e) => handleNestedChange('contact', 'linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/yourprofile"
            />
          </div>
          <div className="form-group">
            <label>GitHub</label>
            <input
              type="url"
              value={profile.contact.github}
              onChange={(e) => handleNestedChange('contact', 'github', e.target.value)}
              placeholder="https://github.com/yourusername"
            />
          </div>
          <div className="form-group">
            <label>Portfolio</label>
            <input
              type="url"
              value={profile.contact.portfolio || ''}
              onChange={(e) => handleNestedChange('contact', 'portfolio', e.target.value)}
              placeholder="https://your-portfolio.com"
            />
          </div>
          <div className="form-group">
            <label>WhatsApp Number</label>
            <input
              type="tel"
              value={profile.contact.whatsapp || ''}
              onChange={(e) => handleNestedChange('contact', 'whatsapp', e.target.value)}
              placeholder="e.g., +919876543210"
            />
          </div>
          <div className="form-group">
            <label>Resume URL (PDF)</label>
            <input
              type="url"
              value={profile.resumeUrl || ''}
              onChange={(e) => handleChange('resumeUrl', e.target.value)}
              placeholder="https://.../resume.pdf"
            />
          </div>
        </section>

        {/* SEO */}
        <section className="editor-section">
          <h2>SEO & Sharing</h2>
          <div className="form-group">
            <label>Meta Title</label>
            <input
              type="text"
              value={profile.seo.metaTitle}
              onChange={(e) => handleNestedChange('seo', 'metaTitle', e.target.value)}
              placeholder="Your Name - Your Title"
            />
          </div>
          <div className="form-group">
            <label>Meta Description</label>
            <textarea
              value={profile.seo.metaDescription}
              onChange={(e) => handleNestedChange('seo', 'metaDescription', e.target.value)}
              placeholder="Brief description for search engines..."
              rows="3"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
