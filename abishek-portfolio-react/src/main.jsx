import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Mail, Download, Code2, BrainCircuit, Database, Cpu, Menu, X, MapPin, GraduationCap, BriefcaseBusiness, Sparkles } from "lucide-react";
import "./styles.css";
import { profile, projects, skillGroups } from "./data.js";

const skillIcons = { languages: Code2, frameworks: Database, ai: BrainCircuit, tools: Cpu };

function FloatingChip({ kind, Icon, label, children }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const id = `chip-panel-${kind}`;
  const close = () => setIsOpen(false);
  return <div className={`chip-wrap chip-${kind}${isOpen ? " is-open" : ""}`}
      onPointerEnter={e => { if (e.pointerType === "mouse") setIsOpen(true); }}
      onPointerLeave={e => { if (e.pointerType === "mouse" && !e.currentTarget.contains(document.activeElement)) close(); }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={e => { if (e.key === "Escape") { close(); e.currentTarget.querySelector('button')?.focus(); } }}>
    <button type="button" className="float-chip" aria-expanded={isOpen} aria-controls={id}
      onClick={e => setIsOpen(v => e.nativeEvent.pointerType === "mouse" ? true : !v)}>
      <Icon size={15}/> {label} <ArrowUpRight className="chip-arrow" size={12}/>
    </button>
    <div className="chip-popup" id={id} hidden={!isOpen}>{children}</div>
  </div>;
}

function ProjectCard({ project: p }) {
  return <article id={p.id} className={`project-card ${p.featured ? "project-featured" : ""}`}>
    <div className="project-content">
      <div className="project-type">{p.type}</div>
      <div className="project-title-row"><h3>{p.title}</h3>{p.status && <span className="project-status"><span className="pulse"/>{p.status}</span>}</div>
      <p>{p.description}</p>
      <ul className="project-features">{p.features.map(item => <li key={item}>{item}</li>)}</ul>
      <div className="tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
      <div className="project-actions">
        <a className="project-button project-source" href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code on GitHub`}><Code2 size={16}/> GitHub <ArrowUpRight size={14}/></a>
        {p.liveUrl ? <a className="project-button project-demo" href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title} live project`}>Live project <ArrowUpRight size={15}/></a> : <span className="project-button project-unavailable" title="No public demo URL has been added yet">Live project — not linked yet</span>}
      </div>
    </div>
  </article>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A.</span><span>ABISHEK<span className="muted">/PORTFOLIO</span></span></a>
      <button className="mobile-menu" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {["About","Skills","Projects","Experience","Contact"].map(x=><a key={x} href={`#${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>)}
        <a className="nav-cta" href={profile.resume} download="Abishek_R_Resume.pdf">Resume <Download size={14}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> OPEN TO OPPORTUNITIES <span className="eyebrow-line"/></div>
          <h1>Building useful<br/><span className="gradient-text">AI-powered</span><br/>experiences.</h1>
          <p className="hero-sub">Hey, I'm <strong>Abishek R</strong> — a final-year B.Tech Artificial Intelligence & Data Science student who enjoys building intelligent applications, backend systems, and practical solutions to real-world problems.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href={profile.resume} download="Abishek_R_Resume.pdf">Download resume <Download size={16}/></a>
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
            <div className="core-stats"><div><strong>{String(projects.length).padStart(2, "0")}</strong><span>FEATURED PROJECTS</span></div><div><strong>AI/DS</strong><span>DOMAIN</span></div></div>
            <div className="code-lines"><span><i>const</i> focus = <b>"Build & Learn"</b>;</span><span><i>while</i> (curious) {'{'} keepBuilding(); {'}'}</span></div>
          </div>
          <FloatingChip kind="ai" Icon={BrainCircuit} label="Generative AI">
            <span className="popup-label"><span className="pulse"/> CURRENTLY BUILDING</span>
            <strong>AI Classroom Assistant</strong>
            <p>Classroom-specific RAG, multimedia ingestion and grounded answers from study material.</p>
            <a href="#ai-classroom" className="popup-link">View project <ArrowUpRight size={14}/></a>
          </FloatingChip>
          <FloatingChip kind="code" Icon={Code2} label="Programming">
            <span className="popup-label">COMPETITIVE PROGRAMMING</span>
            <strong>LeetCode · ABISHEK_R_05</strong>
            <div className="popup-stats"><div><strong>{profile.leetcodeStats.solved}</strong><span>Solved</span></div><div><strong>{profile.leetcodeStats.rating}</strong><span>Max rating</span></div><div><strong>{profile.leetcodeStats.contests}</strong><span>Contests</span></div></div>
            <a href={profile.leetcode} target="_blank" rel="noopener noreferrer" className="popup-link">View LeetCode profile <ArrowUpRight size={14}/></a>
          </FloatingChip>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>
        <div className="section-heading-row"><h2>Curious by nature.<br/><span className="muted-heading">Builder by choice.</span></h2><p className="section-intro">I enjoy taking ideas from concept to implementation — especially where AI, data, and software engineering meet.</p></div>
        <div className="about-grid">
          <div className="about-card about-main"><Sparkles className="card-icon"/><h3>Turning ideas into working products.</h3><p>My focus is on developing practical AI applications and understanding the engineering behind them — from data processing and retrieval pipelines to APIs and user-facing experiences.</p><p>I value clear problem-solving, continuous learning, and building technology that is genuinely useful.</p></div>
          <div className="about-card education-card"><GraduationCap className="card-icon"/><span className="tiny-label">EDUCATION</span><h3>B.Tech — Artificial Intelligence & Data Science</h3><p>Chennai Institute of Technology</p><div className="card-foot">2023 – 2027 · CGPA: 7.7/10</div></div>
          <div className="about-card focus-card"><BriefcaseBusiness className="card-icon"/><span className="tiny-label">CAREER FOCUS</span><h3>Software & AI roles</h3><p>Interested in opportunities across software development, AI/ML engineering, and backend development.</p><div className="card-foot">Open to entry-level opportunities</div></div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-kicker">02 / TOOLKIT</div><div className="section-heading-row"><h2>Skills & <span className="muted-heading">technologies.</span></h2><p className="section-intro">The tools I use to explore problems and build solutions.</p></div>
        <div className="skills-grid">{skillGroups.map(({key,title,items})=>{const Icon = skillIcons[key]; return <div className="skill-card" key={key}><div className="skill-top"><Icon size={23}/></div><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></div>})}</div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-kicker">03 / SELECTED WORK</div><div className="section-heading-row"><h2>Projects that turn<br/><span className="muted-heading">ideas into impact.</span></h2><p className="section-intro">A selection of projects exploring applied AI, retrieval systems, and computer vision.</p></div>
        <div className="projects-list">{projects.map(p => <ProjectCard key={p.id} project={p}/>)}</div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-kicker">04 / EXPERIENCE</div><div className="section-heading-row"><h2>Learning through<br/><span className="muted-heading">real-world work.</span></h2><p className="section-intro">Applying technical skills beyond the classroom.</p></div>
        <div className="timeline"><div className="timeline-marker"/><div><div className="timeline-date">NOV 2024 — DEC 2024</div><h3>Web Development Intern</h3><div className="timeline-org">NLC India · Internship</div><p>Developed a responsive mining operations dashboard connected to the NLC database. Used Flask to process data requests and integrated dynamic charts and KPI visualizations for operational monitoring.</p><div className="tags"><span>HTML/CSS</span><span>JavaScript</span><span>Flask</span><span>Database</span></div></div></div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-kicker">05 / CONTACT</div><div className="contact-panel"><div><div className="eyebrow"><span className="pulse"/> LET'S CONNECT</div><h2>Have an opportunity<br/>or an idea? <span className="gradient-text">Let's talk.</span></h2><p>I'm interested in connecting with teams working on software, AI, and data-driven products.</p></div><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail/> <span>Email me</span><ArrowUpRight/></a><a href={profile.github} target="_blank" rel="noreferrer"><Code2/> <span>GitHub</span><ArrowUpRight/></a><a href={profile.leetcode} target="_blank" rel="noopener noreferrer"><Cpu/> <span>LeetCode</span><ArrowUpRight/></a>{profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><BriefcaseBusiness/> <span>LinkedIn</span><ArrowUpRight/></a>}<a href={profile.resume} download="Abishek_R_Resume.pdf"><Download/> <span>Download resume</span><ArrowUpRight/></a></div></div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">A.</span><span>ABISHEK<span className="muted">/PORTFOLIO</span></span></a><span>Designed & built with intention.</span><span>© {new Date().getFullYear()} Abishek R</span></footer>
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
