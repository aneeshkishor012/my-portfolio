// All site copy lives here. Edit this file to update the portfolio.
export const profile = {
  name: "Aneesh Kishor K",
  email: "aneeshkishor012@gmail.com",
  github: "https://github.com/aneeshkishor012",
  linkedin: "https://www.linkedin.com/in/aneesh-kishor-k-88b040221/",
  resume: "/Aneesh_Kishor_K_Resume.pdf", // put the PDF in /public
};

export const work = [
  {
    title: "Production modules and live dashboards",
    metric: "25+", metricLabel: "web modules for one client", visual: "spark",
    scope:
      "React modules for a manufacturing execution system: production planning, master data, raw material inward, WIP with quality inspection, inventory and dispatch.",
    outcome:
      "Real-time dashboards and reports for production, quality, OEE, ANDON and machine monitoring, plus health monitoring for 50+ DQMS stations.",
    stack: ["React", "TypeScript", "WebSockets", "REST"],
  },
  {
    title: "Speed on low-power devices",
    metric: "3x", metricLabel: "faster at best, on Pi and handhelds", visual: "speed",
    scope:
      "Screens that run on Raspberry Pi kiosks and Android handhelds, where memory and CPU are limited.",
    outcome:
      "Load and response times improved by up to 3x with code splitting, lazy loading, list virtualization, caching and memoization.",
    stack: ["Code splitting", "Virtualization", "Memoization", "Lighthouse"],
  },
  {
    title: "Mobile apps that talk to machines",
    metric: "5+", metricLabel: "industrial device types integrated", visual: "pulse",
    scope:
      "React Native Android apps for quality inspection and WIP tracking, with barcode scanning and native Android modules. Took over ownership of the in-house React Native framework.",
    outcome:
      "Automated test-data capture from BLE and TCP/IP industrial devices, covering 5+ device types.",
    stack: ["React Native", "BLE", "TCP/IP", "Android"],
  },
];

export const experience = [
  {
    role: "Software engineer",
    org: "Entrace.ai (formerly Linkez Technologies)",
    period: "Oct 2025 to present",
    points: [
      "Lead frontend delivery for a 5-member team: estimation, work allocation, code reviews and mentoring.",
      "Built major modules for the in-house React SSR framework: page generation, routing and reusable layouts.",
      "Wrote Node.js microservices for data processing, file handling and encryption.",
    ],
  },
  {
    role: "Software Developer Intern, Core Frontend Team",
    org: "Entrace.ai (formerly Linkez Technologies)",
    period: "Sep 2022 to Sep 2025",
    points: [
      "Turned design mockups into responsive screens, working with designers and product managers.",
      "Supported production deployments and shop-floor troubleshooting.",
      "Built or contributed to 80+ reusable UI components and modules across 20+ projects.",
    ],
  },
  {
    role: "Front-End Developer Intern",
    org: "Merahkee Tech Solutions",
    period: "Sep 2021 to Sep 2022",
    points: [
      "Built React interfaces for a delivery platform serving customers, shopkeepers and delivery partners.",
      "Co-built a React Native shopping app with Supabase and Google Maps; automated tests with Pytest and Selenium.",
    ],
  },
];

// TODO: check each link points to the right repo before publishing.
export const projects = [
  {
    title: "Mind-Aid",
    text: "Web platform that analyses student mental health with psychology-standard diagnostic modules.",
    stack: ["React", "Flask", "MongoDB"],
    link: "https://github.com/aneeshkishor012",
  },
  {
    title: "CloudStore",
    text: "Android shopping app where people buy from several local stores in one cart.",
    stack: ["React Native", "Supabase"],
    link: "https://github.com/aneeshkishor012/ShoppingApp",
  },
  {
    title: "MyMusicApp",
    text: "Music player with streaming and offline downloads, on web and Android.",
    stack: ["React", "React Native"],
    link: "https://github.com/aneeshkishork/music-app",
  },
];

export const skills = [
  { group: "Core", items: ["React", "TypeScript", "Next.js", "React Native", "Redux Toolkit", "Zustand", "Tailwind CSS"] },
  { group: "Also used", items: ["Node.js", "Express", "REST and Axios", "WebSockets", "Material UI", "Ant Design", "Vite", "Webpack", "GitHub Actions", "MongoDB", "PostgreSQL"] },
  { group: "Devices", items: ["BLE and GATT", "TCP/IP", "Raspberry Pi", "Kiosk mode", "Native Android modules"] },
  { group: "Learning", items: ["Angular", "Jest", "React Testing Library"] },
];

// Freelance offer. Every service below maps to work on your resume. Edit freely.
export const services = [
  { title: "Web apps and dashboards", text: "React and Next.js apps for tracking, reporting and managing work: live charts, tables, forms and reports your team can read at a glance." },
  { title: "Mobile apps", text: "Android apps in React Native with barcode scanning, location, camera and Bluetooth, built to work on the shop floor or in the field." },
  { title: "Speed fixes", text: "Slow screens made faster with code splitting, lazy loading, list virtualization and caching. On low-power devices I've cut load times by up to 3x." },
  { title: "Connected devices", text: "Screens that read from Bluetooth and TCP/IP machines and show the data live, with the backend services to process it." },
];

// A real sequence, so these are numbered. These are proposed terms: change them to match how you want to work.
export const process = [
  { title: "Scope", text: "We agree what each screen does and what done means before I write any code." },
  { title: "Build", text: "I build in small steps you can try, and test on the real devices it will run on." },
  { title: "Ship and support", text: "I deploy it, hand over the code, and stay available to fix what breaks." },
];
