export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  orientation?: 'landscape' | 'portrait';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'ai-rag' | 'fullstack-iot' | 'data-utilities';
  technologies: string[];
  bullets: string[];
  screenshots: ProjectScreenshot[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  score: string;
  period?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date?: string;
  verifyUrl?: string;
}

export interface HackathonItem {
  title: string;
  organizer: string;
  date: string;
  description: string;
}

export const ASSETS = {
  resumePdf: '/assets/aistudio/Gouri_Nandana_KU_Resume_Corporate__1__894144d6.pdf',
  profilePhoto: '/assets/aistudio/professionalFullPhoto-Photoroom_66f397c8.png',
};

export const PROFILE = {
  name: 'Gouri Nandana K U',
  headline: 'B.Tech Computer Science and Engineering | Entry-Level Applied AI / Software Engineer',
  typingRoles: 'AI Developer | Full Stack Developer | RAG Enthusiast',
  location: 'Ernakulam, Kerala, India',
  email: 'gourinandhanaammu@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gouri-nandana-k-u-032b50290',
  github: 'https://github.com/gourinandanaku',
  summary:
    'Final-year B.Tech Computer Science and Engineering student (CGPA 8.82/10) seeking an entry-level Applied AI / Software Engineer / Full Stack Developer role. Experienced in building full-stack MERN applications, AI-powered web apps and a Retrieval-Augmented Generation (RAG) application using Python, FastAPI, Flask, React and LLM APIs (Groq, Google Gemini). Strong foundation in data structures, SQL and RESTful API design, with hackathon experience delivering working prototypes under tight deadlines.',
  softSkills: [
    'Problem-Solving',
    'Team Collaboration',
    'Communication',
    'Ownership',
    'Adaptability',
    'Presentation Skills',
  ],
};

export const TRAINING_INTERNSHIP = {
  title: 'Full Stack Development using MERN Stack',
  organization: 'ICT Academy, Koratty',
  period: 'Jun 16, 2025 - Jul 20, 2025',
  description:
    'Completed hands-on training in React, Node.js, Express.js and MongoDB, working across frontend, backend and database layers.',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'React Native', 'Vite', 'Gradio'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'RESTful APIs', 'JWT Authentication'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MySQL', 'SQLite', 'ChromaDB (Vector Database)'],
  },
  {
    category: 'AI / APIs',
    items: [
      'Groq API',
      'Google Gemini API',
      'Tavily API',
      'NewsAPI',
      'LLM Integration',
      'RAG (Retrieval-Augmented Generation)',
      'Prompt Engineering',
    ],
  },
  {
    category: 'Data Analysis',
    items: ['Pandas', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'],
  },
  {
    category: 'Tools and Cloud',
    items: ['Git', 'GitHub', 'VS Code', 'Docker', 'Google Cloud Run', 'ESP32 (IoT)'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ask-my-notes',
    title: 'Ask My Notes',
    subtitle: 'RAG-Based Question Answering System for PDF Notes',
    category: 'ai-rag',
    technologies: [
      'Python',
      'FastAPI',
      'React 19',
      'Vite',
      'ChromaDB',
      'Groq API (openai/gpt-oss-120b)',
      'PyPDF',
    ],
    bullets: [
      'Built a full-stack Retrieval-Augmented Generation (RAG) application that answers questions about uploaded PDF study notes through a React chat interface and a FastAPI backend.',
      'Implemented PDF ingestion with PyPDF, splitting text into 800-character chunks with 100-character overlap and storing them with source filename and page number in a persistent ChromaDB vector database.',
      'Retrieved the top 4 semantically relevant chunks per question and generated context-grounded answers using Groq (openai/gpt-oss-120b), prompted to answer only from the notes.',
      'Displayed source filenames and page numbers as citations; built REST endpoints for PDF upload and question answering.',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/Askmynotes_525e066a.png',
        alt: 'Ask My Notes chat interface showing PDF citation-grounded question answering',
        caption: 'Ask My Notes — React chat interface with page-level PDF citations',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'evidence-ai',
    title: 'Evidence AI',
    subtitle: 'AI-Powered News Verification and Evidence Analysis System',
    category: 'ai-rag',
    technologies: [
      'Python',
      'Flask',
      'React',
      'Groq API (GPT-OSS 120B)',
      'Tavily API',
      'MongoDB',
      'SQLite',
      'ReportLab',
    ],
    bullets: [
      'Developed an AI-powered fact-checking application that analyzes news articles, URLs, pasted text, and individual claims to assess their credibility.',
      'Integrated Groq (GPT-OSS 120B) for automated claim extraction, evidence analysis, and classification into Supported, Contradicted, Mixed Evidence, or Insufficient Evidence.',
      'Integrated Tavily API to retrieve relevant web sources and supporting or contradicting evidence from multiple search perspectives.',
      'Implemented citation validation, source tracking, search caching, and URL security checks to improve the reliability of evidence retrieval.',
      'Built a Flask backend with MongoDB and SQLite storage support, analysis history, and PDF report generation using ReportLab.',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/EVIDENCEAI_1a35514e.png',
        alt: 'Evidence AI verification interface showing claim assessment and evidence synthesis',
        caption: 'Evidence AI — Claim verification, evidence synthesis, and PDF report export',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'green-code-engine',
    title: 'Green Code Engine',
    subtitle: 'AI-Powered Sustainable Code Optimization',
    category: 'ai-rag',
    technologies: [
      'Python',
      'FastAPI',
      'Google Gemini API',
      'HTML',
      'CSS',
      'JavaScript',
      'Docker',
      'Google Cloud Run',
    ],
    bullets: [
      'Developed a web application that analyzes source code, identifies algorithmic inefficiencies and generates optimized code with clear explanations.',
      'Implemented Green Score, estimated CPU savings and memory savings metrics to evaluate code efficiency.',
      'Containerized with Docker and deployed on Google Cloud Run.',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/Green_Code_5275a164.png',
        alt: 'Green Code Engine interface showing language selection and source code analyzer',
        caption: 'Green Code Engine — Sustainable source code analyzer and optimizer',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'iot-smart-farm',
    title: 'IoT-Enabled Smart Farm Management and Marketplace System',
    subtitle: 'Real-Time Farm Monitoring, Automated Irrigation & Marketplace',
    category: 'fullstack-iot',
    technologies: ['React (TSX)', 'Node.js', 'JavaScript', 'MongoDB', 'ESP32', 'Cloud Services'],
    bullets: [
      'Developed a full-stack platform for real-time farm monitoring with an interactive web dashboard.',
      'Integrated ESP32 with soil moisture, temperature and humidity sensors for real-time data collection and automated irrigation.',
      'Implemented AI-based crop disease detection, cloud data storage and an online marketplace connecting farmers and buyers.',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/SmartIrrigation_abeb0675.png',
        alt: 'Smart Farm plot dashboard showing pump status, ESP32 irrigation controls, and crop thresholds',
        caption: 'IoT Smart Farm — Plot dashboard with ESP32 pump control and crop thresholds',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'taskora',
    title: 'Taskora',
    subtitle: 'MERN Stack Task Management System',
    category: 'fullstack-iot',
    technologies: ['React (Vite)', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    bullets: [
      'Built a full-stack task management application with secure JWT-based authentication.',
      'Implemented CRUD operations, task prioritization, deadline management and calendar-based task visualization in a responsive UI.',
      'Designed RESTful APIs for creating, updating, deleting and organizing tasks with persistent MongoDB storage.',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/Taskora_21902cc3.png',
        alt: 'Taskora main workspace view with sidebar navigation',
        caption: 'Taskora — Task workspace and navigation dashboard',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/Taskora1_78fa4d4f.png',
        alt: 'Taskora Add Task screen with title and deadline selector',
        caption: 'Taskora — Add Task interface with deadline scheduling',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'little-stars-classroom',
    title: 'Little Stars Classroom',
    subtitle: 'Smart Classroom Management Android App',
    category: 'fullstack-iot',
    technologies: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'TypeScript'],
    bullets: [
      'Developed an Android app to digitize UKG classroom activities and improve teacher-parent communication.',
      'Implemented role-based access control (Teacher admin and Parent portal) with parent account approval, activation, suspension and revocation.',
      'Built homework assignment and evaluation, digital notice board, learning materials, attendance tracking and parent-teacher messaging.',
      'Integrated an AI chatbot to answer UKG-level doubts in English and Malayalam.',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/L1_31785746.jpeg',
        alt: 'Little Stars Classroom bilingual welcome and language selection screen',
        caption: 'Little Stars Classroom — Bilingual English/Malayalam welcome & parent sign-in',
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/L2_08536f66.jpeg',
        alt: 'Little Stars Classroom teacher super admin dashboard',
        caption: 'Little Stars Classroom — Teacher Admin portal and student overview',
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/L3_75055a94.jpeg',
        alt: 'Little Stars Classroom parent portal dashboard with Ask Owl Buddy AI assistant',
        caption: 'Little Stars Classroom — Parent portal with homework, notice board & Ask Owl Buddy',
        orientation: 'portrait',
      },
      {
        src: '/assets/aistudio/L4_27586dce.jpeg',
        alt: 'Little Stars Classroom interactive learning cards for phonics, numbers, and colours',
        caption: 'Little Stars Classroom — Interactive phonics, numbers, and colour learning cards',
        orientation: 'portrait',
      },
    ],
  },
  {
    id: 'ai-news-digest',
    title: 'AI News Digest Generator',
    subtitle: 'Automated Keyword-Driven News Summarizer & PDF Digest Builder',
    category: 'ai-rag',
    technologies: ['Python', 'Flask', 'Google Gemini 2.5 Flash', 'NewsAPI', 'HTML', 'CSS', 'ReportLab'],
    bullets: [
      'Built a web application that fetches news by user-defined keywords and date ranges using NewsAPI.',
      'Used Gemini 2.5 Flash to generate concise summaries, key highlights and trends across multiple articles.',
      'Implemented downloadable PDF digests using ReportLab.',
    ],
    screenshots: [
      {
        src: '/assets/aistudio/News1_9602c58a.png',
        alt: 'AI News Digest Generator keyword input and AI summary view',
        caption: 'AI News Digest Generator — Keyword search, date range filter & Gemini summary',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/News2_181bdb95.png',
        alt: 'AI News Digest Generator highlights, trends, and Download Summary as PDF button',
        caption: 'AI News Digest Generator — Key highlights, trends & PDF export',
        orientation: 'landscape',
      },
      {
        src: '/assets/aistudio/News3_3f27914d.png',
        alt: 'AI News Digest Generator fetched article cards',
        caption: 'AI News Digest Generator — Fetched news articles grid',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'ecommerce-data-analysis',
    title: 'E-Commerce Data Analysis and Visualization',
    subtitle: 'Exploratory Data Analysis & Visual Reporting',
    category: 'data-utilities',
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    bullets: [
      'Analyzed e-commerce data to explore pricing trends, category-wise price distributions, payment methods and correlations.',
      'Created data visualizations using Matplotlib and Seaborn to communicate insights.',
    ],
    screenshots: [],
  },
  {
    id: 'financial-advisor-chatbot',
    title: 'Financial Advisor ChatBot',
    subtitle: 'Context-Aware Personal Finance LLM Assistant',
    category: 'data-utilities',
    technologies: ['Python', 'Gradio', 'OpenAI-Compatible API', 'LLMs'],
    bullets: [
      'Developed an LLM-powered chatbot providing guidance on budgeting, savings, investment planning and taxation.',
      'Designed a system prompt and implemented conversation history management to maintain context across interactions.',
    ],
    screenshots: [],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Adi Shankara Institute of Engineering and Technology, Kalady',
    degree: 'B.Tech, Computer Science and Engineering',
    score: 'CGPA: 8.82/10 (current)',
  },
  {
    institution: 'MGMGHSS, Nayathode',
    degree: 'Higher Secondary Education (Bio-Maths)',
    score: '98.58%',
  },
  {
    institution: 'Holy Family High School, Angamaly',
    degree: 'Secondary Education',
    score: '100%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Claude Code 101',
    issuer: 'Claude Academy (Anthropic)',
    date: 'Dec 18, 2026',
    verifyUrl: 'https://academy.claude.com/verify/f181f0c542ca07155ce3a1ee8a32bf94',
  },
  {
    title: 'Claude 101',
    issuer: 'Claude Academy (Anthropic)',
    date: 'Dec 9, 2026',
    verifyUrl: 'https://academy.claude.com/verify/e810efbb38a9b106fc3253a63e889cab',
  },
  {
    title: 'Cloud Computing (Elite)',
    issuer: 'NPTEL, IIT Kharagpur',
  },
  {
    title: 'Essential Mathematics for Machine Learning',
    issuer: 'NPTEL, IIT Roorkee',
    date: 'Jul - Oct 2024',
  },
  {
    title: 'Python Bootcamp for Data Management Professionals',
    issuer: 'ASAP Kerala',
    date: 'Jan 13-17, 2025',
  },
  {
    title: 'Network Fundamentals',
    issuer: 'Springboard',
    date: 'Oct 2025',
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    title: 'Build With AI Hackathon',
    organizer: 'Google Developer Groups',
    date: 'Apr 2026',
    description: 'Built an AI-powered solution in a 2-member team.',
  },
  {
    title: "TinkerHub Women's Hackathon",
    organizer: 'TinkerHub',
    date: 'Feb 2025',
    description: 'Ideated and prototyped a tech solution in a 2-member team within 24 hours.',
  },
];
