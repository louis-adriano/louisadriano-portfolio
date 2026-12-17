// src/data/sections.ts
// Turn a whole section on or off here. Numbering (01, 02, ...) adjusts by itself.
export const sections = {
  about: { visible: true, title: 'About me' },
  experience: { visible: true, title: 'Experience' },
  education: { visible: true, title: 'Education' },
  projects: { visible: false, title: 'Projects' },
  skills: { visible: true, title: 'Skills' },
} as const;
