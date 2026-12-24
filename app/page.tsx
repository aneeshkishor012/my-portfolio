import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Code2,
  Cpu,
  Layers3,
  Zap,
  Boxes,
  Smartphone,
  Workflow,
  MoveUpRight,
} from "lucide-react";
import Contact from "./components/Contact";
import HomeBlogSection from "./components/blog/HomeBlogSection";
import StatusChip from "./components/StatusChip";
import { profile, experience, projects, skills } from "./content";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  className?: string;
};

function Section({ id, eyebrow, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`section-wrap scroll-mt-24 ${className}`}>
      <div className="section-inner mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <div className="section-content mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

const focusAreas = [
  {
    number: "01",
    label: "DESIGN THE EXPERIENCE",
    title: "Frontend engineering",
    text: "Responsive interfaces, reusable components and clear user journeys built with React, TypeScript and Next.js.",
    image: "/illustrations/frontend-engineering.svg",
    alt: "Vector illustration of frontend engineering with browser panels and reusable interface components",
    tags: ["React", "TypeScript", "Next.js", "UI architecture"],
  },
  {
    number: "02",
    label: "ENGINEER THE SYSTEM",
    title: "Software development",
    text: "Connected web and mobile applications, API integrations, data flows and backend services built to work together.",
    image: "/illustrations/software-architecture.svg",
    alt: "Vector illustration of software architecture connecting APIs, services and a database",
    tags: ["REST APIs", "Node.js", "React Native", "Databases"],
  },
  {
    number: "03",
    label: "CONNECT THE FACTORY",
    title: "Manufacturing IT / MES",
    text: "Manufacturing applications covering production, quality, inventory, dispatch, live dashboards and industrial-device data capture.",
    image: "/illustrations/smart-factory.svg",
    alt: "Isometric vector illustration of a smart factory, production line and MES monitoring dashboard",
    tags: ["MES workflows", "OEE / ANDON", "BLE", "TCP/IP"],
  },
];

const projectVisuals = [
  { label: "STUDENT WELLNESS", metric: "ASSESSMENT", bars: [38, 62, 47, 78, 56] },
  { label: "LOCAL COMMERCE", metric: "MOBILE APP", bars: [52, 40, 72, 58, 86] },
  { label: "PERSONAL MEDIA", metric: "WEB + ANDROID", bars: [44, 74, 55, 88, 66] },
];

const impactMetrics = [
  { n: "20+", t: "software projects", d: "Contributions across manufacturing, web and mobile." },
  { n: "10+", t: "production deployments", d: "Supporting real applications in production environments." },
  { n: "80+", t: "reusable UI modules", d: "Components and modules built across software projects." },
  { n: "3×", t: "performance improvement", d: "Up to 3× faster load and response times on constrained devices." },
];

const iconSet = [Code2, Cpu, Layers3, Zap, Boxes, Smartphone];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Home() {
  return (
    <>
      <section id="top" className="hero-section overflow-hidden">
        <div className="hero-gridlines" aria-hidden="true" />
        <div className="hero-glow hero-glow-a" aria-hidden="true" />
        <div className="hero-glow hero-glow-b" aria-hidden="true" />

        <div className="hero-grid mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-8 md:grid-cols-[1.08fr_.92fr] md:px-8 md:pb-20 md:pt-10">
          <div className="hero-copy-block relative z-10">
            <div className="hero-meta mb-7 flex flex-wrap items-center gap-3">
              <StatusChip />
              <span className="eyebrow">HUBLI, INDIA</span>
            </div>
            <p className="eyebrow hero-kicker mb-5">ANEESH KISHOR K <span> / </span>MES DEVELOPER · SOFTWARE ENGINEER</p>
            <h1 className="hero-title">
              Interfaces<br />
              <span>for the</span><br />
              real world<span className="hero-period">.</span>
            </h1>
            <p className="hero-copy mt-7 max-w-xl">
              I build responsive web and mobile applications, real-time dashboards and manufacturing software — bringing modern frontend engineering closer to the factory floor.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="button-primary" href="#projects">Explore selected work <ArrowUpRight size={16} /></a>
              <a className="button-secondary" href={basePath + profile.resume} download>Download resume <ArrowDown size={15} /></a>
            </div>
            <div className="hero-socials mt-8 flex items-center gap-3">
              <a aria-label="GitHub" className="social-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /></a>
              <a aria-label="LinkedIn" className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /></a>
              <a aria-label="Email" className="social-link" href={`mailto:${profile.email}`}><Mail size={17} /></a>
              <span className="micro-copy">LET&apos;S CONNECT <MoveUpRight size={12} /></span>
            </div>
          </div>

          {/* Portrait is intentionally visible on first paint and is never hidden by scroll-reveal logic. */}
          <div className="hero-visual" data-hero-visual>
            <div className="portrait-orbit portrait-orbit-a" aria-hidden="true" />
            <div className="portrait-orbit portrait-orbit-b" aria-hidden="true" />
            <div className="portrait-frame">
              <div className="portrait-label"><span>AK / PROFILE</span><span>HUBLI · IN</span></div>
              <Image
                src={`${basePath}/heroImg.png`}
                alt="Aneesh Kishor K — Software Engineer and MES Developer"
                width={207}
                height={460}
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 190px, (max-width: 1024px) 250px, 290px"
                className="hero-portrait"
              />
              <div className="portrait-foot"><span>CODE × SYSTEMS × INDUSTRY</span><span className="live-indicator" /></div>
            </div>
            <div className="hero-data-panel" aria-label="Engineering focus">
              <div className="data-panel-top"><span>CONNECTED SYSTEMS</span><span>LIVE / 01</span></div>
              <div className="data-line-chart" aria-hidden="true">
                <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
              </div>
              <div className="data-panel-bottom"><span>APPLICATION LAYER</span><b>FRONTEND → MES</b></div>
            </div>
            <div className="hero-factory-art" aria-hidden="true">
              <Image src={basePath + "/illustrations/smart-factory.svg"} alt="" width={150} height={105} />
            </div>
            <span className="hero-index">01 — 09 <i /> PORTFOLIO / 2026</span>
          </div>
        </div>

        <div className="hero-bottom mx-auto flex max-w-6xl items-center justify-between px-5 pb-5 md:px-8">
          <span className="eyebrow">SCROLL TO EXPLORE</span>
          <a href="#about" className="scroll-cue" aria-label="Scroll to about"><ArrowDown size={15} /></a>
          <span className="eyebrow">CODE / SYSTEMS / INDUSTRY</span>
        </div>
      </section>

      <Section id="about" eyebrow="A LITTLE ABOUT ME" title="Make complexity feel simple.">
        <div className="about-grid">
          <div className="about-lead" data-reveal>
            <p>I&apos;m a frontend engineer who enjoys turning complex workflows into clear, useful digital products. My work spans responsive interfaces, real-time dashboards, Android applications and integrations with industrial devices.</p>
            <p className="mt-5">I bring together product-minded frontend development and practical manufacturing-domain experience — from production planning and quality workflows to shop-floor monitoring.</p>
          </div>
          <div className="about-note" data-reveal>
            <span className="note-symbol">✳</span>
            <p>Useful software should feel simple to the people who depend on it — whether they&apos;re using a browser, a handheld device or a factory dashboard.</p>
            <span className="eyebrow mt-5 block">SOFTWARE ENGINEERING × INDUSTRY</span>
          </div>
        </div>
      </Section>

      <Section id="work" eyebrow="SELECTED IMPACT / BY THE NUMBERS" title="Work that makes a difference." className="impact-section">
        <div className="impact-intro" data-reveal>
          <p>Built for real workflows, shipped to real environments, and improved through practical engineering.</p>
          <span className="eyebrow">A FEW MEASURES OF THE WORK</span>
        </div>
        <div className="impact-grid">
          {impactMetrics.map((metric, index) => (
            <article className="impact-card" data-reveal key={metric.t}>
              <p className="impact-number" data-count={metric.n}>{metric.n}</p>
              <h3>{metric.t}</h3>
              <p>{metric.d}</p>
              <span className="impact-index">0{index + 1}</span>
            </article>
          ))}
        </div>
        <div className="impact-foot" data-reveal>
          <span>25+ MES web modules for one client</span>
          <span>50+ DQMS stations monitored</span>
          <span>30+ dashboard modules</span>
          <span>8+ React Native Android apps</span>
        </div>
      </Section>

      <Section id="experience" eyebrow="THE JOURNEY SO FAR" title="Experience built on delivery.">
        <div className="timeline" data-line-wrap>
          <span className="timeline-track" />
          <span className="timeline-progress" data-line />
          {experience.map((item, index) => (
            <article className="timeline-item" data-reveal key={item.role + item.period}>
              <span className="timeline-dot" />
              <div className="timeline-meta"><span>{item.period}</span><span>{index === 0 ? "CURRENT ROLE" : "FULL-TIME"}</span></div>
              <h3>{item.role}</h3>
              <p className="timeline-company">{item.org}</p>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="THE PRACTICE / THE TOOLKIT" title="Craft, then scale.">
        <div className="skills-layout">
          <div className="skills-intro" data-reveal>
            <p>From component architecture to connected-device experiences, I choose tools that help teams build maintainable products and ship with confidence.</p>
            <div className="skill-callout"><Workflow size={19} /><span>Currently exploring Angular, Jest and React Testing Library.</span></div>
          </div>
          <div className="skills-list">
            {skills.map((skill, index) => (
              <div className="skill-group" data-reveal key={skill.group}>
                <span className="skill-index">0{index + 1}</span>
                <div><h3>{skill.group}</h3><div className="skill-tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div></div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="focus" eyebrow="THREE CONNECTED DISCIPLINES" title="One developer. Three worlds.">
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-card" data-reveal key={area.number}>
              <div className="focus-art">
                <Image src={`${basePath}${area.image}`} alt={area.alt} width={640} height={440} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 360px" />
                <span className="focus-number">{area.number}</span>
              </div>
              <div className="focus-content">
                <span className="eyebrow">{area.label}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <div className="project-tags">{area.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="SELECTED BUILDS / 01—03" title="Useful is beautiful.">
        <div className="project-grid">
          {projects.map((project, index) => {
            const Icon = iconSet[index % iconSet.length];
            const visual = projectVisuals[index % projectVisuals.length];
            return (
              <article className="project-card" data-reveal key={project.title}>
                <div className="project-art">
                  <div className="project-art-top"><span>{visual.label}</span><span>0{index + 1} / 03</span></div>
                  <div className="project-chart" aria-hidden="true">{visual.bars.map((height, barIndex) => <i key={barIndex} style={{ height: `${height}%` }} />)}</div>
                  <div className="project-art-bottom"><span>{visual.metric}</span><Icon size={17} strokeWidth={1.5} /></div>
                </div>
                <div className="project-content">
                  <div className="flex items-start justify-between gap-3">
                    <h3>{project.title}</h3>
                    <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} className="project-link"><ArrowUpRight size={17} /></a>
                  </div>
                  <p>{project.text}</p>
                  <div className="project-tags">{project.stack.map((stackItem) => <span key={stackItem}>{stackItem}</span>)}</div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <HomeBlogSection />

      <section id="contact" className="contact-section scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="contact-panel" data-reveal>
            <div className="contact-panel-copy">
              <p className="eyebrow">HAVE A PROJECT OR AN OPPORTUNITY?</p>
              <h2>Have a system<br />worth <span>building?</span></h2>
              <p className="contact-copy">I&apos;m open to frontend engineering opportunities and conversations around web, mobile and manufacturing software.</p>
              <div className="contact-links">
                <a className="button-primary" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={16} /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-text-link">Connect on LinkedIn <ArrowUpRight size={14} /></a>
              </div>
              <div className="contact-socials mt-8 flex items-center gap-3">
                <a aria-label="GitHub" className="social-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /></a>
                <a aria-label="LinkedIn" className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /></a>
                <a aria-label="Email" className="social-link" href={`mailto:${profile.email}`}><Mail size={16} /></a>
              </div>
            </div>
            <div className="contact-form-wrap"><Contact /></div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-5 py-8 text-sm md:flex-row md:px-8">
          <span className="font-semibold">Aneesh Kishor K<span className="text-accent">.</span></span>
          <span>Designed &amp; built with curiosity. © 2026</span>
          <span className="font-mono text-xs text-mute">REACT · TYPESCRIPT · NEXT.JS · MES</span>
        </div>
      </footer>
    </>
  );
}
