import React from "react";

export default function ProfileHero({ photo, name, headline, tagline }) {
  return (
    <div className="profile-hero">
      <div className="profile-hero-content">
        <div className="profile-photo-wrapper">
          <img 
            src={photo || "/assets/images/placeholder-avatar.svg"} 
            alt={`${name}'s profile`}
            className="profile-photo"
          />
        </div>
        <div className="profile-hero-text">
          <h1 className="profile-name">{name}</h1>
          <h2 className="profile-headline">{headline}</h2>
          {tagline && <p className="profile-tagline">{tagline}</p>}
        </div>
      </div>
    </div>
  );
}
