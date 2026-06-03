import { useState, useEffect, useRef } from "react";

// ── Utility: useInView hook ──────────────────────────────────────────────────
function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.12, ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// ── Data ──────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["About", "Skills", "Projects", "Hackathons", "Certifications", "Contact"];

const SKILLS = [
  { name: "HTML", level: "Proficient", color: "#e34c26" },
  { name: "CSS", level: "Proficient", color: "#264de4" },
  { name: "JavaScript", level: "Learning", color: "#f7df1e" },
  { name: "C", level: "Familiar", color: "#5c6bc0" },
  { name: "React Native", level: "Learning", color: "#61dafb" },
  { name: "Git & GitHub", level: "Comfortable", color: "#f05032" },
  { name: "MySQL", level: "Learning", color: "#4479a1" },
  { name: "DSA", level: "Learning", color: "#8b5cf6" },
  { name: "DBMS", level: "Familiar", color: "#10b981" },
  { name: "OOPs", level: "Familiar", color: "#f59e0b" },
  { name: "SDLC", level: "Familiar", color: "#ec4899" },
];

const PROJECTS = [
  {
    title: "Smart Campus Navigation System",
    tag: "Mobile App",
    description:
      "A mobile application prototype for campus navigation featuring interactive maps, location search, and real-time direction integration via Google Maps.",
    tech: ["React Native", "Expo", "JavaScript", "TypeScript"],
    status: "built",
    color: "#6366f1",
  },
  {
    title: "Coming Soon",
    tag: "Future Project",
    description: "Something new is in the works. Stay tuned.",
    tech: [],
    status: "placeholder",
    color: "#334155",
  },
  {
    title: "Coming Soon",
    tag: "Future Project",
    description: "Another idea taking shape.",
    tech: [],
    status: "placeholder",
    color: "#334155",
  },
];

const HACKATHONS = [
  {
    name: "Smart India Hackathon 2025",
    result: "Presentation Round Shortlist",
    desc: "Built an AI-powered agriculture monitoring solution using multispectral imaging and sensor-based analysis for crop health and pest risk assessment. Contributed to research, ideation, and presentation development.",
    icon: "🇮🇳",
    color: "#f59e0b",
  },
  {
    name: "NASA International Space Apps Challenge 2025",
    result: "Participated",
    desc: "Contributed to \"BIO LENS AI\" — a concept to simplify access to NASA space biology research through AI-powered summarization and knowledge graph visualization.",
    icon: "🚀",
    color: "#6366f1",
  },
  {
    name: "Byteverse Hackathon 1.0",
    result: "Participated · ICFAI University",
    desc: "Collaborated on \"Readora,\" an AI-integrated reading platform focused on context-aware explanations, vocabulary support, and multilingual accessibility using memory graph concepts.",
    icon: "⚡",
    color: "#10b981",
  },
  {
    name: "AIOTHON 2025",
    result: "Participated",
    desc: "Worked on \"Plagify,\" a platform concept for AI-assisted plagiarism detection aimed at promoting more holistic and integrity-driven learning approaches.",
    icon: "🤖",
    color: "#ec4899",
  },
  {
    name: "Neural Nexus 2.0",
    result: "Participated",
    desc: "Engaged in an intensive problem-solving event with a focus on AI/ML applications, innovative thinking, and rapid prototyping under time constraints.",
    icon: "🧠",
    color: "#8b5cf6",
  },
];

const CERTS = [
  { name: "Linux Fundamentals", org: "Online Certification", icon: "🐧", color: "#f59e0b" },
  { name: "Database Management Essentials", org: "Online Certification", icon: "🗄️", color: "#6366f1" },
  { name: "Introduction to Modern AI", org: "Online Certification", icon: "✨", color: "#10b981" },
];

// ── Animated Background Blobs ─────────────────────────────────────────────────
function Blobs() {
  return (
    <div className="blobs-container" aria-hidden="true">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
    </div>
  );
}

// ── Noise Overlay ─────────────────────────────────────────────────────────────
function NoiseOverlay() {
  return <div className="noise-overlay" aria-hidden="true" />;
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <div className="navbar-inner">
        <span className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="logo-dot" />aastha
        </span>
        <div className="navbar-links">
          {NAV_LINKS.map((l) => (
            <button key={l} className={`nav-link${active === l.toLowerCase() ? " active" : ""}`} onClick={() => scrollTo(l)}>
              {l}
            </button>
          ))}
        </div>
        <button className="hamburger" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className={open ? "bar bar-open-1" : "bar"} />
          <span className={open ? "bar bar-open-2" : "bar"} />
          <span className={open ? "bar bar-open-3" : "bar"} />
        </button>
      </div>
      {open && (
        <div className="mobile-menu">
          {NAV_LINKS.map((l) => (
            <button key={l} className="mobile-link" onClick={() => scrollTo(l)}>{l}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ── Section wrapper with reveal ───────────────────────────────────────────────
function Section({ id, children, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <section id={id} ref={ref} className={`section ${className}${inView ? " section--visible" : ""}`}>
      {children}
    </section>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div className="section-title-wrap">
      <h2 className="section-title">{children}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="hero" className="hero">
      <Blobs />
      <NoiseOverlay />
      <div className="hero-content">
        <div className="hero-badge">B.Tech CSE Student</div>
        <h1 className="hero-name">
          Aastha <span className="hero-name-accent">Saini</span>
        </h1>
        <p className="hero-subtitle">
          Exploring software development, AI-driven ideas, and mobile app development through projects and hackathons.
        </p>
        <div className="hero-actions">
         <a href="/Resume_Aastha_Raj_Saini (1).pdf" download="Resume_Aastha.pdf" className="btn btn-primary">
  View Resume
</a>
          <a href="https://github.com/aasthasaini43" target="_blank" rel="noreferrer" className="btn btn-ghost">
            <GithubIcon /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/aastha-saini-a5a812286/" target="_blank" rel="noreferrer" className="btn btn-ghost">
            <LinkedinIcon /> LinkedIn
          </a>
        </div>
        <div className="hero-scroll-hint">
          <span>scroll</span>
          <div className="scroll-line" />
        </div>
      </div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────
function About() {
  return (
    <Section id="about" className="about-section">
      <div className="about-grid">
        <div className="about-avatar-col">
          <div className="avatar-ring">
            <div className="avatar-inner">
              <span className="avatar-initials">AS</span>
            </div>
            <div className="avatar-orbit orbit-1" />
            <div className="avatar-orbit orbit-2" />
          </div>
        </div>
        <div className="about-text-col">
          <SectionTitle sub="A little about me">About Me</SectionTitle>
          <p className="about-body">
            I'm a Computer Science student interested in software development, AI-driven solutions, and real-world problem solving. I enjoy learning through hackathons, collaborative projects, and hands-on experimentation while continuously improving my technical skills.
          </p>
          <div className="about-tags">
            {["Open to Learning", "Hackathon Enthusiast", "Problem Solver", "Team Player"].map((t) => (
              <span key={t} className="about-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ── Skills ────────────────────────────────────────────────────────────────────
function Skills() {
  return (
    <Section id="skills" className="skills-section">
      <SectionTitle sub="Technologies I'm learning and using">Skills</SectionTitle>
      <div className="skills-grid">
        {SKILLS.map((s, i) => (
          <div key={s.name} className="skill-card" style={{ "--delay": `${i * 60}ms`, "--accent": s.color }}>
            <div className="skill-dot" style={{ background: s.color }} />
            <span className="skill-name">{s.name}</span>
            <span className="skill-level">{s.level}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Projects ──────────────────────────────────────────────────────────────────
function Projects() {
  return (
    <Section id="projects" className="projects-section">
      <SectionTitle sub="Things I've built and things coming next">Projects</SectionTitle>
      <div className="projects-grid">
        {PROJECTS.map((p, i) => (
          <div key={i} className={`project-card${p.status === "placeholder" ? " project-card--placeholder" : ""}`} style={{ "--accent": p.color }}>
            <div className="project-header">
              <span className="project-tag">{p.tag}</span>
              {p.status === "built" && <span className="project-status">Built</span>}
              {p.status === "placeholder" && <span className="project-status project-status--soon">Soon</span>}
            </div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.description}</p>
            {p.tech.length > 0 && (
              <div className="project-tech">
                {p.tech.map((t) => <span key={t} className="tech-badge">{t}</span>)}
              </div>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Hackathons ────────────────────────────────────────────────────────────────
function Hackathons() {
  return (
    <Section id="hackathons" className="hackathons-section">
      <SectionTitle sub="Events where I've challenged myself">Hackathons & Experience</SectionTitle>
      <div className="timeline">
        {HACKATHONS.map((h, i) => (
          <div key={i} className="timeline-item" style={{ "--accent": h.color }}>
            <div className="timeline-line-col">
              <div className="timeline-icon">{h.icon}</div>
              {i < HACKATHONS.length - 1 && <div className="timeline-connector" />}
            </div>
            <div className="timeline-card">
              <div className="timeline-top">
                <h3 className="timeline-name">{h.name}</h3>
                <span className="timeline-result" style={{ color: h.color }}>{h.result}</span>
              </div>
              <p className="timeline-desc">{h.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Certifications ────────────────────────────────────────────────────────────
function Certifications() {
  return (
    <Section id="certifications" className="certs-section">
      <SectionTitle sub="Courses and credentials I've earned">Certifications</SectionTitle>
      <div className="certs-grid">
        {CERTS.map((c, i) => (
          <div key={i} className="cert-card" style={{ "--accent": c.color }}>
            <div className="cert-icon">{c.icon}</div>
            <div>
              <div className="cert-name">{c.name}</div>
              <div className="cert-org">{c.org}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Contact ───────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <Section id="contact" className="contact-section">
      <SectionTitle>Get In Touch</SectionTitle>
      <p className="contact-open">Open to internships, collaborations, and learning opportunities.</p>
      <div className="contact-links">
        <a href="mailto:aastharajsaini@gmail.com" className="contact-link">
          <MailIcon />
          <span>aastharajsaini@gmail.com</span>
        </a>
        <a href="https://github.com/aasthasaini43" target="_blank" rel="noreferrer" className="contact-link">
          <GithubIcon />
          <span>github.com/aasthasaini43</span>
        </a>
        <a href="https://www.linkedin.com/in/aastha-saini-a5a812286/" target="_blank" rel="noreferrer" className="contact-link">
          <LinkedinIcon />
          <span>linkedin.com/in/aastha-saini</span>
        </a>
      </div>
      <p className="footer-note">Designed & built by Aastha Saini · 2025</p>
    </Section>
  );
}

// ── Icons (inline SVGs) ───────────────────────────────────────────────────────
function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = [...NAV_LINKS.map((l) => l.toLowerCase()), "hero"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{CSS}</style>
      <Navbar active={activeSection} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Hackathons />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}

// ── CSS ───────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #070b14;
    --bg-card: rgba(255,255,255,0.04);
    --bg-card-hover: rgba(255,255,255,0.07);
    --border: rgba(255,255,255,0.08);
    --border-hover: rgba(255,255,255,0.18);
    --text: #e8eaf0;
    --text-muted: #7a8099;
    --text-faint: #3d4459;
    --accent: #7c6ee6;
    --accent-soft: rgba(124,110,230,0.18);
    --accent-glow: rgba(124,110,230,0.35);
    --green: #34d399;
    --font-display: 'DM Serif Display', Georgia, serif;
    --font-body: 'DM Sans', system-ui, sans-serif;
    --radius: 16px;
    --nav-h: 68px;
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-body);
    font-weight: 400;
    line-height: 1.6;
    overflow-x: hidden;
  }

  /* ── Noise ── */
  .noise-overlay {
    pointer-events: none;
    position: fixed;
    inset: 0;
    z-index: 0;
    opacity: 0.03;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 200px;
  }

  /* ── Blobs ── */
  .blobs-container {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
  }
  .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.18;
    animation: drift 18s ease-in-out infinite;
  }
  .blob-1 { width: 520px; height: 520px; background: #7c6ee6; top: -160px; left: -120px; animation-delay: 0s; }
  .blob-2 { width: 400px; height: 400px; background: #ec4899; bottom: -80px; right: -100px; animation-delay: -6s; }
  .blob-3 { width: 300px; height: 300px; background: #10b981; top: 40%; left: 50%; animation-delay: -12s; }
  @keyframes drift {
    0%,100% { transform: translate(0,0) scale(1); }
    33% { transform: translate(30px,-20px) scale(1.05); }
    66% { transform: translate(-20px, 30px) scale(0.97); }
  }

  /* ── Navbar ── */
  .navbar {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    height: var(--nav-h);
    transition: background 0.3s, backdrop-filter 0.3s, border-color 0.3s;
    border-bottom: 1px solid transparent;
  }
  .navbar--scrolled {
    background: rgba(7,11,20,0.82);
    backdrop-filter: blur(18px);
    border-color: var(--border);
  }
  .navbar-inner {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 28px;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .navbar-logo {
    font-family: var(--font-display);
    font-size: 1.3rem;
    color: var(--text);
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    letter-spacing: 0.01em;
  }
  .logo-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 10px var(--accent-glow);
    display: inline-block;
  }
  .navbar-links {
    display: flex;
    gap: 4px;
  }
  .nav-link {
    background: none;
    border: none;
    cursor: pointer;
    color: var(--text-muted);
    font-family: var(--font-body);
    font-size: 0.85rem;
    font-weight: 500;
    padding: 7px 14px;
    border-radius: 8px;
    transition: color 0.2s, background 0.2s;
    letter-spacing: 0.01em;
  }
  .nav-link:hover, .nav-link.active {
    color: var(--text);
    background: rgba(255,255,255,0.07);
  }
  .nav-link.active { color: var(--accent); }

  /* ── Hamburger ── */
  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 8px;
  }
  .bar {
    display: block;
    width: 22px; height: 2px;
    background: var(--text);
    border-radius: 2px;
    transition: transform 0.25s, opacity 0.25s;
  }
  .bar-open-1 { transform: translateY(7px) rotate(45deg); }
  .bar-open-2 { opacity: 0; }
  .bar-open-3 { transform: translateY(-7px) rotate(-45deg); }

  .mobile-menu {
    background: rgba(7,11,20,0.96);
    backdrop-filter: blur(18px);
    border-top: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    padding: 12px 16px 20px;
  }
  .mobile-link {
    background: none;
    border: none;
    color: var(--text-muted);
    font-family: var(--font-body);
    font-size: 1rem;
    font-weight: 500;
    padding: 14px 12px;
    cursor: pointer;
    text-align: left;
    border-bottom: 1px solid var(--border);
    transition: color 0.2s;
  }
  .mobile-link:hover { color: var(--text); }
  .mobile-link:last-child { border-bottom: none; }

  /* ── Section base ── */
  .section {
    max-width: 1100px;
    margin: 0 auto;
    padding: 96px 28px;
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .section--visible {
    opacity: 1;
    transform: none;
  }

  .section-title-wrap { margin-bottom: 52px; }
  .section-title {
    font-family: var(--font-display);
    font-size: clamp(2rem, 4vw, 2.6rem);
    font-weight: 400;
    color: var(--text);
    line-height: 1.15;
    margin-bottom: 10px;
  }
  .section-sub {
    font-size: 0.95rem;
    color: var(--text-muted);
  }

  /* ── Hero ── */
  .hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: calc(var(--nav-h) + 40px) 28px 80px;
    overflow: hidden;
  }
  .hero-content {
    position: relative;
    z-index: 2;
    text-align: center;
    max-width: 700px;
    animation: heroFadeUp 1s ease both;
  }
  @keyframes heroFadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: none; }
  }
  .hero-badge {
    display: inline-block;
    background: var(--accent-soft);
    border: 1px solid rgba(124,110,230,0.3);
    color: #a89df0;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 6px 16px;
    border-radius: 100px;
    margin-bottom: 24px;
  }
  .hero-name {
    font-family: var(--font-display);
    font-size: clamp(3rem, 8vw, 5.5rem);
    font-weight: 400;
    line-height: 1.05;
    color: var(--text);
    margin-bottom: 22px;
    letter-spacing: -0.01em;
  }
  .hero-name-accent {
    font-style: italic;
    background: linear-gradient(135deg, #a89df0 0%, #ec4899 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .hero-subtitle {
    font-size: clamp(1rem, 2.2vw, 1.15rem);
    color: var(--text-muted);
    line-height: 1.7;
    max-width: 540px;
    margin: 0 auto 38px;
  }
  .hero-actions {
    display: flex;
    gap: 12px;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 56px;
  }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 24px;
    border-radius: 10px;
    font-family: var(--font-body);
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    text-decoration: none;
    transition: transform 0.2s, box-shadow 0.2s, background 0.2s, border-color 0.2s;
  }
  .btn:hover { transform: translateY(-2px); }
  .btn-primary {
    background: var(--accent);
    color: #fff;
    border: 1px solid transparent;
    box-shadow: 0 4px 24px rgba(124,110,230,0.3);
  }
  .btn-primary:hover { box-shadow: 0 6px 32px rgba(124,110,230,0.45); }
  .btn-ghost {
    background: transparent;
    color: var(--text-muted);
    border: 1px solid var(--border);
  }
  .btn-ghost:hover {
    color: var(--text);
    border-color: var(--border-hover);
    background: rgba(255,255,255,0.06);
  }
  .hero-scroll-hint {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    color: var(--text-faint);
    font-size: 0.72rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  .scroll-line {
    width: 1px;
    height: 40px;
    background: linear-gradient(to bottom, var(--text-faint), transparent);
    animation: scrollPulse 2.5s ease-in-out infinite;
  }
  @keyframes scrollPulse {
    0%,100% { opacity: 0.4; transform: scaleY(1); }
    50% { opacity: 1; transform: scaleY(1.2); }
  }

  /* ── About ── */
  .about-section { position: relative; }
  .about-grid {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 60px;
    align-items: center;
  }
  .about-avatar-col { display: flex; justify-content: center; }
  .avatar-ring {
    position: relative;
    width: 160px; height: 160px;
    display: flex; align-items: center; justify-content: center;
  }
  .avatar-inner {
    width: 120px; height: 120px;
    border-radius: 50%;
    background: linear-gradient(135deg, #7c6ee6 0%, #ec4899 100%);
    display: flex; align-items: center; justify-content: center;
    z-index: 2;
    position: relative;
  }
  .avatar-initials {
    font-family: var(--font-display);
    font-size: 2rem;
    color: #fff;
    letter-spacing: 0.04em;
  }
  .avatar-orbit {
    position: absolute;
    border-radius: 50%;
    border: 1px solid var(--border);
    animation: orbit 10s linear infinite;
  }
  .orbit-1 { width: 148px; height: 148px; animation-duration: 8s; }
  .orbit-2 { width: 165px; height: 165px; border-style: dashed; animation-duration: 14s; animation-direction: reverse; }
  @keyframes orbit {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  .about-body {
    font-size: 1.05rem;
    color: var(--text-muted);
    line-height: 1.8;
    margin-bottom: 28px;
  }
  .about-tags { display: flex; flex-wrap: wrap; gap: 8px; }
  .about-tag {
    padding: 6px 14px;
    border-radius: 100px;
    border: 1px solid var(--border);
    font-size: 0.8rem;
    color: var(--text-muted);
    background: var(--bg-card);
    font-weight: 500;
  }

  /* ── Skills ── */
  .skills-section { background: none; }
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 12px;
  }
  .skill-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 18px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    transition: border-color 0.2s, background 0.2s, transform 0.2s;
    animation-delay: var(--delay);
  }
  .skill-card:hover {
    border-color: var(--accent);
    background: var(--bg-card-hover);
    transform: translateY(-3px);
  }
  .skill-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    flex-shrink: 0;
    box-shadow: 0 0 8px currentColor;
  }
  .skill-name {
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text);
    flex: 1;
  }
  .skill-level {
    font-size: 0.72rem;
    color: var(--text-muted);
    font-weight: 400;
  }

  /* ── Projects ── */
  .projects-section {}
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
  }
  .project-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    transition: border-color 0.2s, transform 0.2s, background 0.2s;
    position: relative;
    overflow: hidden;
  }
  .project-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--accent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .project-card:hover::before { opacity: 1; }
  .project-card:hover {
    border-color: var(--border-hover);
    background: var(--bg-card-hover);
    transform: translateY(-4px);
  }
  .project-card--placeholder {
    opacity: 0.45;
    border-style: dashed;
  }
  .project-card--placeholder:hover { opacity: 0.7; transform: none; }
  .project-header { display: flex; align-items: center; justify-content: space-between; }
  .project-tag {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
  }
  .project-status {
    font-size: 0.72rem;
    padding: 3px 10px;
    border-radius: 100px;
    background: rgba(52,211,153,0.12);
    color: var(--green);
    font-weight: 600;
  }
  .project-status--soon {
    background: rgba(124,110,230,0.12);
    color: #a89df0;
  }
  .project-title {
    font-family: var(--font-display);
    font-size: 1.2rem;
    font-weight: 400;
    color: var(--text);
    line-height: 1.3;
  }
  .project-desc { font-size: 0.88rem; color: var(--text-muted); line-height: 1.7; flex: 1; }
  .project-tech { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }
  .tech-badge {
    font-size: 0.73rem;
    padding: 4px 10px;
    border-radius: 6px;
    background: rgba(124,110,230,0.12);
    color: #a89df0;
    font-weight: 500;
    border: 1px solid rgba(124,110,230,0.2);
  }

  /* ── Hackathons / Timeline ── */
  .hackathons-section {}
  .timeline { display: flex; flex-direction: column; gap: 0; }
  .timeline-item {
    display: grid;
    grid-template-columns: 60px 1fr;
    gap: 0 20px;
  }
  .timeline-line-col {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .timeline-icon {
    width: 44px; height: 44px;
    border-radius: 50%;
    border: 1px solid var(--border);
    background: var(--bg-card);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.2rem;
    flex-shrink: 0;
    transition: border-color 0.2s;
  }
  .timeline-item:hover .timeline-icon {
    border-color: var(--accent);
    background: var(--accent-soft);
  }
  .timeline-connector {
    width: 1px;
    flex: 1;
    min-height: 32px;
    background: var(--border);
  }
  .timeline-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 22px 24px;
    margin-bottom: 16px;
    transition: border-color 0.2s, background 0.2s;
  }
  .timeline-card:hover {
    border-color: var(--border-hover);
    background: var(--bg-card-hover);
  }
  .timeline-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
    flex-wrap: wrap;
  }
  .timeline-name {
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 400;
    color: var(--text);
  }
  .timeline-result {
    font-size: 0.78rem;
    font-weight: 600;
    white-space: nowrap;
    padding: 3px 10px;
    border-radius: 100px;
    background: rgba(255,255,255,0.06);
  }
  .timeline-desc { font-size: 0.87rem; color: var(--text-muted); line-height: 1.7; }

  /* ── Certifications ── */
  .certs-section {}
  .certs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 16px;
  }
  .cert-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 24px;
    display: flex;
    align-items: center;
    gap: 18px;
    transition: border-color 0.2s, transform 0.2s, background 0.2s;
  }
  .cert-card:hover {
    border-color: var(--border-hover);
    background: var(--bg-card-hover);
    transform: translateY(-3px);
  }
  .cert-icon { font-size: 2rem; flex-shrink: 0; }
  .cert-name { font-size: 0.95rem; font-weight: 600; color: var(--text); margin-bottom: 4px; }
  .cert-org { font-size: 0.78rem; color: var(--text-muted); }

  /* ── Contact ── */
  .contact-section { text-align: center; padding-bottom: 80px; }
  .contact-section .section-title-wrap { margin-bottom: 16px; }
  .contact-open {
    font-size: 1rem;
    color: var(--text-muted);
    margin-bottom: 44px;
    line-height: 1.6;
  }
  .contact-links {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 14px;
    margin-bottom: 64px;
  }
  .contact-link {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 13px 26px;
    border-radius: 12px;
    border: 1px solid var(--border);
    background: var(--bg-card);
    color: var(--text-muted);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: border-color 0.2s, color 0.2s, transform 0.2s, background 0.2s;
  }
  .contact-link:hover {
    color: var(--text);
    border-color: var(--border-hover);
    background: var(--bg-card-hover);
    transform: translateY(-3px);
  }
  .footer-note {
    font-size: 0.8rem;
    color: var(--text-faint);
    letter-spacing: 0.04em;
  }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    .navbar-links { display: none; }
    .hamburger { display: flex; }
    .about-grid {
      grid-template-columns: 1fr;
      gap: 36px;
      text-align: center;
    }
    .about-avatar-col { justify-content: center; }
    .about-tags { justify-content: center; }
    .section { padding: 72px 20px; }
    .hero { padding: calc(var(--nav-h) + 24px) 20px 60px; }
    .timeline-item { grid-template-columns: 50px 1fr; }
    .skills-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
  }

  @media (max-width: 480px) {
    .hero-name { font-size: 2.8rem; }
    .hero-actions { flex-direction: column; align-items: center; }
    .btn { width: 100%; max-width: 240px; justify-content: center; }
    .projects-grid, .certs-grid { grid-template-columns: 1fr; }
    .timeline-item { grid-template-columns: 42px 1fr; gap: 0 12px; }
  }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: #1e2538; border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: #2d3552; }
`;