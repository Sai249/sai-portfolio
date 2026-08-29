import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';

const navItems = [
  ['About', 'about'],
  ['Resume', 'resume'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
];

function Arrow({ className = '' }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function Icon({ name }) {
  const icons = {
    github: <path d="M12 2.75a9.25 9.25 0 0 0-2.93 18.02c.46.08.63-.2.63-.45v-1.64c-2.56.56-3.1-1.08-3.1-1.08-.42-1.07-1.03-1.36-1.03-1.36-.84-.58.06-.57.06-.57.93.07 1.42.96 1.42.96.83 1.42 2.17 1.01 2.7.77.08-.6.32-1.01.59-1.24-2.04-.23-4.19-1.02-4.19-4.54 0-1 .36-1.83.95-2.47-.09-.23-.41-1.17.09-2.43 0 0 .78-.25 2.54.94A8.8 8.8 0 0 1 12 7.38c.76 0 1.52.1 2.24.3 1.76-1.19 2.54-.94 2.54-.94.5 1.26.18 2.2.09 2.43.59.64.95 1.46.95 2.47 0 3.53-2.15 4.3-4.2 4.53.33.29.62.85.62 1.7v2.52c0 .25.17.53.64.44A9.25 9.25 0 0 0 12 2.75Z" />,
    linkedin: <path d="M6.1 8.26H3.07V21h3.04V8.26ZM4.58 3.4A1.77 1.77 0 1 0 4.6 6.94 1.77 1.77 0 0 0 4.58 3.4ZM21 13.7c0-3.84-2.05-5.63-4.78-5.63-2.2 0-3.18 1.2-3.73 2.05V8.26H9.46V21h3.04v-6.31c0-1.66.31-3.27 2.37-3.27 2.03 0 2.06 1.9 2.06 3.37V21H21V13.7Z" />,
    mail: <path d="M3.5 5.5h17v13h-17v-13Zm.72.63L12 12.47l7.78-6.34M3.9 17.87l5.58-5.63m6.95 0 5.58 5.63" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    external: <path d="M14 5h5v5M19 5l-8.5 8.5M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" />,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

function Reveal({ children, className = '', delay = 0 }) {
  return <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <div className="section-count">{number}</div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function ContactForm({ data }) {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;

    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setStatus('EmailJS is not configured yet. Please email me directly instead.');
      return;
    }

    setSending(true);
    setStatus('');
    try {
      await emailjs.sendForm(VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, event.currentTarget, {
        publicKey: VITE_EMAILJS_PUBLIC_KEY,
      });
      event.currentTarget.reset();
      setStatus('Thanks - your message is on its way.');
    } catch {
      setStatus(`Something went wrong. Please email me at ${data.email}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="from_name" required placeholder="Jane Smith" />
      </label>
      <label>
        Email address
        <input name="reply_to" type="email" required placeholder="jane@company.com" />
      </label>
      <label>
        How can I help?
        <textarea name="message" rows="5" required placeholder="Tell me a little about the project..." />
      </label>
      <button className="button button-primary" disabled={sending} type="submit">
        {sending ? 'Sending...' : 'Send message'} <Arrow />
      </button>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}

function ProjectModal({ project, close }) {
  if (!project) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={close}>
      <article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button close-button" onClick={close} aria-label="Close project details"><Icon name="close" /></button>
        <p className="eyebrow">{project.category} · {project.date}</p>
        <h3 id="project-title">{project.title}</h3>
        <p className="modal-intro">{project.description}</p>
        <ul className="modal-list">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a className="button button-primary" href={project.link} target="_blank" rel="noreferrer">View code <Icon name="external" /></a>
      </article>
    </div>
  );
}

export default function App() {
  const [data, setData] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Content comes from public/data/portfolio.json so it can be updated without changing the UI code.
  useEffect(() => {
    fetch('/data/portfolio.json')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load portfolio data');
        return response.json();
      })
      .then(setData)
      .catch(() => setData({ error: true }));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [data]);

  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && setSelectedProject(null);
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!data) return <main className="loading-screen"><span className="loading-dot" /> Loading portfolio...</main>;
  if (data.error) return <main className="loading-screen">Unable to load portfolio data. Please refresh the page.</main>;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <div className="page-glow glow-one" /><div className="page-glow glow-two" />
      <header className="site-header">
        <a href="#home" className="logo" onClick={() => setMenuOpen(false)} aria-label="Go to home">{data.shortName}</a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
          <a className="nav-email" href={`mailto:${data.email}`}>Let's talk <Arrow /></a>
        </nav>
      </header>

      <main className="min-h-screen">
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Available for new opportunities <span /></p>
            <h1 className="hero-title"><span>Building</span><em>intelligent</em><span>digital work.</span></h1>
            <p className="hero-description">I’m {data.name}, a developer at the intersection of AI, data, and thoughtful product experiences.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo('projects')}>Explore my work <Arrow /></button>
              <a className="text-link" href={`mailto:${data.email}`}>Get in touch <span>↗</span></a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-large" /><div className="orbit orbit-small" />
            <div className="core-mark">AI<br /><span>×</span><br />UX</div>
            <div className="float-chip chip-data">data / insight</div>
            <div className="float-chip chip-code">&lt;/&gt; build</div>
          </div>
          <div className="scroll-cue"><span /> Scroll to discover</div>
        </section>

        <section className="section section-shell" id="about">
          <SectionHeading number="01" eyebrow="A little context" title="Curious by nature. Practical by design." />
          <div className="about-grid">
            <Reveal className="about-statement"><p>{data.summary}</p><a className="text-link" href={`mailto:${data.email}`}>Start a conversation <span>↗</span></a></Reveal>
            <div className="about-cards">
              <Reveal className="stat-card" delay={100}><span className="stat-number">01</span><strong>AI with intention</strong><p>Model-driven solutions built around real business needs.</p></Reveal>
              <Reveal className="stat-card stat-card-offset" delay={220}><span className="stat-number">02</span><strong>Full-stack thinking</strong><p>From the API layer to a fast, clear user experience.</p></Reveal>
            </div>
          </div>
        </section>

        <section className="section section-shell resume-section" id="resume">
          <SectionHeading number="02" eyebrow="Experience & toolkit" title="A foundation for building useful things." description="The core experience and technologies I bring to each project." />
          <div className="resume-top">
            <Reveal className="education-card"><p className="eyebrow">Education</p><h3>{data.education.degree}</h3><p>{data.education.school}</p><div><span>{data.education.period}</span><span>{data.education.score}</span></div></Reveal>
            <Reveal className="skills-wrap" delay={100}>{data.skills.map((skill) => <div className="skill-group" key={skill.group}><h3>{skill.group}</h3><div className="tag-list">{skill.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</Reveal>
          </div>
          <div className="timeline">{data.experience.map((item, index) => <Reveal className="timeline-item" delay={index * 110} key={item.company}><div className="timeline-marker"><span /></div><div className="timeline-meta"><p>{item.period}</p><h3>{item.company}</h3></div><div className="timeline-content"><h3>{item.role}</h3><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div></Reveal>)}</div>
        </section>

        <section className="section section-shell projects-section" id="projects">
          <SectionHeading number="03" eyebrow="Selected work" title="Ideas, made tangible." description="A few projects across AI, analytics, and the web." />
          <div className="project-grid">{data.projects.map((project, index) => <Reveal className="project-reveal" delay={index * 100} key={project.title}><article className={`project-card project-${project.accent}`}><div className="project-visual"><span className="visual-index">0{index + 1}</span><div className="visual-shape" /></div><div className="project-body"><div className="project-meta"><span>{project.category}</span><span>{project.date}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-footer"><div className="mini-tags">{project.stack.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}</div><button className="round-arrow" onClick={() => setSelectedProject(project)} aria-label={`View ${project.title} details`}><Arrow /></button></div></div></article></Reveal>)}</div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell contact-grid">
            <div className="contact-copy reveal"><p className="eyebrow">Have a project in mind?</p><h2>Let's make it<br /><em>matter.</em></h2><p>Whether you're shaping a new product, exploring an AI use case, or simply want to connect, my inbox is open.</p><a className="email-link" href={`mailto:${data.email}`}>{data.email}<Arrow /></a><div className="socials"><a href={data.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a><a href={data.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a><a href={`mailto:${data.email}`} aria-label="Email"><Icon name="mail" /></a></div></div>
            <Reveal className="form-wrap" delay={160}><ContactForm data={data} /></Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell"><span>© {new Date().getFullYear()} {data.name}</span><span>Designed & built with purpose.</span></footer>
      <ProjectModal project={selectedProject} close={() => setSelectedProject(null)} />
    </>
  );
}
