export const personalInfo = {
  name: 'Kotha Srivibhu',
  location: 'Chennai, India',
  email: 'kothasrivibhu.23bds1057@gmail.com',
  phone: '+91 90592 08619',
  github: 'https://github.com/KOTHA-SRIVIBHU',
  linkedin: 'https://www.linkedin.com/in/kotha-srivibhu/',
  title: 'Software Engineer & AI/ML Developer',
  tagline: 'Building intelligent systems at the intersection of full-stack engineering and artificial intelligence',
  summary:
    'A passionate developer focused on building scalable AI-powered applications. Experienced in architecting microservices platforms, engineering recommendation engines, and designing RAG-based knowledge systems. Driven by the challenge of transforming complex problems into elegant, performant solutions.',
  resumeUrl: '/resume.pdf',
};

export const education = [
  {
    institution: 'Vellore Institute of Technology, Chennai',
    degree: 'B.Tech in Computer Science and Engineering (Data Science)',
    period: '2023 – 2027',
    score: 'CGPA: 9.34 / 10',
  },
  {
    institution: 'Sri Chaitanya College, Visakhapatnam',
    degree: 'Class XII (Intermediate)',
    period: '2021 – 2023',
    score: 'Marks: 971 / 1000',
  },
  {
    institution: 'Sri Chaitanya School, Kasibugga',
    degree: 'Class X (SSC)',
    period: '2021',
    score: 'Marks: 600 / 600',
  },
];

export const skills = {
  Languages: ['Python', 'C++', 'Java', 'SQL'],
  Frontend: ['React', 'Tailwind CSS', 'Framer Motion'],
  Backend: ['Express.js', 'FastAPI', 'Flask', 'BullMQ'],
  'AI/ML': [
    'LangChain',
    'FAISS',
    'UMAP',
    'Scikit-learn',
    'K-Means',
    'GMM',
    'Hugging Face',
    'Recommendation Systems',
    'RAG',
    'Sentence Transformers',
    'Groq',
    'Gemini',
  ],
  Databases: ['MongoDB', 'Redis', 'Supabase', 'Firebase'],
  Cloud: ['AWS (EC2, S3, Lambda, DynamoDB)', 'Vercel', 'Render'],
  Tools: ['Git', 'GitHub', 'Docker', 'Postman', 'Gmail API', 'Telegram Bot'],
};

export const projects = [
  {
    title: 'Satori – Personalized Anime Tracking Platform',
    description:
      'A three-tier microservices platform for anime discovery with AI-powered recommendations, analytics, and a conversational RAG assistant.',
    tech: ['React', 'Express.js', 'FastAPI', 'MongoDB', 'Groq', 'UMAP', 'K-Means'],
    features: [
      '20 JWT-secured REST APIs for recommendations, analytics, and AI services',
      'Recommendation engine with 403-dimensional feature vectors, cosine similarity, and diversity-aware ranking across 1,000+ anime',
      'Analytics pipeline with K-Means (k=8), 12 persona archetypes, and UMAP taste-profile visualization',
      'Groq Llama 3.3 70B RAG assistant with user context awareness',
    ],
    github: 'https://github.com/KOTHA-SRIVIBHU/satori',
    live: null,
  },
  {
    title: 'NexusIQ – AI Knowledge Base Platform',
    description:
      'A full-stack AI knowledge platform supporting multi-format document ingestion with semantic search and Groq-powered Q&A.',
    tech: ['React', 'Express.js', 'FastAPI', 'MongoDB', 'BullMQ', 'FAISS'],
    features: [
      'Multi-format ingestion: PDF, DOCX, PPTX, Markdown, and TXT with semantic search',
      'Multi-tenant RBAC with organizations, teams, folder permissions, JWT auth, and invite onboarding',
      'Asynchronous BullMQ document pipeline with semantic chunking, embeddings, and vector indexing',
      'Analytics dashboards, global search, activity logging, and admin tools',
    ],
    github: 'https://github.com/KOTHA-SRIVIBHU/NexusIQ',
    live: null,
  },
  {
    title: 'Semantic Search with Cluster-Aware Caching',
    description:
      'A high-performance semantic search system combining Gaussian Mixture Models for probabilistic clustering with a thread-safe LRU cache for sub-10ms retrieval.',
    tech: ['Python', 'FastAPI', 'Sentence-Transformers', 'FAISS', 'Scikit-learn', 'GMM', 'UMAP'],
    features: [
      'Applied GMM with BIC-based selection for probabilistic clustering (30 clusters) and visualized embeddings using UMAP',
      'Built a thread-safe LRU cache without Redis, routing queries by dominant cluster and reducing lookup complexity',
      'Used Sentence-Transformers and FAISS for normalized embeddings and sub-10ms top-5 retrieval',
      'Implemented FastAPI endpoints (/query, /cache/stats, DELETE /cache), achieving >50% cache hit rate and 80% latency reduction',
    ],
    github: 'https://github.com/KOTHA-SRIVIBHU/Semantic-Search-System-with-Cluster-Aware-Cache',
    live: null,
  },
  {
    title: 'PriorixAI – Smart Email-to-Telegram Alert System',
    description:
      'An intelligent email monitoring system that reads Gmail via OAuth 2.0 and sends near-instant Telegram alerts for important emails with ML classification.',
    tech: ['Python', 'FastAPI', 'Supabase', 'Gmail API', 'Telegram Bot', 'Hugging Face', 'Pandas'],
    features: [
      'Monitors Gmail accounts with read-only access and sends near-instant Telegram alerts for important emails',
      'Integrated Gmail API with OAuth 2.0 and stored encrypted tokens in Supabase with Row Level Security',
      'Developed ML-based email classification with fallback rules and Excel/CSV attachment analysis',
      'Email fetcher and classifier run as cron jobs every 2 minutes for near-real-time alerts',
    ],
    github: 'https://github.com/KOTHA-SRIVIBHU/priorixAI',
    live: null,
  },
  {
    title: 'MailGen – AI Mail Generator',
    description:
      'A Flask web app that generates professional and informal emails from prompts using Gemini with LangChain and RAG for context-aware responses.',
    tech: ['Python', 'Flask', 'LangChain', 'Gemini', 'FAISS', 'AWS EC2'],
    features: [
      'Generates professional and informal emails from prompts and recipient inputs',
      'Integrated Google Gemini (gemini-2.0-flash-001) with LangChain for natural language generation',
      'Engineered a RAG pipeline using FAISS and Google embeddings for context-aware responses',
      'Designed email templates and deployed on AWS EC2',
    ],
    github: 'https://github.com/KOTHA-SRIVIBHU/mail-gen',
    live: null,
  },
  {
    title: 'EatFull – Smart Food Outlet Website',
    description:
      'A web app for ordering home-cooked meals with a multimodal chatbot, dynamic item display, and Firebase-powered auth and cart.',
    tech: ['React', 'Firebase', 'Gemini AI API'],
    features: [
      'Allows cooks to list dishes and customers to place orders for home-cooked meals',
      'Integrated a multimodal chatbot (text, audio, image) using Gemini API for user queries',
      'Dynamic item display based on popularity, time of day, and weather conditions',
      'Implemented authentication, cart, and profile features using Firebase',
    ],
    github: 'https://github.com/KOTHA-SRIVIBHU/EatFull-1',
    live: null,
  },
];

export const achievements = [
  {
    title: 'CGPA 9.34/10',
    subtitle: 'Academic Excellence',
    description: 'Maintained top-tier academic performance in B.Tech CSE (Data Science) at VIT Chennai.',
  },
  {
    title: 'Open Source Contributor',
    subtitle: 'River & TrustGraph AI',
    description:
      'Co-authored a streaming Chi-Squared statistic for River (Online ML) and improved error handling for TrustGraph AI.',
  },
  {
    title: 'Microservices Architect',
    subtitle: '20+ REST APIs',
    description: 'Designed and deployed scalable microservices architectures with JWT security and independent deployability.',
  },
];

export const leadership = [
  {
    role: 'Discipline Committee Member',
    event: 'Vibrance 2025, VIT Chennai',
    description:
      'Coordinated with organizing and security teams for crowd management and participant safety during the institute\'s flagship cultural festival.',
  },
];

export const openSource = [
  {
    project: 'River (Online Machine Learning)',
    contributions: [
      'Co-authored a streaming Chi-Squared statistic — contributed algorithms, tests, type annotations, documentation, and maintainer-reviewed improvements.',
      'Migrated project documentation and notebooks from Matplotlib to Altair.',
    ],
  },
  {
    project: 'TrustGraph AI',
    contributions: [
      'Improved NLTK initialization by replacing bare exception handling with structured logging and explicit exception management.',
    ],
  },
];

export const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const typingTexts = [
  'AI/ML Enthusiast',
  'Full Stack Developer',
  'Data Science Enthusiast',
  'Open Source Contributor',
  'Software Engineer',
];
