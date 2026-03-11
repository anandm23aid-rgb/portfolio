export const personalInfo = {
  name: "ANAND M",
  title: "AI Developer & Full Stack Developer",
  tagline: "Building intelligent systems that bridge creativity and code.",
  email: "anandm@example.com",
  github: "https://github.com/anandm",
  linkedin: "https://linkedin.com/in/anandm",
  twitter: "https://twitter.com/anandm",
  location: "India",
  resumeLink: "#",
};

export const stats = [
  { value: 3, label: "Years Experience", suffix: "+" },
  { value: 20, label: "Projects Completed", suffix: "+" },
  { value: 10, label: "Technologies Mastered", suffix: "+" },
  { value: 5, label: "Happy Clients", suffix: "+" },
];

export const skills = {
  Frontend: [
    { name: "React.js", level: 92, icon: "SiReact" },
    { name: "Next.js", level: 85, icon: "SiNextdotjs" },
    { name: "TypeScript", level: 80, icon: "SiTypescript" },
    { name: "Tailwind CSS", level: 95, icon: "SiTailwindcss" },
    { name: "Framer Motion", level: 78, icon: "SiFramer" },
  ],
  Backend: [
    { name: "Node.js", level: 85, icon: "SiNodedotjs" },
    { name: "Python", level: 92, icon: "SiPython" },
    { name: "FastAPI", level: 80, icon: "SiFastapi" },
    { name: "PostgreSQL", level: 78, icon: "SiPostgresql" },
    { name: "MongoDB", level: 75, icon: "SiMongodb" },
  ],
  "AI / ML": [
    { name: "TensorFlow", level: 80, icon: "SiTensorflow" },
    { name: "PyTorch", level: 75, icon: "SiPytorch" },
    { name: "Scikit-learn", level: 85, icon: "SiScikitlearn" },
    { name: "LangChain", level: 82, icon: "SiOpenai" },
    { name: "Hugging Face", level: 78, icon: "SiHuggingface" },
  ],
  Tools: [
    { name: "Git & GitHub", level: 95, icon: "SiGit" },
    { name: "Docker", level: 75, icon: "SiDocker" },
    { name: "AWS", level: 70, icon: "SiAmazon" },
    { name: "VS Code", level: 98, icon: "SiVisualstudiocode" },
    { name: "Linux", level: 80, icon: "SiLinux" },
  ],
};

export const projects = [
  {
    title: "AI Chat Assistant",
    description:
      "A production-ready AI chat platform powered by LLMs with real-time streaming, conversation memory, and multi-model support including GPT-4 and Claude.",
    image: null,
    tech: ["React", "FastAPI", "LangChain", "OpenAI", "PostgreSQL", "WebSocket"],
    github: "https://github.com/anandm/ai-chat-assistant",
    demo: "#",
    category: "AI / ML",
    featured: true,
  },
  {
    title: "Full Stack E-Commerce",
    description:
      "A scalable e-commerce platform with product management, cart, Stripe payments, admin dashboard, and real-time inventory updates.",
    image: null,
    tech: ["Next.js", "Node.js", "MongoDB", "Stripe", "Redis", "Tailwind CSS"],
    github: "https://github.com/anandm/ecommerce",
    demo: "#",
    category: "Full Stack",
    featured: true,
  },
  {
    title: "ML Sentiment Analyzer",
    description:
      "End-to-end NLP pipeline that classifies sentiment from social media posts with 94% accuracy, backed by a fine-tuned BERT model and REST API.",
    image: null,
    tech: ["Python", "PyTorch", "HuggingFace", "FastAPI", "React", "Docker"],
    github: "https://github.com/anandm/sentiment-analyzer",
    demo: "#",
    category: "AI / ML",
    featured: true,
  },
  {
    title: "DevOps Dashboard",
    description:
      "Real-time monitoring dashboard for cloud infrastructure with live metrics, alerting, log aggregation, and Kubernetes cluster visualization.",
    image: null,
    tech: ["React", "TypeScript", "Node.js", "AWS", "Grafana", "Docker"],
    github: "https://github.com/anandm/devops-dashboard",
    demo: "#",
    category: "Full Stack",
    featured: false,
  },
  {
    title: "Image Generation Studio",
    description:
      "Browser-based generative AI studio using Stable Diffusion with custom prompt engineering, style controls, and batch generation capabilities.",
    image: null,
    tech: ["Python", "Stable Diffusion", "React", "FastAPI", "AWS S3"],
    github: "https://github.com/anandm/image-gen",
    demo: "#",
    category: "AI / ML",
    featured: false,
  },
  {
    title: "Real-Time Code Collab",
    description:
      "Collaborative code editor with real-time multi-user editing, syntax highlighting for 50+ languages, video chat, and execution sandbox.",
    image: null,
    tech: ["React", "Socket.io", "Monaco Editor", "Node.js", "WebRTC"],
    github: "https://github.com/anandm/code-collab",
    demo: "#",
    category: "Full Stack",
    featured: false,
  },
];

export const experience = [
  {
    type: "work",
    title: "AI/ML Developer Intern",
    company: "TechSpire Labs",
    duration: "Jan 2024 – Jun 2024",
    description:
      "Developed production ML pipelines for NLP tasks, improving model inference speed by 40%. Built and deployed a RAG-based document Q&A system used by 500+ daily users.",
    skills: ["Python", "LangChain", "FastAPI", "AWS"],
  },
  {
    type: "work",
    title: "Full Stack Developer Intern",
    company: "InnovateSoft Pvt. Ltd.",
    duration: "Jul 2023 – Dec 2023",
    description:
      "Built scalable React + Node.js applications; led migration from REST to GraphQL, reducing API response time by 35%. Mentored 2 junior developers.",
    skills: ["React", "Node.js", "GraphQL", "PostgreSQL"],
  },
  {
    type: "cert",
    title: "AWS Certified Developer – Associate",
    company: "Amazon Web Services",
    duration: "2024",
    description:
      "Certified in AWS services including EC2, Lambda, S3, DynamoDB, and CloudFormation for building and deploying scalable cloud applications.",
    skills: ["AWS", "Cloud", "DevOps"],
  },
  {
    type: "cert",
    title: "Deep Learning Specialization",
    company: "DeepLearning.AI (Coursera)",
    duration: "2023",
    description:
      "Completed 5-course specialization covering neural networks, CNNs, RNNs, LSTMs, and transformers under Andrew Ng.",
    skills: ["Deep Learning", "TensorFlow", "Python"],
  },
  {
    type: "achievement",
    title: "Hackathon Winner – AI Innovation Track",
    company: "HackIndia 2024",
    duration: "2024",
    description:
      "1st place among 200+ teams for building an AI-powered accessibility tool that converts speech to structured data in real time.",
    skills: ["AI", "Team Leadership", "Innovation"],
  },
  {
    type: "achievement",
    title: "Open Source Contributor",
    company: "LangChain & Hugging Face",
    duration: "2023 – Present",
    description:
      "Contributed 15+ merged PRs to popular open-source AI projects with 10k+ GitHub stars combined.",
    skills: ["Open Source", "Python", "AI"],
  },
];

export const services = [
  {
    icon: "FaCode",
    title: "Full Stack Development",
    description:
      "End-to-end web application development using React, Next.js, Node.js, and modern cloud infrastructure. From MVP to production-ready systems.",
    features: ["React / Next.js", "REST & GraphQL APIs", "Database Design", "Cloud Deployment"],
    color: "purple",
  },
  {
    icon: "FaRobot",
    title: "AI / ML Solutions",
    description:
      "Custom AI models, NLP pipelines, computer vision systems, and LLM integrations. Turning data into intelligent, scalable solutions.",
    features: ["LLM Integration", "Model Fine-tuning", "RAG Pipelines", "Computer Vision"],
    color: "cyan",
  },
  {
    icon: "FaPalette",
    title: "UI / UX Development",
    description:
      "Beautiful, responsive, and accessible interfaces with smooth animations and pixel-perfect execution. Design systems that scale.",
    features: ["Figma to Code", "Framer Motion", "Design Systems", "Accessibility"],
    color: "pink",
  },
];
