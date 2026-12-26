import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Github, Linkedin, Mail, Download, Code2, BrainCircuit, Database, Cpu, ExternalLink, Menu, X, MapPin, GraduationCap, BriefcaseBusiness, Sparkles } from "lucide-react";
import "./styles.css";

const profile = {
  name: "Abishek R",
  role: "AI & Software Developer",
  location: "Tamil Nadu, India",
  email: "YOUR_EMAIL@example.com",
  github: "https://github.com/ABISHEK-R05",
  linkedin: "YOUR_LINKEDIN_URL",
  resume: "/Abishek_R_Resume.pdf"
};

const projects = [
  {
    number: "01", title: "AI Classroom Assistant", type: "AI · RAG · Backend",
    description: "A classroom-scoped AI assistant that helps students learn from teacher-uploaded materials. Built a document and multimedia ingestion pipeline, vector retrieval, and grounded question-answering workflow.",
    stack: ["FastAPI", "Python", "Azure OpenAI", "Gemini", "Supabase", "RAG"],
    github: "https://github.com/ABISHEK-R05/AI-Classroom",
    featured: true
  },
  {
    number: "02", title: "Drowsiness Detection", type: "Computer Vision · Safety",
    description: "A computer-vision system that monitors facial and eye cues to identify possible driver drowsiness and trigger an audible alert when prolonged eye closure is detected.",
    stack: ["Python", "OpenCV", "Computer Vision", "Haar Cascades"],
    github: "https://github.com/ABISHEK-R05",
    featured: false
  },
  {
    number: "03", title: "HackRx LLM", type: "Generative AI · Retrieval",
    description: "A retrieval-augmented language model project developed for the HackRx challenge, focused on extracting relevant context and generating useful answers from supplied information.",
    stack: ["Python", "LLMs", "RAG", "Embeddings"],
    github: "https://github.com/ABISHEK-R05/HACKRX_LLM",
    featured: false
  }
];

const skills = [
  { icon: Code2, title: "Programming", items: "C++ · Python · Java · JavaScript" },
  { icon: BrainCircuit, title: "AI & Machine Learning", items: "Generative AI · RAG · NLP · Computer Vision" },
  { icon: Database, title: "Backend & Data", items: "FastAPI · Flask · SQL · Supabase" },
  { icon: Cpu, title: "Tools & Platforms", items: "Git · GitHub · OpenCV · Azure OpenAI" }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A.</span><span>ABISHEK<span className="muted">/PORTFOLIO</span></span></a>
      <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {["About","Skills","Projects","Experience","Contact"].map(x=><a key={x} href={`#${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>)}
        <a className="nav-cta" href={profile.resume} download>Resume <Download size={14}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> OPEN TO OPPORTUNITIES <span className="eyebrow-line"/></div>
          <h1>Building useful<br/><span className="gradient-text">AI-powered</span><br/>experiences.</h1>
          <p className="hero-sub">Hey, I'm <strong>Abishek R</strong> — an AI & Data Science graduate who enjoys building intelligent applications, backend systems, and practical solutions to real-world problems.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="#contact">Get in touch <Mail size={16}/></a>
          </div>
          <div className="hero-meta"><span><MapPin size={14}/> {profile.location}</span><span className="meta-dot"/> <span>AI · Software · Data</span></div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="core-card">
            <div className="core-top"><span className="tiny-label">DEVELOPER PROFILE</span><span className="status-dot"/></div>
            <div className="avatar">AR<span className="avatar-glow"/></div>
            <div className="core-name">Abishek R</div><div className="core-role">AI & SOFTWARE DEVELOPER</div>
            <div className="core-divider"/>
            <div className="core-stats"><div><strong>03</strong><span>FEATURED PROJECTS</span></div><div><strong>AI/DS</strong><span>DOMAIN</span></div></div>
            <div className="code-lines"><span><i>const</i> focus = <b>"Build & Learn"</b>;</span><span><i>while</i> (curious) {'{'} keepBuilding(); {'}'}</span></div>
          </div>
          <div className="float-chip chip-ai"><BrainCircuit size={15}/> Generative AI</div>
          <div className="float-chip chip-code"><Code2 size={15}/> Problem solving</div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>
        <div className="section-heading-row"><h2>Curious by nature.<br/><span className="muted-heading">Builder by choice.</span></h2><p className="section-intro">I enjoy taking ideas from concept to implementation — especially where AI, data, and software engineering meet.</p></div>
        <div className="about-grid">
          <div className="about-card about-main"><Sparkles className="card-icon"/><h3>Turning ideas into working products.</h3><p>My focus is on developing practical AI applications and understanding the engineering behind them — from data processing and retrieval pipelines to APIs and user-facing experiences.</p><p>I value clear problem-solving, continuous learning, and building technology that is genuinely useful.</p></div>
          <div className="about-card education-card"><GraduationCap className="card-icon"/><span className="tiny-label">EDUCATION</span><h3>B.E. — Artificial Intelligence & Data Science</h3><p>Chennai Institute of Technology</p><div className="card-foot">Expected graduation · 2027</div></div>
          <div className="about-card focus-card"><BriefcaseBusiness className="card-icon"/><span className="tiny-label">CAREER FOCUS</span><h3>Software & AI roles</h3><p>Interested in opportunities across software development, AI/ML engineering, and backend development.</p><div className="card-foot">Open to entry-level opportunities</div></div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-kicker">02 / TOOLKIT</div><div className="section-heading-row"><h2>Skills & <span className="muted-heading">technologies.</span></h2><p className="section-intro">The tools I use to explore problems and build solutions.</p></div>
        <div className="skills-grid">{skills.map(({icon:Icon,title,items},i)=><div className="skill-card" key={title}><div className="skill-top"><span className="skill-number">0{i+1}</span><Icon size={21}/></div><h3>{title}</h3><p>{items}</p></div>)}</div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-kicker">03 / SELECTED WORK</div><div className="section-heading-row"><h2>Projects that turn<br/><span className="muted-heading">ideas into impact.</span></h2><p className="section-intro">A selection of projects exploring applied AI, retrieval systems, and computer vision.</p></div>
        <div className="projects-list">{projects.map(p=><article className={`project-card ${p.featured ? "project-featured" : ""}`} key={p.number}>
          <div className="project-number">{p.number}</div><div className="project-content"><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></div>
          <a className="project-link" href={p.github} target="_blank" rel="noreferrer" aria-label={`View ${p.title} on GitHub`}><ArrowUpRight size={21}/></a>
        </article>)}</div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-kicker">04 / EXPERIENCE</div><div className="section-heading-row"><h2>Learning through<br/><span className="muted-heading">real-world work.</span></h2><p className="section-intro">Applying technical skills beyond the classroom.</p></div>
        <div className="timeline"><div className="timeline-marker"/><div><div className="timeline-date">NOV 2024 — DEC 2024</div><h3>Web Development Intern</h3><div className="timeline-org">NLC India · Internship</div><p>Worked on a dashboard using HTML, CSS, JavaScript, and Flask, with database-driven KPI reporting and data presentation.</p><div className="tags"><span>HTML/CSS</span><span>JavaScript</span><span>Flask</span><span>Database</span></div></div></div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-kicker">05 / CONTACT</div><div className="contact-panel"><div><div className="eyebrow"><span className="pulse"/> LET'S CONNECT</div><h2>Have an opportunity<br/>or an idea? <span className="gradient-text">Let's talk.</span></h2><p>I'm interested in connecting with teams working on software, AI, and data-driven products.</p></div><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail/> <span>Email me</span><ArrowUpRight/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github/> <span>GitHub</span><ArrowUpRight/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> <span>LinkedIn</span><ArrowUpRight/></a></div></div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">A.</span><span>ABISHEK<span className="muted">/PORTFOLIO</span></span></a><span>Designed & built with intention.</span><span>© {new Date().getFullYear()} Abishek R</span></footer>
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
