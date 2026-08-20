export const profile = {
  name: "Mohammad Hashim",
  role: "Web Developer",
  email: "imahshim05@gmail.com",
  phone: "+92 317 6209001",
  birthday: "2005-05-03",
  location: "Gujrat, Punjab, Pakistan",
  github: "https://github.com/imhashim01",
  linkedin: "https://linkedin.com/in/muhammad-hashim-120962334",
  facebook: "https://www.facebook.com/ashmrajpwt",
  instagram: "https://instagram.com/imhashim01",
  resumeUrl: "/resume.pdf",
  available: true, 
  avatar: "https://res.cloudinary.com/osb9u3aw/image/upload/v1785844042/Gemini_Generated_Image_nz32j2nz32j2nz32_saslvx.png",
  avatarPosition: "center top",
};

export const rotatingRoles = [
  "MERN Developer",
  "React Developer",
  "Node Developer",
  "Backend Developer",
  "Full Stack Developer",
];

export const about = {
  paragraph:
    "I'm a Computer Science student and MERN Stack developer who likes taking an idea from a blank repo to a deployed, working product. I build with React on the front end and Node, Express, and MongoDB underneath, and I care about the parts that are easy to skip — clean auth flows, sane database schemas, and interfaces that feel considered rather than assembled. My goal is to grow into a full-stack engineer who can own a feature end to end, and along the way I keep pushing myself to build applications that hold up outside a tutorial: real users, real edge cases, real scale.",
  highlights: [
    { icon: "FaLaptopCode", title: "Full Stack Development", desc: "Building complete apps from database to deployed UI." },
    { icon: "FaReact", title: "React Development", desc: "Component-driven interfaces with smooth, purposeful motion." },
    { icon: "FaServer", title: "Backend APIs", desc: "REST APIs with Express, MongoDB, and JWT authentication." },
    { icon: "FaCloud", title: "Cloud Deployment", desc: "Shipping to Vercel, Render, and MongoDB Atlas." },
  ],
};

export const education = [
  {
    _id: "edu1",
    icon: "FaGraduationCap",
    title: "Bachelor of Computer Science",
    institution: "University of Chenab, Gujrat",
    period: "2024 — Present",
    description: "Currently pursuing a BS in Computer Science, focused on software engineering and full-stack development.",
  },
  {
    _id: "edu2",
    icon: "FaBook",
    title: "Intermediate (Pre-medical)",
    institution: "Punjab Group of Colleges",
    period: "2021 — 2023",
    description: "Completed intermediate studies with a focus on computer science and mathematics.",
  },
  {
    _id: "edu3",
    icon: "FaSchool",
    title: "Secondary Education",
    institution: "Dar-e-Arqam School, Gujrat",
    period: "2019 — 2021",
    description: "Completed secondary education, building the foundation for a computer science career.",
  },
];

export const experience = [
  {
    _id: "exp1",
    icon: "FaRocket",
    title: "Full Stack Development Intern",
    company: "Axio Apps",
    period: "Jul 2026 — Present",
    points: [
      "Building BuildTrack, a MERN construction project management platform for a UK client.",
      "Implemented authentication and role-based access control end to end.",
      "Delivering work in tracked sprints with tested, production-ready code.",
    ],
  },
  {
    _id: "exp2",
    icon: "FaCode",
    title: "Freelance MERN Stack Developer",
    company: "Self-employed",
    period: "2025 — Present",
    points: [
      "Built responsive websites and REST APIs for client projects.",
      "Implemented authentication systems and MongoDB-backed databases.",
      "Designed React dashboards and deployed apps on Vercel and Render.",
    ],
  },
];

export const skills = {
  Frontend: [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 88 },
    { name: "Tailwind CSS", level: 90 },
    { name: "HTML / CSS", level: 92 },
  ],
  Backend: [
    { name: "Node.js", level: 82 },
    { name: "Express.js", level: 82 },
    { name: "MongoDB / Mongoose", level: 80 },
    { name: "Authentication (JWT)", level: 78 },
  ],
  Programming: [
    { name: "Java", level: 80 },
    { name: "Python", level: 75 },
    { name: "C++", level: 78 },
  ],
  Databases: [
    { name: "MongoDB", level: 82 },
    { name: "MySQL", level: 78 },
  ],
  Tools: [
    { name: "Git & GitHub", level: 85 },
    { name: "VS Code", level: 90 },
    { name: "Postman", level: 80 },
    { name: "Vercel / Render", level: 78 },
  ],
};

export const projects = [
  {
    _id: "p1",
    title: "United Mart Sukkur",
    subtitle: "MERN Grocery E-Commerce Platform",
    description:
      "A production-ready grocery e-commerce platform with a full admin dashboard, order management, authentication, and a real MongoDB backend.",
    image: "https://res.cloudinary.com/osb9u3aw/image/upload/v1785845873/hero_nyehij.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/imhashim01",
    demo: "",
  },
];

// Personal / academic projects — shown in the Resume section, separate from
// the client-based work above (Portfolio section).
export const resumeProjects = [
  {
    _id: "rp1",
    title: "GameHub",
    subtitle: "Gaming Community Platform",
    description:
      "A Steam-inspired dark neon UI with full authentication, admin pages, and a partner request system for connecting gamers.",
    image: "https://res.cloudinary.com/osb9u3aw/image/upload/v1785848503/Gamehub_pic_ytqdu4.png",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/imhashim01",
    demo: "",
  },
  {
    _id: "rp2",
    title: "EduVault",
    subtitle: "Academic Submission & Plagiarism Detection",
    description:
      "An academic submission platform with a custom pure-PHP AI plagiarism detection engine and similarity scoring for student work.",
    image: "https://res.cloudinary.com/osb9u3aw/image/upload/v1786535056/p1_so9nyn.png",
    tags: ["HTML","CSS","JS","PHP", "MySQL", "XAMPP"],
    github: "https://github.com/imhashim01",
    demo: "",
  },
  {
    _id: "rp5",
    title: "Belmore",
    subtitle: "Premium Leather Goods E-Commerce",
    description:
      "A luxury e-commerce site with GSAP animations, glassmorphism UI, and a complete purchase flow — an internship task taken well beyond its original brief.",
    image: "https://res.cloudinary.com/osb9u3aw/image/upload/v1786535973/belmore1_o57hxl.png",
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQLite"],
    github: "https://github.com/imhashim01",
    demo: "",
  },
  {
    _id: "rp6",
    title: "AI Meme Generator",
    subtitle: "Fun Side Project",
    description:
      "A playful web app that generates memes using template overlays and a simple AI-assisted caption suggestion flow.",
    image: "https://res.cloudinary.com/osb9u3aw/image/upload/v1786536189/meme_generator_zdefqd.png",
    tags: ["Html","Css","Javascript","React", "Node.js", "API Integration"],
    github: "https://github.com/imhashim01",
    demo: "",
  },
  {
    _id: "rp7",
    title: "Spam Email Classifier",
    subtitle: "Machine Learning Project",
    description:
      "A machine learning model trained to classify emails as spam or legitimate, built as an applied ML/data project.",
    image: "https://res.cloudinary.com/osb9u3aw/image/upload/v1786536724/spam_email_classifier_wywhab.jpg",
    tags: ["Python", "Machine Learning"],
    github: "https://github.com/imhashim01",
    demo: "",
  },
  {
    _id: "rp8",
    title: "Advanced School LMS with AI",
    subtitle: "Learning Management System",
    description:
      "A school learning management system with AI-assisted features layered on top of standard course, submission, and grading workflows.",
    image: "https://res.cloudinary.com/osb9u3aw/image/upload/v1786536304/school_mbdl5k.png",
    tags: ["Html","CSS","JS", "PHP", "MySQL", "AI Integration"],
    github: "https://github.com/imhashim01",
    demo: "",
  },
];

// Testimonials — replace these with real client/colleague quotes when you
// have them. Keep the same shape: { name, company, avatar, quote }.
export const testimonials = [
  {
    _id: "t1",
    name: "Client Name",
    company: "United Mart",
    avatar: "https://res.cloudinary.com/osb9u3aw/image/upload/v1785845552/04_icon_only_sr8qxa.png",
    quote:
      "Working with Mohammad Hashim was a fantastic experience. He developed our grocery store website with a clean, modern design and excellent functionality. Communication was smooth throughout the project, deadlines were met, and every requested feature was implemented professionally. I would gladly work with him again.",
  },
];

// Clients — logos/names of people or companies you've built for. Add a
// real logo image to public/clients/ and update the `logo` field, or leave
// it blank to show the text-monogram fallback.
export const clients = [
  {
    _id: "cl1",
    name: "United Mart Sukkur",
    logo: "https://res.cloudinary.com/osb9u3aw/image/upload/v1785845552/04_icon_only_sr8qxa.png",
  },
];

export const certificates = [
  {
    _id: "c1",
    title: "Full Stack Development Internship",
    issuer: "Axio apps",
    date: "2026",
    image: "https://res.cloudinary.com/osb9u3aw/image/upload/v1785846119/Mohammad_Hashim_Offer_letter_axio_apps_page-0001_ssxbvt.jpg",
  },
  {
    _id: "c2",
    title: "Full Stack Development",
    issuer: "Code Alpha",
    date: "2026",
    image: "https://res.cloudinary.com/osb9u3aw/image/upload/v1785846065/Mohammad_Hashim_internship_letter_page-0001_hdbxcj.jpg",
  },
];