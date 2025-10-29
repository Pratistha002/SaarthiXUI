// Mock API for Hire Me Profile feature
// In production, replace with real backend calls

const STORAGE_KEY = 'hireMeProfiles';

// Sample profiles
const sampleProfiles = [
  {
    username: "pratistha02",
    name: "Pratistha Singh",
    headline: "Frontend Engineer - React & TypeScript",
    tagline: "Building accessible, delightful user experiences",
    photo: "/assets/images/Pratistha.jpg",
    about: "Passionate about building clean, accessible UI with modern web technologies. Experienced in React, TypeScript, and creating responsive designs that users love.",
    projects: [
      {
        id: 1,
        title: "SaarthiX Platform",
        description: "Career guidance platform connecting students, institutes, and industry",
        link: "https://saarthix.com",
        image: "/assets/images/logo-sx.jpg",
        technologies: ["React", "Node.js", "MongoDB"]
      },
      {
        id: 2,
        title: "Portfolio Website",
        description: "Personal portfolio showcasing projects and skills",
        link: "https://pratistha.dev",
        image: "/assets/images/workflow.jpg",
        technologies: ["React", "Tailwind CSS"]
      }
    ],
    experience: [
      {
        id: 1,
        title: "Frontend Developer",
        company: "NATT Labs",
        duration: "2023 - Present",
        description: "Building scalable web applications with React and TypeScript"
      },
      {
        id: 2,
        title: "Software Engineer Intern",
        company: "Tech Startup",
        duration: "2022 - 2023",
        description: "Developed responsive UI components and improved performance"
      }
    ],
    skills: [
      { name: "React", proficiency: 90 },
      { name: "TypeScript", proficiency: 85 },
      { name: "Tailwind CSS", proficiency: 80 },
      { name: "Node.js", proficiency: 75 },
      { name: "MongoDB", proficiency: 70 }
    ],
    testimonials: [
      {
        id: 1,
        text: "Pratistha is an excellent developer with great attention to detail.",
        author: "Raja C",
        role: "Program Lead"
      }
    ],
    contact: {
      email: "pratistha@example.com",
      linkedin: "https://linkedin.com/in/pratistha",
      github: "https://github.com/Pratistha002"
    },
    resumeUrl: "/resumes/pratistha-singh.pdf",
    visibility: "public",
    createdAt: "2024-01-15",
    updatedAt: "2025-01-10",
    seo: {
      metaTitle: "Pratistha Singh - Frontend Engineer",
      metaDescription: "Frontend Engineer specializing in React and TypeScript. Available for hire.",
      ogImage: "/assets/images/Pratistha.jpg"
    }
  }
];

// Initialize localStorage with sample data
function initProfiles() {
  if (typeof window === 'undefined') return;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleProfiles));
  } else {
    // migrate existing profiles to ensure new fields exist
    try {
      const arr = JSON.parse(stored || '[]');
      let mutated = false;
      const migrated = arr.map(p => {
        const next = { ...p };
        next.contact = {
          email: p.contact?.email || '',
          linkedin: p.contact?.linkedin || '',
          github: p.contact?.github || '',
          portfolio: p.contact?.portfolio || '',
          whatsapp: p.contact?.whatsapp || ''
        };
        if (typeof next.resumeUrl !== 'string') next.resumeUrl = '';
        mutated = mutated || next !== p;
        return next;
      });
      if (mutated) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      }
    } catch {
      // if parse fails, reset to samples
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleProfiles));
    }
  }
}

// Get all public profiles
export async function getAllProfiles() {
  initProfiles();
  const profiles = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  return profiles.filter(p => p.visibility === 'public');
}

// Get profile by username
export async function getProfileByUsername(username) {
  initProfiles();
  const profiles = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const profile = profiles.find(p => p.username.toLowerCase() === username.toLowerCase());
  if (!profile) throw new Error('Profile not found');
  if (profile.visibility !== 'public') throw new Error('Profile is private');
  return profile;
}

// Create new profile
export async function createProfile(profileData) {
  initProfiles();
  const profiles = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  
  // Check if username exists
  if (profiles.find(p => p.username.toLowerCase() === profileData.username.toLowerCase())) {
    throw new Error('Username already taken');
  }
  
  const newProfile = {
    ...profileData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    visibility: profileData.visibility || 'private'
  };
  
  profiles.push(newProfile);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  return newProfile;
}

// Update profile
export async function updateProfile(username, updates) {
  initProfiles();
  const profiles = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  const index = profiles.findIndex(p => p.username.toLowerCase() === username.toLowerCase());
  
  if (index === -1) throw new Error('Profile not found');
  
  profiles[index] = {
    ...profiles[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  return profiles[index];
}

// Generate short link (mock)
export function generateShortLink(username) {
  return `https://hire.me/${username}`;
}

// Default profile template
export const defaultProfileTemplate = {
  username: "",
  name: "",
  headline: "",
  tagline: "",
  photo: "",
  about: "",
  projects: [],
  experience: [],
  skills: [],
  testimonials: [],
  contact: {
    email: "",
    linkedin: "",
    github: "",
    portfolio: "",
    whatsapp: ""
  },
  resumeUrl: "",
  visibility: "private",
  seo: {
    metaTitle: "",
    metaDescription: "",
    ogImage: ""
  }
};
