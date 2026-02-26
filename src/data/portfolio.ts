export const portfolio = {
  name: "Olumorin Samuel",
  firstName: "Samuel",
  lastName: "Olumorin",
  initials: "SO",
  title: "Full Stack Engineer",
  tagline: "Building exceptional digital experiences from frontend to cloud",
  email: "olumorinsammy@gmail.com",
  phone: "(234) 818-846-5624",
  website: "olumorin.dev",
  github: "https://github.com/oluSammy",
  linkedin: "https://linkedin.com/in/olumorin-samuel",
  location: "Nigeria",

  bio: `Full Stack Engineer with 7+ years of experience building high-performance web applications, cloud-based systems, and developer tools. Passionate about creating seamless user experiences, scalable architectures, and clean, maintainable code. Proficient across the entire stack — from pixel-perfect frontends to robust backend services and cloud infrastructure on AWS.`,

  skills: {
    languages: ["JavaScript", "TypeScript"],
    frameworks: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Nest.js",
      "React Native",
      "Redux",
    ],
    cloud: ["AWS Lambda", "SQS", "EventBridge", "Step Functions", "AWS SAM"],
    databases: ["SQL", "MongoDB", "Redis"],
    tools: ["Git", "Docker", "Postman", "VS Code", "Heroku", "DigitalOcean"],
    orm: ["TypeORM", "Prisma", "SQLAlchemy"],
  },

  allSkills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "Nest.js",
    "React Native",
    "Redux",
    "AWS",
    "Docker",
    "MongoDB",
    "Redis",
    "SQL",
    "Prisma",
    "Git",
  ],

  experience: [
    {
      role: "Senior Frontend Engineer",
      company: "NFT Valuations",
      location: "Cyprus (Remote)",
      period: "Nov 2022 – Present",
      highlights: [
        "Led the transformation of an existing application into a modern Next.js project, significantly enhancing performance, scalability, and user experience.",
        "Architected a cloud-based media management pipeline using AWS Lambda, SQS, EventBridge, Step Functions, Redis, and AWS SAM.",
        "Built a comprehensive internal data management application for monitoring and managing data across NFT collections.",
        "Created a robust logging npm package for cloud services, enabling monitoring across multiple projects.",
      ],
    },
    {
      role: "Fullstack Developer",
      company: "Oozou",
      location: "Bangkok (Remote)",
      period: "Mar 2022 – Oct 2022",
      highlights: [
        "Contributed to a sophisticated wiki application enhancing document creation and team collaboration.",
        "Designed and implemented an intuitive rich text editor for streamlined content creation.",
        "Developed a robust version history tracking system ensuring data integrity.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Decagon",
      location: "Lagos, Nigeria",
      period: "Jan 2021 – Mar 2022",
      highlights: [
        "Spearheaded backend development for a digital learning platform with seamless user registration and course purchasing.",
        "Contributed to a dynamic music streaming application with playlists, likes, and personalized experiences.",
        "Developed a full-stack GitHub Student Pack integration with Azure and GitHub authentication.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "Norak",
      location: "Lagos, Nigeria",
      period: "Jan 2019 – Jan 2021",
      highlights: [
        "Engineered a comprehensive ticketing system for project management and support case handling.",
        "Collaborated on a school admission portal streamlining application and enrollment processes.",
        "Authored detailed documentation for the company's software products.",
      ],
    },
  ],

  projects: [
    {
      name: "Music Box",
      description:
        "A beautifully crafted web application empowering music enthusiasts to create and share playlists, discover new artists, and dive deep into their favorite genres.",
      url: "https://themusicbox.netlify.app",
      tech: ["React", "Redux", "Node.js", "MongoDB"],
    },
    {
      name: "Waz Academy",
      description:
        "A robust digital learning platform for online course purchase and access, featuring an integrated payment system for seamless transactions.",
      url: "https://wazobiaacademy.com",
      tech: ["Next.js", "Node.js", "SQL", "Stripe"],
    },
    {
      name: "Vaultway",
      description:
        "A comprehensive financial application for investing, saving in vaults, and managing funds with a user-friendly wallet system.",
      url: "https://vaultway.app",
      tech: ["React", "Node.js", "MongoDB", "Redis"],
    },
    {
      name: "Language Translation API",
      description:
        "An npm package leveraging Google Translate via Puppeteer for accurate and reliable language translations.",
      url: "https://npmjs.com/package/language-translation-api",
      tech: ["Node.js", "Puppeteer", "npm"],
    },
  ],

  education: {
    school: "Yaba College of Technology",
    degree: "Computer Science",
    period: "2014 – 2018",
  },

  certifications: [
    {
      name: "Scrum Fundamentals Certified (SFC)",
      issuer: "VMEdu Inc.",
      year: "2021",
    },
  ],
};
