export type Project = {
  id: string;
  title: string;
  badge: string;
  thumb: string;
  img:string;
  tags: string[];
  shortDesc: string;
  subLabel: string;
  fullDesc: string;
  features: string[];
  tech: string[];
  liveLink: string;
  githubLink: string;
};

export const projects: Project[] = [
  {
    id: "docchat",
    title: "// _DocChat",
    badge: "AI",
    thumb: "radial-gradient(circle at 60% 30%, #ffb347, #241005 75%)",
    img:"docchat.png",
    tags: ["next", "ai", "supabase"],
    shortDesc:
      "A privacy-first RAG document assistant — upload PDFs and have a real conversation with them, powered by Cohere embeddings and Supabase pgvector.",
    subLabel: "RAG document assistant · Next.js, Supabase pgvector, Cohere",
    fullDesc:
      "DocChat lets you upload PDFs and ask questions grounded in the actual document. Content is chunked, embedded with Cohere, and stored in Supabase pgvector for retrieval, with per-document chat history so follow-up questions work across multiple files without losing context.",
    features: [
      "Multi-document support, each with its own chat history",
      "RAG pipeline — chunk, embed, retrieve, answer, grounded in the source document",
      "Fixed a retrieval accuracy bug by separating document vs. query embedding calls (input_type asymmetry) — improved answer relevance",
      "Delete and clear controls to manage documents and reset conversations",
      "Upload validation — PDF-only, size limits, clear error handling",
    ],
    tech: ["Next.js", "TypeScript", "Cohere API", "Supabase pgvector", "Tailwind CSS"],
    liveLink: "https://doc-chat-phi-eosin.vercel.app",
    githubLink: "https://github.com/mituBarua/docChat",
  },
  {
    id: "aiinsect",
    title: "// _AIInsight",
    badge: "N",
    thumb: "radial-gradient(circle at 40% 40%, #c1622f, #2a170c 70%)",
    img:"aiinsight.png",
    tags: ["react", "next", "ai", "supabase"],
    shortDesc:
      "An AI-powered business dashboard built with Next.js, Supabase, Cohere and Recharts — turns raw business data into plain-language insights.",
    subLabel: "AI business dashboard · Next.js, Supabase, Cohere",
    fullDesc:
      "AIInsect connects to a business's existing data and uses Cohere's language models to turn raw numbers into plain-language insights and recommendations, so non-technical users can understand what's happening without digging through spreadsheets.",
    features: [
      "Natural-language querying of business data via Cohere API",
      "Interactive charts and dashboards built with Recharts",
      "Supabase backend for auth, data storage and real-time updates",
      "Responsive dashboard layout with dark/light themes",
      "Role-based access for team members",
    ],
    tech: ["Next.js", "React", "Supabase", "Cohere API", "Recharts", "Tailwind CSS"],
    liveLink: "https://aiinsight-dashboard-43lp.vercel.app/login",
    githubLink: "https://github.com/mituBarua/aiinsight-dashboard",
  },
  {
    id: "saas-landing",
    title: "// _SaaS Landing Page",
    badge: "T",
    thumb: "linear-gradient(135deg,#f0a44c,#1a1109)",
    img: "saas.png",
    tags: ["react", "tailwind"],
    shortDesc:
      "A conversion-focused SaaS landing page template built with React and Tailwind CSS, fully responsive with reusable sections.",
    subLabel: "SaaS landing page template · React, Tailwind CSS",
    fullDesc:
      "A reusable landing page system for SaaS products — built to be dropped into new projects and customized quickly, with sections designed around conversion best practices.",
    features: [
      "Modular, reusable section components (hero, pricing, FAQ, testimonials)",
      "Fully responsive across mobile, tablet and desktop",
      "Smooth scroll-triggered animations",
      "Accessible markup with keyboard navigation support",
      "Easy theming via Tailwind config",
    ],
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    liveLink: "https://sass-landing-cyan.vercel.app/",
    githubLink: "https://github.com/mituBarua/sass-landing",
  },
  {
    id: "resume-reviewer",
    title: "// _AI Resume Reviewer",
    badge: "AI",
    thumb: "linear-gradient(135deg,#ffc46b,#c1622f)",
    img: "resume.png",
    tags: ["react", "ai", "next"],
    shortDesc:
      "An AI resume reviewer that gives instant, structured feedback using Cohere, built with Next.js and a clean upload-and-review flow.",
    subLabel: "AI resume reviewer · Next.js, Cohere API",
    fullDesc:
      "Upload a resume and get instant, structured feedback — strengths, gaps, and specific line-by-line suggestions — powered by Cohere, wrapped in a simple upload-and-review flow.",
    features: [
      "PDF/DOCX resume parsing and text extraction",
      "Structured AI feedback: strengths, weaknesses, suggestions",
      "Section-by-section scoring (experience, skills, formatting)",
      "Downloadable feedback report",
      "Clean, distraction-free upload flow",
    ],
    tech: [ "React", "Cohere API", "TypeScript"],
    liveLink: "https://ai-resume-checker-blond.vercel.app/",
    githubLink: "https://github.com/mituBarua/AiResumeChecker",
  },
];

export const techFilters = [
  { tag: "react", label: "React", badge: "R" },
  { tag: "next", label: "Next.js", badge: "N" },
  { tag: "ai", label: "Cohere / OpenAI", badge: "AI" },
  { tag: "tailwind", label: "Tailwind", badge: "T" },
  { tag: "supabase", label: "Supabase", badge: "S" },
];