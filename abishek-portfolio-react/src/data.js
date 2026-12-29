// Edit this file to update portfolio links, details, and skills.
// Use the actual hosted URL for each project's liveUrl (not its GitHub URL).
export const profile = {
  name: 'Abishek R',
  role: 'AI & Software Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'abishekr.aids2023@citchennai.net',
  github: 'https://github.com/ABISHEK-R05',
  linkedin: '', // Add your public LinkedIn profile URL when available.
  leetcode: 'https://leetcode.com/u/ABISHEK_R_05/',
  resume: `${import.meta.env.BASE_URL}Abishek_R_Resume.pdf`,
  leetcodeStats: { solved: '400+', rating: '1607', contests: '69' },
};

export const projects = [
  {
    id: 'ai-classroom', title: 'AI Classroom Assistant', type: 'Generative AI · RAG · Education',
    status: 'In development', featured: true,
    description: 'A private, classroom-scoped learning assistant that answers students’ questions using teacher-uploaded course material. It combines a modular backend, secure classroom access and retrieval-augmented generation to deliver grounded, source-aware responses.',
    features: [
      'Processes PDFs, documents, images and videos into searchable learning content with asynchronous ingestion.',
      'Retrieves relevant material from class-specific vector search and generates contextual answers using Gemini.',
      'Supports authenticated teacher and student workflows, classroom management and source citations.'
    ],
    stack: ['Python', 'FastAPI', 'Gemini', 'Azure AI', 'LangChain', 'Supabase', 'RAG'],
    github: 'https://github.com/ABISHEK-R05/AI-Classroom',
    liveUrl: '',
  },
  {
    id: 'drowsiness-detection', title: 'Drowsiness Detection', type: 'Computer Vision · Real-time Safety',
    description: 'A CPU-friendly driver-monitoring prototype that uses a webcam to identify facial and eye cues associated with drowsiness and trigger an audible warning.',
    features: [
      'Detects faces and eyes frame by frame with OpenCV Haar Cascade classifiers.',
      'Tracks consecutive frames with undetected eyes and generates a timely audio alert.',
      'Displays real-time detection and frame-rate feedback; designed as a local webcam application.'
    ],
    stack: ['Python', 'OpenCV', 'Haar Cascades', 'Computer Vision'],
    github: 'https://github.com/ABISHEK-R05/Drowsiness-detection',
    liveUrl: 'https://drowsiness-detection-web-demo.vercel.app/',
  },
  {
    id: 'hackrx-llm', title: 'HackRx LLM', type: 'Generative AI · Data Querying',
    description: 'A natural-language question-answering API for a structured books dataset, developed for the HackRx challenge. The system translates questions into data queries and summarizes retrieved results in plain language.',
    features: [
      'Uses the books dataset schema to generate relevant pandas queries from natural-language questions.',
      'Executes data queries through a controlled execution workflow and formats results for an LLM.',
      'Exposes a FastAPI endpoint returning structured JSON responses and metadata.'
    ],
    stack: ['Python', 'FastAPI', 'Pandas', 'LLMs', 'Gemini'],
    github: 'https://github.com/ABISHEK-R05/HACKRX_LLM',
    liveUrl: '',
  },
  {
    id: 'doctalk', title: 'DocTalk AI', type: 'Hybrid RAG · Graph AI · Agents',
    description: 'A multi-document Q&A agent that helps users ask complex questions across uploaded files. It combines semantic search, knowledge-graph retrieval, and connected AI tools for contextual answers.',
    features: [
      'Supports PDF, DOCX and TXT uploads, cross-document questions and entity relationship traversal.',
      'Combines dense retrieval (FAISS) and graph retrieval (Neo4j Aura), with reciprocal rank fusion (RRF) to rank results.',
      'Supports MCP tool connectivity, web search and a deeper reasoning mode for context enrichment.'
    ],
    stack: ['FastAPI', 'LangChain', 'GraphRAG', 'Neo4j Aura', 'FAISS', 'Sentence Transformers', 'MCP'],
    github: 'https://github.com/ABISHEK-R05/DocTalk',
    liveUrl: '',
  },
];

export const skillGroups = [
  { key: 'languages', title: 'Languages', items: ['C++', 'Python', 'Java', 'SQL'] },
  { key: 'frameworks', title: 'Web & Frameworks', items: ['HTML', 'CSS', 'FastAPI', 'Flask', 'LangChain'] },
  { key: 'ai', title: 'AI & Core Concepts', items: ['Data Structures & Algorithms', 'Machine Learning', 'Generative AI', 'RAG', 'Computer Vision'] },
  { key: 'tools', title: 'Tools & Platforms', items: ['Git', 'GitHub', 'Postman', 'Supabase', 'DevOps'] },
];
