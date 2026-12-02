// Translations keyed by the original project title. Original projects.js and IDs stay unchanged.
const translations = {
  'Portfolio cá nhân': ['Personal Portfolio', 'A website introducing my background, skills, and personal projects.'],
  'Machine Sequence & Cycle Time Tool': ['Machine Sequence & Cycle Time Tool', 'A tool for managing machine sequences and cycle times.'],
  'KEYENCE KV-8000 Machine Monitoring System': ['KEYENCE KV-8000 Machine Monitoring System', 'A system for monitoring machine status and production data.'],
  'Internal Warehouse Management System': ['Internal Warehouse Management System', 'An internal warehouse management system.'],
  'Pet Management System': ['Pet Management System', 'An application for managing pet information.'],
  'Điều khiển chân robot 3-DOF bằng Reinforcement Learning': ['3-DOF Robot Leg Control with Reinforcement Learning', 'Robot leg motion control using reinforcement learning.'],
  'Robot bốn chân 12-DOF': ['12-DOF Quadruped Robot', 'Simulation and development of a quadruped robot with 12 degrees of freedom.'],
  'Mô phỏng Reinforcement Learning bằng Python': ['Reinforcement Learning Simulation in Python', 'Experimenting with reinforcement learning algorithms in Python.'],
};
export function getEnglishProject(project) {
  const translated = translations[project.title];
  return { title: project.titleEn || translated?.[0] || project.title, description: project.descriptionEn || translated?.[1] || project.description };
}
