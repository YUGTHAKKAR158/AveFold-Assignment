export const profile = {
  name: "Yug Thakkar",
  role: "AI / Full-Stack Engineer",
  bio: "Curious about AI, passionate about building products, and always exploring better ways to solve real-world problems.",
  availability: "Available for work",
  email: "yugrthakkar5@gmail.com",
  linkedin: "https://www.linkedin.com/in/yug-thakkar-bb2bb0288/",
  github: "https://github.com/YUGTHAKKAR158",
};

export const repositories = {
  devPilot: {
    url: "https://github.com/YUGTHAKKAR158/DevPilot-AI",
    visibility: "public",
  },
  smartExpense: {
    url: "https://github.com/YUGTHAKKAR158/SmartExpense",
    visibility: "public",
  },
  convorix: {
    url: null,
    visibility: "private",
  },
  infantCry: {
    url: null,
    visibility: "private",
  },
};

export type ProjectID = keyof typeof repositories;
export const projects = {
  smartExpense: {
    title: "Smart Expense Intelligence Platform",
    desc: "A full-stack expense management platform featuring interactive analytics, expense tracking, group bill splitting and financial insights.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  devPilot: {
    title: "DevPilot AI",
    desc: "An AI-powered development assistant that helps developers understand codebases, search repositories and generate context-aware answers.",
    tags: ["Python", "FastAPI", "LangGraph", "RAG"],
  },
  convorix: {
    title: "Convorix",
    desc: "An AI-powered WhatsApp Business Intelligence platform featuring automated message classification, opportunity scoring, real-time analytics and AI-assisted business workflows.",
    tags: ["TypeScript", "NestJS", "React.js", "WebSockets"],
  },
  infantCry: {
    title: "Infant Cry Classification System",
    desc: "A machine learning application that analyses infant cry audio using signal processing and deep learning techniques to classify different cry categories.",
    tags: ["Python", "TensorFlow", "CNN", "MFCC"],
  },
};
export const portfolio: ProjectID[] = ["devPilot", "smartExpense", "infantCry"];
export type Skill = {
  name: string;
  id: ProjectID;
  exp: string;
  desc?: string;
  tags?: string[];
};
export const skills: Skill[] = [
  {
    name: "React.js",
    id: "smartExpense",
    exp: "I use React.js to build responsive, component-based web applications with interactive dashboards, reusable UI components and seamless API integration.",
    desc: "A full-stack expense management platform featuring interactive dashboards, expense tracking, financial analytics and group bill splitting.",
    tags: ["React.js", "Tailwind CSS", "Chart.js", "REST APIs"],
  },
  {
    name: "Python",
    id: "devPilot",
    exp: "I use Python to develop AI-powered applications, REST APIs, machine learning solutions and intelligent automation workflows.",
    desc: "An AI-powered codebase assistant built using FastAPI, LangGraph and Retrieval-Augmented Generation (RAG) to help developers understand and explore software repositories.",
    tags: ["Python", "FastAPI", "LangGraph", "RAG"],
  },
  {
    name: "Node.js",
    id: "smartExpense",
    exp: "I use Node.js to build backend applications, REST APIs, authentication systems and database-driven services for full-stack applications.",
    desc: "An expense management platform with backend services for authentication, expense tracking, group management, bill splitting and financial analytics.",
    tags: ["Node.js", "Express.js", "MongoDB", "JWT"],
  },
  {
    name: "TypeScript",
    id: "convorix",
    exp: "I use TypeScript to develop type-safe, maintainable full-stack applications with structured APIs, reusable components and reliable business logic.",
  },
  {
    name: "LangGraph",
    id: "devPilot",
    exp: "I use LangGraph to build stateful AI agents, multi-step reasoning workflows and orchestration pipelines for LLM-powered applications.",
    desc: "An AI-powered development assistant that uses agent-based workflows and retrieval-augmented generation to provide context-aware answers about software codebases.",
    tags: ["LangGraph", "Python", "FastAPI", "LLMs", "RAG"],
  },
];

export const experience = {
  role: "Software Development Intern",
  company: "Metaqualt Software Pvt. Ltd.",
  dates: "May–July 2026",
  summary:
    "Developed AI-powered business intelligence features, integrated LLMs and CRM workflows, and contributed to full-stack applications and open-source scheduling software.",
  tags: ["React.js", "NestJS", "TypeScript", "LLMs", "WebSockets"],
};
