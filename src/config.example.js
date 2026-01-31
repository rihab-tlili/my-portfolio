// src/config.example.js
const config = {
  // Personal Information
  name: 'Your Name Here',
  title: 'Your Title',
  fullTitle: 'Your Full Title',
  
  // Social Media Links
  linkedinUrl: 'https://linkedin.com/in/yourprofile',
  githubUrl: 'https://github.com/yourusername',
  
  // Contact Information
  email: 'youremail@example.com',
  phone: '', // Optional
  location: 'Your City, Country',
  timezone: 'Your Timezone',
  
  // Branding
  logoInitials: 'AB',
  tagline: 'Your tagline here',
  
  // Project Information
  builtWith: 'React & Framer Motion',
  copyrightYear: new Date().getFullYear(),
  
  // Availability
  availability: {
    status: 'Your Availability',
    tags: ['Full-time', 'Remote', 'Contract']
  },
  
  // Additional Links
  resumeUrl: '', // Optional
  portfolioUrl: '' // Optional
};

export default config;