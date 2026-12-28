// All the text that is likely to change lives here.
// While codeUrl is null, the page says "Code link coming soon". While demoUrl is null, there is no demo button.

export const contacts = [
  { label: "bhardwajaditya661@gmail.com", url: "mailto:bhardwajaditya661@gmail.com" },
  { label: "GitHub", url: "https://github.com/bhardwaj321123" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/aditya-bhardwaj-715557375" },
];

export const projects = [
  {
    title: "Personal Finance Dashboard",
    planet: "finance",
    summary: "Shows one person, or a whole family, where each month's money went.",
    features: [
      "Imports bank statements from PDF, Excel, CSV or a screenshot",
      "Warns about unusual payments, and has sliders to try spending less",
      "Families share bills and savings, and teens can ask for money",
      "JWT login, with a different home page for parents, teens and admins",
    ],
    stack: ["React", "Bootstrap", "Node.js", "Express", "MySQL"],
    image: "images/finance-dashboard.webp",
    codeUrl: "https://github.com/bhardwaj321123/personal-finance-dashboard",
    demoUrl: null,
  },
  {
    title: "School Management Web App",
    planet: "school",
    summary: "One system for many schools, each with its own look, people and data.",
    features: [
      "Students, parents, teachers, principals and admins see only what their role allows",
      "Timed quizzes, homework, attendance, marks and report cards",
      "Reads attendance and marks from a CSV, Excel, PDF or photo",
      "3D school buildings, built in code",
    ],
    stack: ["React", "Bootstrap", "Three.js", "Node.js", "Express", "MySQL"],
    image: "images/school-management.webp",
    codeUrl: "https://github.com/bhardwaj321123/school-management",
    demoUrl: null,
  },
  {
    title: "This website",
    planet: "website",
    summary: "The solar machine behind this text. Every part is built in code, with no 3D files to download.",
    features: [
      "The motion blur mixes each frame with the ones before it, and gets stronger with speed",
      "The page draws fewer pixels on slower devices, to stay smooth",
      "Scrolling moves one camera through one scene, from day to night",
    ],
    stack: ["React", "Material UI", "Three.js"],
    codeUrl: "https://github.com/bhardwaj321123/portfolio-website",
  },
];

export const experience = [
  {
    when: "September to November 2025",
    title: "Software Developer Intern",
    where: "Infokriti Technologies",
    text: "Built reusable UI components and REST API endpoints with React and Node.js, optimised MySQL queries, and wrote automated tests over three sprints.",
  },
  {
    when: "2022 to 2026",
    title: "B.Tech, Computer Science",
    where: "NIMS University, Jaipur",
    text: "CGPA 8.5, with a focus on software engineering and full-stack architecture.",
  },
  {
    when: "At university",
    title: "Leading people",
    where: "Engineering Day and Esports Club",
    text: "Managed more than 20 volunteers for Engineering Day, and helped found an esports club that has over 50 members.",
  },
];

// The same list feeds the Skills section and the beads around the 3D dial.
export const skills = [
  { area: "Languages", items: ["Java", "Python", "JavaScript", "SQL"] },
  { area: "Front end", items: ["React", "Bootstrap", "Figma"] },
  { area: "Back end", items: ["Node.js", "Express", "REST APIs"] },
  { area: "Databases", items: ["MySQL", "MongoDB"] },
  { area: "Tools", items: ["Git", "GitHub", "VS Code"] },
];

export const allSkills = skills.flatMap((group) => group.items);
