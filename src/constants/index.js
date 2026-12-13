import project1 from "../assets/projects/project-11.png";
import project2 from "../assets/projects/project-2.png";
import project3 from "../assets/projects/project-33.png";
import SRTTC from "../assets/SRTTC.png"
import ASM from "../assets/ASM.png"
import SMC from "../assets/SMC.png"
import projectAi from "../assets/projects/projectAI.webp";

export const HERO_CONTENT = `I am a Artificial Intelligence and Data Science Engineering student at SRTTC Pune, with a strong foundation in full-stack web development, utilizing React.js, Node.js, and databases like MongoDB and MySQL. I have contributed to developing scalable solutions that improve user experience and system performance. Alongside my technical expertise, I have held leadership roles in student organizations, enhancing my interpersonal and management skills. Driven by a passion for technology and continuous learning, I am committed to contributing to innovative projects that push the boundaries of software development.`;

export const ABOUT_TEXT = `As I advance in my career, my focus remains on expanding my technical expertise while staying up-to-date with the latest trends in software engineering. I actively pursue opportunities that challenge me to apply my problem-solving abilities and technical knowledge to real-world scenarios, ensuring that I continue to grow as a developer. My leadership roles have further developed my communication, adaptability, and decision-making skills, which help me effectively collaborate with teams on complex projects. Looking ahead, I am eager to explore new frontiers in technology, contribute to cutting-edge advancements, and make a meaningful impact through innovative solutions. My commitment to continuous learning and passion for software development drives me to seek out challenging opportunities where I can apply my skills and contribute to meaningful, long-lasting improvements. Ultimately, I aim to create solutions that not only address current needs but also push the boundaries of what technology can achieve in the future.`;

export const EXPERIENCES = [
  {
    year: "2022 - 2026",
    image: SRTTC,
    role: "BE - Artificial Intelligence and Data Science & Engineering",
    company: "Suman Ramesh Tulsiani Technical Campus Faculty of Engineering",
    description: `Pursuing a Bachelor of Engineering (BE) in Artificial Intelligence and Data Science at Suman Ramesh Tulsiani Technical Campus, Pune, with a current GPA of 7.10/10.00 (Absolute). Currently in the final year, I am honing my skills in software development, an active member of Google Developer Student Clubs.`,
    technologies: ["DBMS", "OOPS", "Operating Systems", "Data Structures & Algorithms"],
  },
  {
    year: "2020 - 2022",
    image: ASM,
    role: "Intermediate (Class XII)",
    company: "ASM Group of Institutes, Pimpri-Chinchwad",
    description: `Achieved an impressive 64.50% overall, with Computer Science as a key subject, and diligently studied Physics, Chemistry, Mathematics, Biology, and Information Technology showcasing a robust academic foundation and a strong commitment to academic excellence.`,
    technologies: [],
  },
  {
    year: "2018 - 2020",
    image: SMC,
    role: "Matriculate (Class X)",
    company: "SMC English School, Washim",
    description: `With a strong focus on both Science and Mathematics, I earned an impressive 75.00% in my board exams, showcasing a deep understanding of key subjects and reflecting exceptional academic dedication and achievement.`,
    technologies: [],
  },
];

  export const PROJECTS = [
    {
      title: "SupportAI - AI-Powered helpdesk & Ticket Management System",
      image: projectAi,
      url: "https://shyam-video-call.onrender.com",
      description:
        "Developed an AI-powered helpdesk and ticket management system featuring automated ticket classification, priority prediction, and an intelligent conversational chatbot. Integrated Ollama (Llama 3.2) and Retrieval-Augmented Generation (RAG) for context-aware support responses. Implemented secure REST APIs, JWT authentication, role-based access control, and containerized the application using Docker Compose.",
      technologies: ["Java", "Spring Boot", "Spring Security", "MySQL", "Ollama", "Llama 3.2", "Generative AI", "RAG", "REST APIs","Docker", "Docker Compose"],
    },

    {
      title: "Shyam Video Call",
      image: project1,
      url: "https://shyam-video-call.onrender.com",
      description:
        "Engineered a robust chatting platform tailored specifically for BIT Mesra students, ensuring efficient data handling and real-time communication.",
      technologies: ["Tailwind", "HTML", "React", "MongoDB", "Javascript", "Node.js", "Socket.io", "JWT"],
    },
    {
      title: "TravelerStay",
      image: project2,
      url: "https://airbnb-gvx3.onrender.com",
      description:
        "Developed a full-stack property booking platform featuring secure JWT authentication, role-based access control, property search and filtering, booking management, and user reviews. Implemented RESTful APIs, centralized exception handling, request validation, and automated backend testing, following layered architecture and clean coding practices.",
      technologies: ["Java", "Spring Boot", "Spring Security", "MySQL", "REST APIs","Docker", "Docker Compose"],
    },
    {
      title: "Portfolio Website",
      image: project3,
      url: "https://personal-portfolio-delta-indol.vercel.app/",
      description:
        "A personal portfolio website showcasing projects, skills, and contact information.",
      technologies: ["HTML", "Tailwind", "React"],
    },
  ];

export const CONTACT = {
  address: "Akurdi, Pune, Maharashtra, India ",
  phoneNo: "+91 8010599962 ",
  email: "shyamlade06@gmail.com",
};
