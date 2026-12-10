import { useEffect, useRef, useState } from "react";

/* ----------------------------- CONTENT DATA ------------------------------ */
const ANIMATION_CSS = `
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}
@keyframes spin-slow {
  to { transform: rotate(360deg); }
}
@keyframes shimmer {
  to { background-position: 200% center; }
}
@keyframes sweep {
  from { transform: translateX(-120%); }
  to { transform: translateX(120%); }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-float { animation: float 6s ease-in-out infinite; }
.animate-spin-slow { animation: spin-slow 14s linear infinite; }
.text-shimmer {
  background-size: 200% auto;
  animation: shimmer 5s linear infinite;
}
.btn-sheen { position: relative; overflow: hidden; }
.btn-sheen::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent);
  transform: translateX(-120%);
  pointer-events: none;
}
.btn-sheen:hover::after { animation: sweep 0.8s ease; }
.hero-enter { animation: fade-up 0.8s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;
const SITE = {
  name: "Sachin",
  role: "Web Developer & WordPress Specialist",
  title: "Sachin | Web Developer & WordPress Specialist",
  description:
    "Sachin is a web developer and WordPress specialist building fast, secure, and SEO-friendly websites with React, Tailwind CSS, and custom WordPress development.",
  email: "sachinkhansali200@gmail.com",
  phone: "+918392999013",
  location: "Chandigarh, India",
  github: "https://github.com/khansali10",
  linkedin: "https://www.linkedin.com/in/sachin-khansali",
  resume: "/resume-sachin.pdf",
};

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

const SKILLS = [
  { group: "Frontend", items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"] },
  { group: "WordPress", items: ["Custom Themes", "Gutenberg Blocks", "Custom Post Types", "WooCommerce", "ACF", "REST API"] },
  { group: "Performance & SEO", items: ["Core Web Vitals", "Caching", "Image Optimization", "Technical SEO", "Schema Markup"] },
  { group: "Tools & Ops", items: ["Git / GitHub", "Vite", "cPanel & Hosting", "Staging Workflows", "Security Hardening"] },
];

const EXPERIENCE = [
  {
    role: "[Job Title]",
    company: "[Company Name]",
    period: "[Start Year] — [End Year / Present]",
    points: [
      "[Key achievement with measurable impact, e.g. improved load time by X%]",
      "[Responsibility or project delivered]",
      "[Collaboration or leadership highlight]",
    ],
  },
  {
    role: "[Previous Job Title]",
    company: "[Previous Company]",
    period: "[Start Year] — [End Year]",
    points: [
      "[Key achievement or delivered website]",
      "[Technology or process you improved]",
    ],
  },
];

const PROJECTS = [
  {
    title: "[Project Name 1]",
    type: "React · Tailwind",
    summary: "[One-sentence description of the problem solved and your role.]",
    image: "[project-1-thumbnail.jpg]",
    link: "[https://live-project-url.com]",
    featured: true,
  },
  {
    title: "[Project Name 2]",
    type: "WordPress · WooCommerce",
    summary: "[Short description of the store, outcome, or metric.]",
    image: "[project-2-thumbnail.jpg]",
    link: "[https://live-project-url.com]",
  },
  {
    title: "[Project Name 3]",
    type: "WordPress · Custom Theme",
    summary: "[Short description of the business goal and result.]",
    image: "[project-3-thumbnail.jpg]",
    link: "[https://live-project-url.com]",
  },
  {
    title: "[Project Name 4]",
    type: "Performance Optimization",
    summary: "[Before/after performance results, e.g. PageSpeed 42 → 96.]",
    image: "[project-4-thumbnail.jpg]",
    link: "[https://live-project-url.com]",
  },
];

const SERVICES = [
  {
    title: "WordPress Development",
    icon: "◈",
    desc: "Custom themes, plugins, Gutenberg blocks, and WooCommerce stores built to be fast and easy to manage.",
    points: ["Custom theme development", "Plugin development", "WooCommerce setup"],
    span: "md:col-span-2",
  },
  {
    title: "Performance Optimization",
    icon: "⚡",
    desc: "Improve Core Web Vitals, cut load times, and keep your site responsive on every device.",
    points: ["Caching & CDN setup", "Image & asset optimization", "Core Web Vitals audits"],
    span: "",
  },
  {
    title: "Migration & Maintenance",
    icon: "⟳",
    desc: "Safe site migrations, backups, security updates, and ongoing monitoring with zero downtime.",
    points: ["Hosting migrations", "Backup & staging", "Security & update care"],
    span: "",
  },
];

/* ------------------------------ HOOKS & HELPERS -------------------------- */

/** Fades an element in when it scrolls into view. Respects reduced motion. */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Sets document title and meta description on mount (SEO helper). */
function useSeo() {
  useEffect(() => {
    document.title = SITE.title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = SITE.description;
  }, []);
}

/* ------------------------------- COMPONENTS ------------------------------ */

const BentoCard = ({ children, className = "" }) => {
  const ref = useRef(null);

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-violet-400/40 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-violet-500/15 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(167,139,250,0.18), transparent 60%)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

const SectionHeading = ({ eyebrow, title }) => {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className="mb-12 max-w-2xl">
      <p
        className={`mb-3 text-sm font-medium uppercase tracking-[0.2em] text-violet-400 transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-serif text-4xl font-semibold tracking-tight text-white transition-all duration-700 ease-out md:text-5xl ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
        style={{ transitionDelay: "120ms" }}
      >
        {title}
      </h2>
    </div>
  );
};

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
      >
        <a href="#top" className="font-serif text-xl font-semibold text-white">
          {SITE.name}
          <span className="text-violet-400">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="relative text-sm text-zinc-400 transition-colors hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-violet-400 after:to-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
        >
          <span className="relative block h-3.5 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-white transition-transform duration-300 ${
                open ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-0.5 w-5 bg-white transition-transform duration-300 ${
                open ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden transition-all duration-500 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 pb-6">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={close}
                className="block rounded-xl px-4 py-3 text-lg text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

function Headshot() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto w-64 sm:w-72 lg:w-96">
      {/* Rotating gradient ring */}
      <div className="absolute -inset-3 animate-spin-slow rounded-[2rem] bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#e879f9,#8b5cf6)] opacity-60 blur-md" />
      <div className="relative animate-float">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-zinc-900 shadow-2xl shadow-violet-500/20">
          {!failed ? (
            <img
              src="/headshot.jpeg"
              alt="Sachin, Web Developer and WordPress Specialist"
              width="800"
              height="1000"
              fetchPriority="high"
              onError={() => setFailed(true)}
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div className="flex aspect-[4/5] w-full items-center justify-center text-sm text-zinc-500">
              The Picture
            </div>
          )}
        </div>

        {/* Floating badge */}
        <div className="absolute -bottom-4 -left-4 rounded-2xl border border-white/10 bg-zinc-950/90 px-4 py-3 shadow-xl backdrop-blur-md">
          <p className="text-xs text-zinc-500">Currently</p>
          <p className="flex items-center gap-2 text-sm font-medium text-white">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Open to work
          </p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 animate-pulse rounded-full bg-violet-600/30 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 animate-pulse rounded-full bg-cyan-500/20 blur-[120px] [animation-delay:1.5s]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <span className="hero-enter inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-zinc-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Available for freelance & full-time roles
          </span>

          <h1
            className="hero-enter mt-8 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            Hi, I'm{" "}
            <span className="text-shimmer bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              {SITE.name}
            </span>
            .
            <br />
            I build fast, beautiful websites.
          </h1>

          <p
            className="hero-enter mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400"
            style={{ animationDelay: "240ms" }}
          >
            A {SITE.role} crafting high-performance React interfaces and WordPress experiences
            that look premium, load quickly, and rank well.
          </p>

          <div
            className="hero-enter mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href="#contact"
              className="btn-sheen rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-7 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-violet-500/20 transition-all duration-300 hover:scale-[1.04] hover:shadow-violet-500/50"
            >
              Start a project
            </a>
            <a
              href={SITE.resume}
              download
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:border-violet-400/60 hover:bg-white/5 hover:shadow-lg hover:shadow-violet-500/10"
            >
              Download résumé
              <span className="transition-transform duration-300 group-hover:translate-y-1">↓</span>
            </a>
            <div className="flex items-center gap-3 pl-2">
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" />
                </svg>
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/5 hover:text-cyan-300"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-enter order-first lg:order-last" style={{ animationDelay: "200ms" }}>
          <Headshot />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeading eyebrow="About me" title="Design-minded engineer. Performance-obsessed." />
      </Reveal>
      <div className="grid gap-5 md:grid-cols-3">
        <Reveal className="md:col-span-2">
          <BentoCard className="h-full">
            <p className="text-lg leading-relaxed text-zinc-300">
              I'm {SITE.name}, a web developer and WordPress specialist based in{" "}
              {SITE.location}. I help businesses launch websites that are fast,
              accessible, and built to grow. [Add 2–3 sentences about your background,
              what drives your work, and who you help best.]
            </p>
            <p className="mt-4 leading-relaxed text-zinc-400">
              [Add a sentence about your approach to clean code, client communication,
              or how you measure success.]
            </p>
          </BentoCard>
        </Reveal>
        <Reveal delay={100}>
          <BentoCard className="flex h-full flex-col justify-between">
            <p className="text-sm uppercase tracking-widest text-zinc-500">Based in</p>
            <p className="mt-2 text-xl text-white">{SITE.location}</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div>
                <p className="font-serif text-4xl text-white">[X+]</p>
                <p className="text-xs text-zinc-500">Projects delivered</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-white">[X+]</p>
                <p className="text-xs text-zinc-500">Years experience</p>
              </div>
            </div>
          </BentoCard>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeading eyebrow="Technical skills" title="The stack I work with daily." />
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((group, i) => (
          <Reveal key={group.group} delay={i * 80}>
            <BentoCard className="h-full">
              <h3 className="mb-5 font-serif text-xl text-white">{group.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 transition-colors duration-300 hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </BentoCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeading eyebrow="Work experience" title="Where I've made an impact." />
      </Reveal>
      <div className="space-y-5">
        {EXPERIENCE.map((job, i) => (
          <Reveal key={i} delay={i * 100}>
            <BentoCard>
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-white">{job.role}</h3>
                  <p className="text-violet-300">{job.company}</p>
                </div>
                <p className="text-sm text-zinc-500">{job.period}</p>
              </div>
              <ul className="mt-5 space-y-2">
                {job.points.map((p, j) => (
                  <li key={j} className="flex gap-3 text-zinc-400">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </BentoCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeading eyebrow="Projects & portfolio" title="Selected websites and builds." />
      </Reveal>
      <div className="grid auto-rows-[minmax(260px,auto)] gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 80}
            className={p.featured ? "md:col-span-2 lg:col-span-2" : ""}
          >
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
              aria-label={`View project: ${p.title}`}
            >
              <BentoCard className="flex h-full flex-col justify-between">
                <div>
                  <div className="mb-5 flex h-40 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-600/30 via-zinc-900 to-cyan-500/20 transition-transform duration-700 group-hover:scale-[1.02]">
                    <span className="text-xs text-zinc-500">{p.image}</span>
                  </div>
                  <p className="text-xs uppercase tracking-widest text-cyan-300">{p.type}</p>
                  <h3 className="mt-2 font-serif text-2xl text-white">{p.title}</h3>
                  <p className="mt-2 text-zinc-400">{p.summary}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-white transition-all duration-300 group-hover:gap-3">
                  View project <span aria-hidden="true">→</span>
                </span>
              </BentoCard>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <SectionHeading eyebrow="Services" title="How I can help your website grow." />
      </Reveal>
      <div className="grid gap-5 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 100} className={s.span}>
            <BentoCard className="h-full">
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-cyan-400/20 text-xl text-white transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                {s.icon}
              </span>
              <h3 className="font-serif text-2xl text-white">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-zinc-400">{s.desc}</p>
              <ul className="mt-6 space-y-2 text-sm text-zinc-300">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <span className="text-cyan-300">✓</span> {pt}
                  </li>
                ))}
              </ul>
            </BentoCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <BentoCard className="overflow-hidden text-center md:p-16">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-cyan-500/10" />
          <p className="relative text-sm font-medium uppercase tracking-[0.2em] text-violet-400">
            Contact
          </p>
          <h2 className="relative mt-3 font-serif text-4xl text-white md:text-5xl">
            Let's build something <span className="italic text-cyan-300">exceptional.</span>
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-zinc-400">
            Have a project, a migration, or a performance problem? Send a message and I'll
            reply within 24 hours.
          </p>
          <div className="relative mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={`mailto:${SITE.email}`}
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-zinc-950 transition-transform duration-300 hover:scale-[1.03]"
            >
              {SITE.email}
            </a>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, "")}`}
              className="rounded-full border border-white/15 px-7 py-3 text-sm text-white transition-colors hover:bg-white/5"
            >
              {SITE.phone}
            </a>
          </div>
        </BentoCard>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-500 md:flex-row">
        <p>© {new Date().getFullYear()} {SITE.name}. Built with React & Tailwind CSS.</p>
        <div className="flex gap-6">
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">GitHub</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">LinkedIn</a>
          <a href={SITE.resume} download className="transition-colors hover:text-white">Résumé</a>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------------- APP ----------------------------------- */

export default function App() {
  useSeo();

  return (
    <div className="min-h-screen scroll-smooth bg-zinc-950 font-sans text-zinc-200 antialiased selection:bg-violet-500/40">
      <style>{ANIMATION_CSS}</style>
      {/* Subtle ambient gradient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.12),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(34,211,238,0.08),transparent_50%)]"
      />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/*
 * ---------------------------- SETUP NOTES -----------------------------
 * 1. Fonts: add to index.html <head>:
 *    <link rel="preconnect" href="https://fonts.googleapis.com">
 *    <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
 *    Then in tailwind.config.js extend theme.fontFamily:
 *      serif: ["Fraunces", "Georgia", "serif"],
 *      sans:  ["Inter", "system-ui", "sans-serif"],
 *
 * 2. SEO in index.html: add <meta name="description">, Open Graph tags,
 *    a canonical link, and JSON-LD Person schema for Sachin.
 *
 * 3. Performance: put images in /public as WebP/AVIF, add loading="lazy"
 *    for project thumbnails, and use Vite's build for code splitting.
 *
 * 4. Place your résumé at /public/resume-sachin.pdf.
 */
