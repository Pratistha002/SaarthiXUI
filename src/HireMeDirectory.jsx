import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllProfiles } from "./api/profileAPI";

export default function HireMeDirectory() {
  const [profiles, setProfiles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadProfiles();
  }, []);

  async function loadProfiles() {
    try {
      const data = await getAllProfiles();
      setProfiles(data);
    } catch (error) {
      console.error('Failed to load profiles:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredProfiles = profiles.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.headline.toLowerCase().includes(search.toLowerCase()) ||
    (p.skills && p.skills.some(s => s.name.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <div className="hire-me-directory">
      <div className="directory-header">
        <h1>Hire Me - Talent Directory</h1>
        <p>Discover talented professionals ready to join your team</p>
        <button 
          className="create-profile-btn"
          onClick={() => navigate('/hire-me/create')}
        >
          + Create Your Profile
        </button>
      </div>

      <div className="directory-search">
        <input
          type="text"
          placeholder="Search by name, role, or skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {loading ? (
        <div className="loading-state">Loading profiles...</div>
      ) : filteredProfiles.length === 0 ? (
        <div className="empty-state">
          <p>No profiles found. {search && "Try a different search term."}</p>
        </div>
      ) : (
        <div className="profiles-grid">
          {filteredProfiles.map((profile) => (
            <div 
              key={profile.username}
              className="profile-preview-card"
              onClick={() => navigate(`/hire-me/${profile.username}`)}
            >
              <img 
                src={profile.photo || "/assets/images/placeholder-avatar.svg"}
                alt={profile.name}
                className="profile-preview-photo passport-photo"
              />
              <h3 className="profile-preview-name">{profile.name}</h3>
              <p className="profile-preview-headline">{profile.headline}</p>
              <div className="profile-preview-skills">
                {profile.skills.slice(0, 3).map((skill, i) => (
                  <span key={i} className="mini-skill-pill">{skill.name}</span>
                ))}
                {profile.skills.length > 3 && (
                  <span className="mini-skill-pill">+{profile.skills.length - 3}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
