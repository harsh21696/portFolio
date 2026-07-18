export const personalInfo = {
  name: "Harsh Wardhan",
  location: "Dehradun, Uttarakhand",
  email: "harshkashyap1221@gmail.com",
  phone: "8340206806",
  github: "https://github.com/harsh21696",
  linkedin: "https://www.linkedin.com/in/harsh-wardhan-399662254",
  leetcode: "https://leetcode.com/u/harsh21696",
  profilePicture: "https://github.com/harsh21696.png",
  heroDescription:
    "B.Tech CSE student passionate about full-stack development and data engineering. Currently interning at Celebal Technologies, building real-time and batch data pipelines while sharpening DSA skills with 350+ LeetCode problems solved.",
};

export const workExperience = [
  {
    company: "Celebal Technologies",
    location: "Remote",
    position: "Data Engineering Intern",
    period: "Jun 2026 - Present",
    achievements: [
      "Learning and applying Python, SQL, and PySpark for large-scale data processing, along with core data cleaning techniques.",
      "Building a real-time data pipeline for COVID-19 data analysis, enabling continuous ingestion and analysis of live data streams.",
      "Building a batch data pipeline for YouTube dataset analysis, processing large historical datasets for trend insights.",
    ],
  },
];

export const education = [
  {
    institution: "DIT University",
    location: "Dehradun, Uttarakhand",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    period: "2023 - 2027",
    achievements: [
      "CGPA: 8.05/10.00",
      "Academic Head, Career Development Cell (CDC) — event coordination and team collaboration.",
      "Discipline Member, Career Development and Placement Services — coordinated college events, managed volunteers, and ensured smooth execution.",
    ],
  },
  {
    institution: "Trident Public School",
    location: "Muzaffarpur, Bihar",
    degree: "Intermediate (CBSE)",
    period: "2020 - 2022",
    achievements: ["Score: 71.20%"],
  },
  {
    institution: "Mother Teresa Academy",
    location: "Darbhanga, Bihar",
    degree: "Matriculation (CBSE)",
    period: "2019 - 2020",
    achievements: ["Score: 78.00%"],
  },
];

export const skills = [
  {
    label: "Technical",
    items: [
      "Java",
      "SQL",
      "JavaScript",
      "React",
      "Angular",
      "Node.js",
      "MongoDB",
      "Python",
      "PySpark",
      "Git/GitHub",
      "REST API",
      "Postman",
      "DSA (350+)",
    ],
  },
  {
    label: "Interpersonal",
    items: [
      "Problem Solving",
      "Communication",
      "Team Management",
      "Adaptability",
      "Critical Thinking",
    ],
  },
  {
    label: "Training / Courses",
    items: [
      "Introduction to Java — LearnQuest (Coursera)",
      "Database Management Essentials — University of Colorado System",
    ],
  },
  {
    label: "Languages",
    items: ["English", "Hindi", "Maithili"],
  },
];

export const projects = [
  {
    title: "InsightTube",
    github: "https://github.com/harsh21696/celebal_Internworks",
    summary:
      "End-to-end YouTube analytics batch data pipeline for channel growth and engagement insights.",
    stack: [
      "Python",
      "Apache Airflow",
      "PostgreSQL",
      "Docker",
      "YouTube Data API v3",
      "SQL",
      "Pandas",
    ],
    description: [
      "Developed an end-to-end batch ETL pipeline to extract YouTube video and channel data using the YouTube Data API and automate scheduled data ingestion with Apache Airflow.",
      "Designed a PostgreSQL data warehouse with normalized schemas and implemented data transformation, validation, and incremental loading using Python, Pandas, and SQL.",
      "Containerized the complete pipeline using Docker, ensuring consistent deployment and reproducible development environments.",
      "Analyzed channel growth, video performance, engagement metrics, and trending content through SQL-based analytics with logging, error handling, and modular workflow design.",
    ],
  },
  {
    title: "ZoHo",
    github: "https://github.com/harsh21696",
    summary:
      "Full-stack authentication and user management system with OTP-based email and SMS verification.",
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JavaScript",
      "Twilio",
      "Nodemailer",
      "REST APIs",
    ],
    description: [
      "Developed a full-stack authentication system with secure user registration, login, and OTP-based email/SMS verification.",
      "Designed and implemented RESTful APIs using Node.js and Express.js with modular architecture and robust error handling.",
      "Integrated MongoDB for efficient user data management and optimized backend operations.",
      "Implemented secure authentication workflows, input validation, and environment-based configuration for sensitive credentials.",
      "Integrated Twilio and email services for real-time OTP delivery; tested APIs using Postman for reliability and scalability.",
    ],
  },
  {
    title: "Personal Portfolio Website",
    github: "https://github.com/harsh21696/my-portfolio",
    summary:
      "Responsive portfolio showcasing projects, skills, internship experience, and coding profiles.",
    stack: [
      "React.js",
      "Vite",
      "JavaScript",
      "HTML",
      "CSS",
      "React Router",
    ],
    description: [
      "Built a responsive portfolio website using React.js and Vite to showcase projects, technical skills, internship experience, and coding profiles.",
      "Implemented client-side routing, dark/light mode, and GitHub & LeetCode integrations using a reusable component-based architecture.",
      "Optimized for responsiveness, maintainability, and modern UI/UX across desktop and mobile devices.",
    ],
  },
];

export const awards = [
  {
    name: "Open Source Contributor",
    issuer: "GitHub",
    date: "Ongoing",
    type: "Community",
    position: "Active Contributor",
  },
  {
    name: "Smart India Hackathon (SIH) 2025",
    issuer: "SIH",
    date: "2025",
    type: "National",
    position: "Semi-Finalist",
  },
  {
    name: "LeetCode DSA Practice",
    issuer: "LeetCode",
    date: "Ongoing",
    type: "Platform",
    position: "350+ Problems Solved",
  },
];

export const leadership = [
  "Academic Head, Career Development Cell (CDC), DIT University — actively involved in event coordination and team collaboration.",
  "Discipline Member, Career Development and Placement Services — coordinated college events with student committees and faculty, managed logistics, volunteers, and crowd control.",
  "Participated in school and college quiz competitions.",
  "Hosted and managed various fests at school and college.",
];
