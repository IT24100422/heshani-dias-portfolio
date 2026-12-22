
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  name: 'Heshani Dias',
  wordmark: 'HESHANI DIAS',
  role: 'AI/ML Undergraduate',
  tagline: 'Building intelligent solutions for a smarter tomorrow.',
  location: 'SLIIT · SRI LANKA',
  motto: 'Dream. Build. Innovate.',
  email: 'heshanidias2003@gmail.com',
  linkedin: 'https://www.linkedin.com/in/2003-heshani-dias',
  github: 'https://github.com/IT24100422',
  cv: asset('Heshani_Dias_CV.pdf'),
};

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const technicalAreas = [
  'AI/ML Engineering',
  'Generative AI',
  'Data Engineering',
  'Data Science',
  'Data Analytics',
  'Software Engineering',
  'Full-Stack Engineering',
  'Cloud Engineering',
];

export const about = {
  headline: 'A curious mind, building a better tomorrow.',
  intro:
    'Third-year BSc (Hons) Information Technology undergraduate specializing in Artificial Intelligence at SLIIT, with practical experience in developing AI-powered applications and data-driven solutions through academic projects and research. Seeking a six-month internship in AI/ML Engineering, Data Analytics, Data Engineering, or Software Engineering to apply technical knowledge, contribute to innovative solutions, and gain industry experience.',
  body: 'I love exploring AI, developing innovative projects, and learning something new every day.',
};

export const personalityTraits = [
  {
    id: 'curious',
    title: 'Curious',
    description: 'Always exploring new ideas and possibilities.',
    icon: 'compass',
  },
  {
    id: 'innovative',
    title: 'Innovative',
    description: 'Enjoys finding creative approaches to challenges.',
    icon: 'lightbulb',
  },
  {
    id: 'analytical',
    title: 'Analytical',
    description: 'Enjoys understanding and solving complex problems.',
    icon: 'barChart',
  },
  {
    id: 'growth-oriented',
    title: 'Growth-Oriented',
    description: 'Always looking for opportunities to learn.',
    icon: 'trendingUp',
  },
  {
    id: 'explorative',
    title: 'Explorative',
    description: 'Interested in discovering new technologies and perspectives.',
    icon: 'globe',
  },
  {
    id: 'purpose-driven',
    title: 'Purpose-Driven',
    description: 'Interested in creating solutions with practical value.',
    icon: 'target',
  },
];

export const education = [
  {
    period: '2024 — Expected 2028',
    status: 'Present',
    title: 'BSc (Hons) in Information Technology Specializing in Artificial Intelligence',
    place: 'Sri Lanka Institute of Information Technology (SLIIT)',
  },
  {
    period: '2021 — 2023',
    status: 'Completed',
    title: 'GCE Advanced Level – Physical Science Stream',
    place: 'Good Shepherd Convent, Nuwara Eliya',
  },
  {
    period: '2019 — 2020',
    status: 'Completed',
    title: 'GCE Ordinary Level – Secondary Education',
    place: 'Good Shepherd Convent, Nuwara Eliya',
  },
];

export const skills = [
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    icon: 'sparkle',
    tech: [
      'Machine Learning (ML)',
      'Deep Learning',
      'Natural Language Processing (NLP)',
      'Generative AI',
      'Large Language Models (LLMs)',
      'AI Agents',
      'Retrieval-Augmented Generation (RAG)',
      'Prompt Engineering',
      'Text and Image Embeddings',
      'Semantic Search',
      'Vector Search',
      'Classification',
      'Regression',
      'Model Training and Evaluation',
      'TensorFlow',
      'Keras',
      'Scikit-learn',
      'XGBoost',
    ],
  },
  {
    id: 'programming',
    name: 'Programming Languages',
    icon: 'code',
    tech: ['Python', 'Java', 'JavaScript', 'C#'],
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering & Analytics',
    icon: 'layers',
    tech: [
      'ETL',
      'Data Pipelines',
      'Data Cleaning',
      'Data Preprocessing',
      'Data Transformation',
      'Data Validation',
      'Exploratory Data Analysis (EDA)',
      'Statistical Analysis',
      'Data Visualization',
      'Pandas',
      'NumPy',
      'Matplotlib',
    ],
  },
  {
    id: 'databases',
    name: 'Databases & Query Languages',
    icon: 'database',
    tech: [
      'SQL',
      'PostgreSQL',
      'Microsoft SQL Server',
      'MongoDB',
      'Supabase',
      'pgvector',
      'Relational Database Design',
    ],
  },
  {
    id: 'backend',
    name: 'Backend & API Development',
    icon: 'server',
    tech: [
      'FastAPI',
      'Spring Boot',
      'Node.js',
      'Express.js',
      'ASP.NET Core',
      'RESTful API Development',
      'API Integration',
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend Development',
    icon: 'monitor',
    tech: ['React.js', 'React Native', 'HTML5', 'CSS3'],
  },
  {
    id: 'tools',
    name: 'Development Tools & Platforms',
    icon: 'wrench',
    tech: [
      'Git',
      'GitHub',
      'Postman',
      'Visual Studio Code',
      'Jupyter Notebook',
      'Streamlit',
      'Vercel',
      'Railway',
      'Linux',
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    icon: 'cloud',
    tech: [
      'EC2',
      'S3',
      'IAM',
      'Cloud Infrastructure',
      'Cloud Security',
      'Pricing',
    ],
  },
  {
    id: 'se',
    name: 'Software Engineering & QA',
    icon: 'shield',
    tech: [
      'Object-Oriented Programming (OOP)',
      'Software Development Life Cycle (SDLC)',
      'Unit Testing',
      'API Testing',
      'Software Testing',
      'Requirements Analysis',
      'Technical Documentation',
    ],
  },
  {
    id: 'responsible-ai',
    name: 'Responsible AI',
    icon: 'scale',
    tech: [
      'AI Fairness',
      'Bias Mitigation',
      'Fairness Evaluation',
      'AI Output Evaluation',
      'Hallucination Assessment',
      'Model Validation',
    ],
  },
];

export const projects = [
  {
    id: 'raglens',
    repo: 'https://github.com/IT24100422/RAGLens',
    name: 'RAGLens',
    tagline: 'RAG Evaluation Framework',
    visual: 'image',
    image: asset('assets/projects/raglens.jpg'),
    meta: 'Python · NLP · RAG',
    description:
      'Collaborated as part of a team to develop a full-stack campus item-recovery platform that helps identify potentially matching lost and found reports through text and image-based semantic matching. Contributed to integrating backend services with PostgreSQL and pgvector to store report information and perform vector similarity searches, enabling more intelligent item discovery than simple keyword matching.',
    tech: ['Python', 'NLP', 'Text Embeddings', 'RAG', 'Data Evaluation'],
    link: null,
  },
  {
    id: 'lost-found',
    repo: 'https://github.com/nuwandh/Lost_n_Found.git',
    name: 'AI-Powered Lost and Found System',
    cardName: 'Lost & Found',
    tagline: 'Semantic item recovery',
    visual: 'image',
    image: asset('assets/projects/lostfound.jpg'),
    meta: 'FastAPI · pgvector',
    description:
      'Developed a full-stack campus item-recovery platform that helps identify potentially matching lost and found reports through text and image-based semantic matching. Integrated backend services with PostgreSQL and pgvector to store report information and perform vector similarity searches, supporting more intelligent item discovery than simple keyword matching.',
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Spring Boot', 'React'],
    link: null,
  },
  {
    id: 'mediroute',
    repo: 'https://github.com/IT24100422/MediRoute-AI',
    name: 'MediRoute AI',
    tagline: 'Healthcare navigation & booking',
    visual: 'image',
    image: asset('assets/projects/mediroute.jpg'),
    meta: 'NLP · MERN · In Progress',
    status: 'In Progress',
    description:
      'Developing an AI-powered healthcare navigation platform designed to simplify the process of finding appropriate medical care. The system uses Natural Language Processing to interpret user-described symptoms and recommend relevant medical specialties. It also supports doctor discovery and appointment booking, bringing symptom-based navigation and healthcare access together in one platform.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'NLP'],
    link: null,
  },
  {
    id: 'fixflow',
    repo: 'https://github.com/IT24103258/SEF_KDY_AI_07',
    name: 'FixFlow AI',
    tagline: 'Maintenance request management',
    visual: 'image',
    image: asset('assets/projects/fixflow.jpg'),
    meta: 'ASP.NET Core · Agentic AI',
    description:
      'Developed a full-stack maintenance management system that integrates data-driven request assessment and an agentic AI workflow. The platform supports maintenance request classification, risk assessment, technician matching and scheduling. Contributed to API-based integration and relational database-driven functionality across the application.',
    tech: ['ASP.NET Core', 'PostgreSQL', 'React', 'Flutter', 'Agentic AI'],
    link: null,
  },
  {
    id: 'quickbite',
    repo: 'https://github.com/kmpasindusudesh/QuickBite-App',
    name: 'QuickBite',
    tagline: 'Food delivery application',
    visual: 'image',
    image: asset('assets/projects/quickbite.jpg'),
    meta: 'React Native · Node.js',
    description:
      "Collaborated as part of a team to design and develop a Food Management module for a food delivery mobile application. The module supports food catalog administration and customer-facing food browsing, contributing to the application's overall functionality.",
    tech: ['React Native', 'Node.js', 'Express.js', 'MongoDB'],
    link: null,
  },
  {
    id: 'boat-safari',
    name: 'Boat Safari',
    tagline: 'Trip management system',
    visual: 'image',
    image: asset('assets/projects/boatsafari.jpg'),
    meta: 'Java · SQL Server',
    description:
      'Developed a web-based management system for handling boat safari operations. The application supports boat bookings, trip scheduling, staff management and administrative reporting, helping organize essential operational activities in one system.',
    tech: ['Java', 'HTML', 'CSS', 'JavaScript', 'Microsoft SQL Server', 'Git'],
    link: null,
  },
  {
    id: 'learnhub',
    name: 'LearnHub',
    tagline: 'AI course recommendations',
    visual: 'image',
    image: asset('assets/projects/learnhub.jpg'),
    meta: 'React · RAG · Ollama',
    description:
      'Developed an AI-powered course recommendation platform that helps learners discover relevant online courses using natural-language search and filtering by category, difficulty level and price. Integrated TF-IDF similarity retrieval with Retrieval-Augmented Generation backed by PostgreSQL and a locally hosted Qwen2.5 LLM via Ollama to deliver grounded recommendations and relevance explanations.',
    tech: [
      'React',
      'JavaScript',
      'Node.js',
      'Express.js',
      'Python',
      'Flask',
      'PostgreSQL',
      'TF-IDF',
      'RAG',
      'Ollama',
      'Qwen2.5 (1.5B)',
    ],
    repo: 'https://github.com/IT24100422/learnhub-ai',
    link: null,
  },
  {
    id: 'toy-store',
    name: 'Online Toy Store',
    tagline: 'E-commerce web application',
    visual: 'image',
    image: asset('assets/projects/toystore.jpg'),
    meta: 'Java · JSP · Maven',
    description:
      'Developed an e-commerce web application designed to provide customers with a convenient platform for browsing and purchasing toys online. Implemented product management functionality, customer-facing browsing interfaces and end-to-end online shopping workflows using Java, JSP, Servlets and JSTL.',
    tech: ['Java', 'JSP', 'Servlets', 'JSTL', 'Maven', 'Tailwind CSS'],
    repo: 'https://github.com/IT24100403/OnlineToyStore.git',
    link: null,
  },
];

export const research = [
  {
    id: 'mental-health',
    title: 'Impact of AI Chatbot Usage on Mental Help-Seeking Behavior Among Undergraduates at SLIIT Kandy',
    short: 'AI Chatbot Usage & Mental Help-Seeking',
    blurb: 'How AI chatbot use relates to mental health help-seeking among SLIIT Kandy undergraduates.',
    role: 'Co-author',
    event: 'DTechBiz 2026, SLIIT Kandy',
    recognition: 'Best Paper Award',
    description:
      'A co-authored study presented at DTechBiz 2026, examining the relationship between AI chatbot usage and mental health help-seeking behavior among undergraduates at SLIIT Kandy.',
  },
  {
    id: 'lost-found-research',
    title: 'Lost and Found Management System Using Sigmoid Loss for Language Image Pre-Training Algorithm and Logistic Regression Re-Ranking',
    short: 'Lost & Found with SigLIP Re-Ranking',
    blurb: 'A SigLIP-based matching system refined with logistic regression re-ranking.',
    role: 'Co-author',
    event: 'DTechBiz 2026, SLIIT Kandy',
    recognition: null,
    description:
      'A co-authored research contribution on a lost and found management system that applies the Sigmoid Loss for Language Image Pre-Training (SigLIP) algorithm together with logistic regression re-ranking, presented at DTechBiz 2026.',
    certificate: asset('assets/certificates/lost-found-presentation.jpg'),
    certificateAlt:
      'DTechBiz 2026 presentation certificate for the Lost and Found Management System paper authored by Heshani Dias and co-authors',
  },
];

export const certifications = [
  {
    id: 'python',
    name: 'Python for Beginners',
    issuer: 'University of Moratuwa',
    status: 'Completed',
    kind: 'certification',
    images: [
      {
        src: asset('assets/certificates/python-for-beginners.jpg'),
        label: 'Certificate',
        alt: 'Python for Beginners certificate issued to Heshani Dias by the University of Moratuwa',
      },
    ],
  },
  {
    id: 'aiml',
    name: 'AI/ML Engineer — Stage 1 & 2',
    issuer: 'SLIIT',
    status: 'Completed',
    kind: 'certification',
    images: [
      {
        src: asset('assets/certificates/ai-ml-engineer-stage-1.jpg'),
        label: 'Stage 1',
        alt: 'SLIIT AI/ML Engineer Stage 1 certificate of completion issued to Heshani Dias',
      },
      {
        src: asset('assets/certificates/ai-ml-engineer-stage-2.jpg'),
        label: 'Stage 2',
        alt: 'SLIIT AI/ML Engineer Stage 2 certificate of completion issued to Heshani Dias',
      },
    ],
  },
  {
    id: 'cisco',
    name: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    status: 'In Progress',
    kind: 'certification',
    images: [],
  },
  {
    id: 'azure',
    name: 'Azure AI Fundamentals Learning Path',
    issuer: 'Microsoft Learn',
    status: 'In Progress',
    kind: 'certification',
    images: [],
  },
  {
    id: 'aws',
    name: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services',
    status: 'In Progress',
    kind: 'certification',
    images: [],
  },
  {
    id: 'best-paper',
    name: 'Best Paper Award',
    issuer: 'DTechBiz 2026',
    status: 'Award',
    kind: 'award',
    images: [
      {
        src: asset('assets/certificates/best-paper-award.jpg'),
        label: 'Award certificate',
        alt: 'DTechBiz 2026 Best Paper Award certificate presented to Heshani Dias for AI chatbot mental health help-seeking research',
      },
    ],
  },
];
