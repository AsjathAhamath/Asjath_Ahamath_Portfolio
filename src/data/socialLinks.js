// Centralized social media configuration
// Update your social media links here and they will reflect across the entire portfolio

import { Instagram } from "lucide-react";

export const socialMediaLinks = {
  linkedin: {
    url: "https://www.linkedin.com/in/asjath-ahamath-1b70332b2/",
    label: "LinkedIn",
    icon: "bi-linkedin",
    color: "#0A66C2",
  },
  github: {
    url: "https://github.com/AsjathAhamath",
    label: "GitHub",
    icon: "bi-github",
    color: "#333",
  },
  email: {
    url: "asjath904@gmail.com",
    label: "Email",
    icon: "bi-envelope",
    color: "#00ff9d",
  },
  Instagram: {
    url: "mailto:asjath@example.com",
    label: "Email",
    text: "asjath@example.com",
    icon: "bi-envelope",
    color: "#00ff9d",
  },
};

// Personal contact information
export const contactInfo = {
  name: "Asjath Ahamath",
  email: "asjath904@gmail.com",
  phone: "+94755071696",
  phoneLink: "tel:+94755071696",
  location: "Sri Lanka",
  tagline:
    "Passionate software engineer crafting elegant solutions to complex problems. Building the future, one line of code at a time.",
};

// Quick links for navigation
export const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
];

// Export as array for easier mapping
export const socialLinksArray = Object.values(socialMediaLinks);
