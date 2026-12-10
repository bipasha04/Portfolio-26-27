import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  Workflow,
  X,
} from 'lucide-react';
import profileImage from './assets/Profile Picture.jpg';

const navigation = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Expertise', '#expertise'],
  ['Credentials', '#credentials'],
  ['Contact', '#contact'],
];

const experience = [
  {
    role: 'Analyst',
    project: 'Nestlé · ServiceNow',
    date: 'Jul 2026 — Present',
    location: 'Gurugram, India',
    current: true,
    points: [
      'Develop Service Catalog solutions and automate business workflows with Flow Designer.',
      'Build integration tables, Flow Designer Actions, and reusable Script Includes for API-based integrations.',
      'Support GitHub and Microsoft Azure integrations, including IaC automation and pipeline processes.',
      'Create and validate APIs and JSON payloads in Postman; troubleshoot platform issues and support smoke testing.',
    ],
  },
  {
    role: 'Analyst',
    project: 'Siltronic · ServiceNow',
    date: 'Oct 2024 — Jun 2026',
    location: 'Pune, India',
    points: [
      'Configured Import Sets and Transform Maps for mass data uploads and data transformation.',
      'Enhanced Service Catalog workflows and built Platform Analytics dashboards and reports.',
      'Customized forms with UI Policies, Client Scripts, Business Rules, and UI Builder.',
      'Supported ITSM troubleshooting, ACL configuration, and platform administration.',
    ],
  },
  {
    role: 'Associate',
    project: 'CIO · ServiceNow',
    date: 'Jul 2023 — Sep 2024',
    location: 'Pune, India',
    points: [
      'Developed Client Scripts, Business Rules, and UI Policies to improve platform functionality.',
      'Configured Access Control Lists to meet platform access and security requirements.',
      'Performed unit and build testing to validate changes and support release quality.',
    ],
  },
];

const highlights = [
  {
    number: '01',
    icon: Workflow,
    title: 'Workflow automation',
    description:
      'Service Catalog experiences and Flow Designer automations that simplify everyday service delivery.',
    tags: ['Service Catalog', 'Flow Designer', 'ITSM'],
  },
  {
    number: '02',
    icon: Code2,
    title: 'Platform engineering',
    description:
      'Reusable server-side logic and thoughtful platform customizations built around real business needs.',
    tags: ['Script Includes', 'Business Rules', 'UI Builder'],
  },
  {
    number: '03',
    icon: Database,
    title: 'Connected data',
    description:
      'API integrations, data imports, and operational insights that help teams work with confidence.',
    tags: ['REST APIs', 'Import Sets', 'Platform Analytics'],
  },
];

const skillGroups = [
  {
    icon: Layers3,
    title: 'ServiceNow platform',
    skills: ['ITSM', 'Service Catalog', 'Catalog Builder', 'Flow Designer', 'UI Builder', 'Service Portal', 'Virtual Agent', 'CMDB', 'CSDM'],
  },
  {
    icon: Code2,
    title: 'Development',
    skills: ['Business Rules', 'Client Scripts', 'Script Includes', 'UI Policies', 'ACLs', 'UI Actions', 'Notifications'],
  },
  {
    icon: Database,
    title: 'Integrations & data',
    skills: ['REST APIs', 'Azure', 'GitHub', 'Integration Tables', 'Import Sets', 'Transform Maps', 'JSON', 'Postman'],
  },
  {
    icon: Cpu,
    title: 'Quality & emerging tech',
    skills: ['Unit Testing', 'ATF', 'Smoke Testing', 'IaC Automation', 'Pipeline Processes', 'Now Assist', 'Agentic AI', 'Predictive Intelligence'],
  },
];

const professionalCredentials = [
  'ServiceNow Certified System Administrator (CSA)',
  'ServiceNow Certified Application Developer (CAD)',
  'Certified Implementation Specialist — Data Foundations (CMDB & CSDM)',
  'Databricks Certified Generative AI Engineer Associate',
  'Google Cloud Certified Generative AI Leader',
];

const microCredentials = [
  'Data Foundations Professional',
  'Application Developer Core Skills',
  'Platform Analytics',
  'Platform Analytics Advanced',
  'UI Builder',
  'Service Portal',
  'Predictive Intelligence',
  'Introduction to App Engine Studio',
  'Virtual Agent',
  'Agentic AI',
  'Automated Test Framework (ATF)',
  'Flow Designer',
  'CMDB Health',
  'Configure the CMDB',
  'Playbooks Essentials',
  'IntegrationHub',
];

const accreditations = [
  'AI Agents Delivery',
  'Creator Studio Delivery',
  'Now Assist for ITSM',
  'Now Assist for CSM',
  'Now Assist for Creator',
  'Now Assist for HRSD',
  'App Engine for ERP',
  'Robotic Process Automation',
];

function SectionHeading({ eyebrow, title, children, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(
    () => window.localStorage.getItem('bipasha-theme') === 'dark',
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
    window.localStorage.setItem('bipasha-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Bipasha Das home" onClick={closeMenu}>
            <span className="brand-mark">bd.</span>
            <span className="brand-name">Bipasha Das</span>
          </a>
          <div className={`nav-links${menuOpen ? ' open' : ''}`}>
            {navigation.map(([label, href]) => (
              <a
                className={activeSection === href.slice(1) ? 'active' : ''}
                href={href}
                key={href}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="nav-actions">
            <button
              className="icon-button theme-toggle"
              onClick={() => setDarkMode((value) => !value)}
              aria-label={`Switch to ${darkMode ? 'light' : 'dark'} theme`}
              type="button"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="icon-button menu-toggle"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              type="button"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span /> SERVICENOW · ENTERPRISE PLATFORM</div>
            <p className="hero-intro">Hello, I&apos;m</p>
            <h1>Bipasha <span>Das</span></h1>
            <h2>ServiceNow Developer<span className="hero-period">.</span></h2>
            <p className="hero-summary">
              I build thoughtful ServiceNow experiences — from workflow automation and platform
              development to integrations that connect teams and systems.
            </p>
            <div className="hero-credentials">
              <Award size={17} />
              <span>CSA</span><i /> <span>CAD</span><i /> <span>CIS-DF certified</span>
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">
                Explore my work <ArrowRight size={17} />
              </a>
              <a className="button button-secondary" href="/Bipasha_CV.pdf" download>
                Download résumé <ArrowDown size={16} />
              </a>
            </div>
            <div className="hero-location"><MapPin size={15} /> Gurugram, India</div>
          </div>

          <div className="hero-art">
            <div className="art-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="portrait-card">
              <img className="portrait-photo" src={profileImage} alt="Bipasha Das" />
              <div className="portrait-topline"><span>PLATFORM / DEVELOPER</span><span>2026</span></div>
              <div className="portrait-grid" />
            </div>
            <div className="float-chip chip-flow"><Workflow size={16} /><span>Flow Designer</span></div>
            <div className="float-chip chip-api"><Code2 size={16} /><span>REST APIs</span></div>
            <div className="float-chip chip-certified"><span className="chip-check"><Check size={12} /></span><span>3× ServiceNow certified</span></div>
            <div className="art-caption">Automation with intention <span>↗</span></div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About">
            <span>SCROLL TO EXPLORE</span><ChevronDown size={15} />
          </a>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <div className="about-main">
            <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Making platforms<br />work <span>better.</span></>}>
              ServiceNow developer with 3+ years of experience creating useful, reliable solutions
              for enterprise teams. I enjoy turning complex processes into clear workflows and
              helping platforms communicate seamlessly.
            </SectionHeading>
            <a className="text-link" href="#contact">More about working together <ArrowRight size={16} /></a>
          </div>
          <div className="stats-grid">
            <div className="stat"><strong>3<span>+</span></strong><span>years building on<br />ServiceNow</span></div>
            <div className="stat"><strong>3</strong><span>enterprise project<br />experiences</span></div>
            <div className="stat"><strong>5</strong><span>professional<br />certifications</span></div>
            <div className="stat"><strong>∞</strong><span>curiosity for what<br />comes next</span></div>
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="section-wrap">
            <SectionHeading eyebrow="WHERE I'VE MADE AN IMPACT" title="Experience">
              A growing career building and supporting ServiceNow solutions across global teams.
            </SectionHeading>
            <div className="timeline">
              {experience.map((item, index) => (
                <article className="timeline-item" key={item.project}>
                  <div className="timeline-marker">{index === 0 ? <BriefcaseBusiness size={17} /> : <span />}</div>
                  <div className="timeline-content">
                    <div className="timeline-heading">
                      <div>
                        <div className="role-line">
                          <h3>{item.role}</h3>
                          {item.current && <span className="current-pill"><span /> CURRENT</span>}
                        </div>
                        <p className="project-name">{item.project}</p>
                      </div>
                      <div className="timeline-meta"><span>{item.date}</span><span>{item.location}</span></div>
                    </div>
                    <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="expertise section-pad" id="expertise">
          <div className="section-wrap">
            <SectionHeading eyebrow="WHAT I BRING TO THE TABLE" title="Turning platform potential into progress">
              A few of the ways I help teams get more from their ServiceNow platform.
            </SectionHeading>
            <div className="highlight-grid">
              {highlights.map(({ number, icon: Icon, title, description, tags }) => (
                <article className="highlight-card" key={title}>
                  <div className="highlight-top"><span>{number}</span><Icon size={20} /></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="tag-row">{tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                </article>
              ))}
            </div>
            <div className="skills-block">
              <div className="skills-intro">
                <span className="eyebrow">MY TOOLKIT</span>
                <h3>Skills &amp; tools</h3>
                <p>Practical experience across the platform, from configuration through delivery.</p>
              </div>
              <div className="skill-groups">
                {skillGroups.map(({ icon: Icon, title, skills }) => (
                  <article className="skill-group" key={title}>
                    <h4><Icon size={16} />{title}</h4>
                    <div className="tag-row">{skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="credentials section-pad" id="credentials">
          <div className="section-wrap">
            <SectionHeading eyebrow="ALWAYS LEARNING" title="Credentials & education">
              Certifications and learning that keep my platform and AI skills moving forward.
            </SectionHeading>
            <div className="credentials-layout">
              <div className="credential-panel">
                <div className="panel-title"><Award size={19} /><h3>Professional certifications</h3></div>
                <div className="credential-list">
                  {professionalCredentials.map((credential, index) => (
                    <div className="credential-row" key={credential}>
                      <span className="credential-number">0{index + 1}</span><span>{credential}</span><Check size={15} />
                    </div>
                  ))}
                </div>
                <div className="credential-subtitle">Micro-certifications &amp; suite credentials</div>
                <div className="tag-row credential-tags">{microCredentials.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
                <div className="credential-subtitle">Accreditations</div>
                <div className="tag-row credential-tags">{accreditations.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
              </div>
              <aside className="education-card">
                <div className="education-icon"><GraduationCap size={22} /></div>
                <span className="eyebrow">EDUCATION</span>
                <h3>Computer Science<br />&amp; Engineering</h3>
                <p>Lovely Professional University<br />Punjab, India</p>
                <div className="education-bottom"><span>B.Tech · 2019 — 2023</span><strong>8.30 CGPA</strong></div>
              </aside>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-card section-wrap">
            <div className="contact-copy">
              <span className="eyebrow">HAVE A PLATFORM CHALLENGE?</span>
              <h2>Let&apos;s make<br /><span>work flow.</span></h2>
              <p>Whether you&apos;re improving a workflow or connecting systems, I&apos;d love to hear what you&apos;re building.</p>
              <a className="button button-light" href="mailto:bipasha.d024@gmail.com">
                Start a conversation <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="contact-details">
              <a href="mailto:bipasha.d024@gmail.com"><span className="contact-icon"><Mail size={17} /></span><span><small>EMAIL</small>bipasha.d024@gmail.com</span><ArrowUpRight size={16} /></a>
              <a href="tel:+918287649754"><span className="contact-icon"><Phone size={17} /></span><span><small>PHONE</small>+91 82876 49754</span><ArrowUpRight size={16} /></a>
              <a href="https://www.linkedin.com/in/bipasha04" target="_blank" rel="noreferrer"><span className="contact-icon linkedin-icon">in</span><span><small>LINKEDIN</small>linkedin.com/in/bipasha04</span><ArrowUpRight size={16} /></a>
              <div className="contact-location"><MapPin size={16} /> Based in Gurugram, India</div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <a className="brand" href="#home"><span className="brand-mark">bd.</span><span className="brand-name">Bipasha Das</span></a>
          <span>Thoughtful platforms. Better workdays.</span>
          <span>© {new Date().getFullYear()} Bipasha Das</span>
        </div>
      </footer>
    </>
  );
}

export default App;
