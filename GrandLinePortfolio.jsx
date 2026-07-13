import React, { useState, useEffect, useRef } from "react";
import {
  Anchor, Compass, Shield, Sword, Terminal, Mail, Phone,
  ChevronDown, Menu, X, Radio, MapPin, Scroll, Skull, Flag,
  Code2, Database, Server, Wrench, Star, ExternalLink,
  GitGraph
} from "lucide-react";
import "./styles.css";

/* ---------------------------------------------------------
   DESIGN TOKENS
   bg-primary: #000000 (deep night sea)
   bg-secondary: #0A0A0A (panel navy)
   accent gold: #D4AF37 / #F4C542 (bounty ink)
   text: #E7ECF5 (silver-white) / #8B96AD (muted)
   danger seal: #7A1E1E (wax stamp, used sparingly)
--------------------------------------------------------- */

const useOnScreen = (ref) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
};

const Reveal = ({ children, className = "" }) => {
  const ref = useRef(null);
  const visible = useOnScreen(ref);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        } ${className}`}
    >
      {children}
    </div>
  );
};

const SectionLabel = ({ eyebrow, title }) => (
  <div className="mb-12 text-center">
    <p className="text-xs tracking-[0.35em] uppercase text-amber-400/80 font-semibold mb-3">
      {eyebrow}
    </p>
    <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 tracking-tight">
      {title}
    </h2>
    <div className="mt-4 mx-auto w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
  </div>
);

/* Ticking bounty number — signature hero element */
const BountyCounter = () => {
  const [value, setValue] = useState(0);
  const target = 850000000;
  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 1800;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.floor(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span className="tabular-nums">฿{value.toLocaleString()}</span>
  );
};

const NAV = ["About", "Arsenal", "Bounties", "Voyage", "Snail"];

/* Decorative rope divider between sections */
const RopeDivider = () => (
  <div className="flex items-center justify-center gap-3 py-2" aria-hidden="true">
    <span className="h-px w-16 bg-gradient-to-r from-transparent to-amber-400/40" />
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="12" stroke="#D4AF37" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
      <path d="M14 7v14M7 14h14" stroke="#D4AF37" strokeWidth="1" opacity="0.5" />
    </svg>
    <span className="h-px w-16 bg-gradient-to-l from-transparent to-amber-400/40" />
  </div>
);

/* Jolly Roger emblem — crossed swords behind a skull, hero signature mark */
const JollyRoger = ({ size = 72 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
    <line x1="14" y1="86" x2="86" y2="14" stroke="#D4AF37" strokeWidth="3" opacity="0.85" />
    <line x1="14" y1="14" x2="86" y2="86" stroke="#D4AF37" strokeWidth="3" opacity="0.85" />
    <path d="M14 86 4 92 8 82Z" fill="#D4AF37" opacity="0.85" />
    <path d="M86 14 96 8 92 18Z" fill="#D4AF37" opacity="0.85" />
    <path d="M14 14 4 8 8 18Z" fill="#D4AF37" opacity="0.85" />
    <path d="M86 86 96 92 92 82Z" fill="#D4AF37" opacity="0.85" />
    <circle cx="50" cy="46" r="22" fill="#000000" stroke="#D4AF37" strokeWidth="2.5" />
    <circle cx="41" cy="43" r="4" fill="#D4AF37" />
    <circle cx="59" cy="43" r="4" fill="#D4AF37" />
    <path d="M38 56q12 8 24 0" stroke="#D4AF37" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M42 62l-3 8M50 64v9M58 62l3 8" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function GrandLinePortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const skillGroups = [
    {
      title: "Observation Haki",
      subtitle: "Frontend Mastery",
      icon: Compass,
      items: ["HTML5", "CSS3", "JavaScript", "React"],
    },
    {
      title: "Armament Haki",
      subtitle: "Backend Engineering",
      icon: Shield,
      items: ["Node.js", "Express.js", "Spring Boot", "REST APIs"],
    },
    {
      title: "Devil Fruit Power",
      subtitle: "Databases",
      icon: Database,
      items: ["MySQL", "PostgreSQL", "MongoDB (learning)"],
    },
    {
      title: "Conqueror's Foundation",
      subtitle: "Core Concepts",
      icon: Terminal,
      items: ["Data Structures", "DBMS", "OOP", "Java", "C", "Python"],
    },
  ];

  const projects = [
    {
      title: "AI Health Therapist",
      tagline: "Full Stack Web Application",
      desc: "An AI-powered emotional support chat application with secure authentication and persistent storage, integrating the Groq LLaMA model for real-time conversation.",
      stack: ["Node.js", "Express.js", "Prisma ORM", "MySQL", "JWT", "Groq API"],
      bounty: "500,000,000",
      status: "Captured",
    },
    {
      title: "Dogify",
      tagline: "AI Dog Breed Classifier",
      desc: "An AI-based web application that classifies dog breeds from uploaded images, complete with authentication and a user dashboard.",
      stack: ["Node.js", "Express.js", "React", "MongoDB"],
      bounty: "320,000,000",
      status: "Captured",
    },
    {
      title: "Student Feedback & LMS",
      tagline: "Spring Boot Backend",
      desc: "A layered backend built with Spring Boot and REST APIs for a Learning Management System, with PostgreSQL integration currently underway.",
      stack: ["Spring Boot", "Spring Data JPA", "Spring Security", "PostgreSQL", "Maven"],
      bounty: "410,000,000",
      status: "Still at Sea",
    },
  ];

  const voyage = [
    {
      year: "Sep 2023 – Present",
      title: "R.M.K Engineering College",
      subtitle: "B.Tech, Computer Science & Business Systems · CGPA 7.79",
      place: "Chennai, India",
      icon: Flag,
    },
    {
      year: "WordPress Internship",
      title: "SocialMM",
      subtitle: "Customized & maintained WordPress sites, frontend development and content integration",
      place: "Remote",
      icon: Anchor,
    },
    {
      year: "Jun 2022 – Apr 2023",
      title: "Vidya Mandir MHSS",
      subtitle: "Higher Secondary Certificate · 478/600",
      place: "Thiruvallur, India",
      icon: Compass,
    },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-neutral-200 font-sans selection:bg-amber-400/30">
      {/* NAV */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#000000]/90 backdrop-blur-md border-b border-amber-400/10" : "bg-transparent"
          }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-2 font-display font-bold text-lg text-amber-400 tracking-wide"
          >
            <span className="relative inline-flex">
              <Anchor size={20} />
              <Skull size={11} className="absolute -top-1.5 -right-2 text-amber-400" />
            </span>
            MONESH B.
          </button>
          <div className="hidden md:flex items-center gap-8">
            {NAV.map((n) => (
              <button
                key={n}
                onClick={() => scrollTo(n.toLowerCase())}
                className="text-sm text-neutral-300 hover:text-amber-400 transition-colors tracking-wide"
              >
                {n}
              </button>
            ))}
          </div>
          <button
            className="md:hidden text-neutral-200"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#0A0A0A] border-t border-amber-400/10 px-6 py-4 flex flex-col gap-4">
            {NAV.map((n) => (
              <button
                key={n}
                onClick={() => scrollTo(n.toLowerCase())}
                className="text-left text-sm text-neutral-300 hover:text-amber-400"
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center bg-ocean skull-grid overflow-hidden px-6 pt-24"
      >
        <Compass
          className="absolute -right-24 -top-16 text-amber-400/5 compass-spin"
          size={420}
          strokeWidth={0.6}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <JollyRoger size={68} />
          </div>
          <p className="inline-flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-amber-400/80 font-semibold mb-6 border border-amber-400/25 rounded-full px-4 py-1.5">
            <Scroll size={14} /> Wanted — Dead or Hired
          </p>
          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-neutral-50 leading-tight tracking-tight">
            Captain of the
            <span className="block text-amber-400">Codebase</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Sailing the digital seas, conquering bugs, and building legendary web apps.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <div className="border border-amber-400/30 bg-[#0A0A0A]/60 rounded-lg px-6 py-3">
              <p className="text-[10px] tracking-[0.25em] uppercase text-neutral-500 mb-1">Current Bounty</p>
              <p className="font-display text-2xl text-amber-400 font-bold">
                <BountyCounter />
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => scrollTo("bounties")}
              className="group flex items-center gap-2 bg-amber-400 text-[#000000] font-semibold px-7 py-3 rounded-lg hover:bg-amber-300 transition-all hover:scale-[1.03] shadow-[0_0_0_1px_rgba(212,175,55,0.4)]"
            >
              View My Bounties
              <ChevronDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("snail")}
              className="flex items-center gap-2 border border-neutral-600 text-neutral-200 font-semibold px-7 py-3 rounded-lg hover:border-amber-400/60 hover:text-amber-400 transition-all"
            >
              Send a Den Den Mushi
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 border-t border-amber-400/10">
        <div className="max-w-4xl mx-auto">
          <SectionLabel eyebrow="The Crew's Lore" title="About Me" />
          <Reveal>
            <div className="bg-[#0A0A0A] border border-neutral-800 rounded-2xl p-8 sm:p-10">
              <p className="text-neutral-300 leading-relaxed text-lg">
                I'm <span className="text-amber-400 font-semibold">Monesh B</span>, a Computer Science
                & Business Systems student at R.M.K Engineering College, Chennai — charting a course
                through full-stack development one commit at a time. My log pose points toward
                building things that matter: an AI-powered emotional support app, an image
                classifier that tells a Labrador from a Husky, and backend systems built to
                survive a storm.
              </p>
              <p className="mt-4 text-neutral-300 leading-relaxed text-lg">
                Between JavaScript and Java, React and Spring Boot, I've crossed over
                <span className="text-amber-400"> 3,300+ problems</span> solved across Skillrack,
                GeeksforGeeks, and LeetCode — proof that I don't turn back when the seas get rough.
                Every project is a new island; every bug, a Sea King worth defeating.
              </p>
            </div>
          </Reveal>
        </div>
        <RopeDivider />
      </section>

      {/* SKILLS / ARSENAL */}
      <section id="arsenal" className="py-24 px-6 bg-[#050505] border-t border-amber-400/10">
        <div className="max-w-6xl mx-auto">
          <SectionLabel eyebrow="Devil Fruit & Haki Powers" title="The Arsenal" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} className={`delay-[${i * 100}ms]`}>
                <div className="h-full bg-[#0A0A0A] border border-neutral-800 rounded-2xl p-6 hover:border-amber-400/40 transition-all hover:-translate-y-1">
                  <g.icon className="text-amber-400 mb-4" size={28} strokeWidth={1.5} />
                  <h3 className="font-display font-bold text-neutral-50 text-lg">{g.title}</h3>
                  <p className="text-xs uppercase tracking-wider text-neutral-500 mb-4">{g.subtitle}</p>
                  <ul className="space-y-2">
                    {g.items.map((it) => (
                      <li key={it} className="text-sm text-neutral-300 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-amber-400/70" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <RopeDivider />
      </section>

      {/* PROJECTS / BOUNTIES */}
      <section id="bounties" className="py-24 px-6 border-t border-amber-400/10">
        <div className="max-w-6xl mx-auto">
          <SectionLabel eyebrow="Active Bounties" title="The Plunder" />
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <Reveal key={p.title}>
                <div className="group h-full flex flex-col bg-[#0A0A0A] border border-neutral-800 rounded-2xl p-6 hover:border-amber-400/50 transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_-10px_rgba(212,175,55,0.25)]">
                  <div className="flex items-start justify-between mb-3">
                    <Sword className="text-amber-400" size={22} strokeWidth={1.5} />
                    <span
                      className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-full border ${p.status === "Captured"
                          ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/5"
                          : "border-amber-400/30 text-amber-400 bg-amber-400/5"
                        }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-neutral-50">{p.title}</h3>
                  <p className="text-xs uppercase tracking-wider text-amber-400/70 mb-3">{p.tagline}</p>
                  <p className="text-sm text-neutral-400 leading-relaxed flex-1">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] px-2 py-1 rounded-md bg-neutral-800/70 text-neutral-300 border border-neutral-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 pt-4 border-t border-neutral-800 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-neutral-500">Bounty Value</p>
                      <p className="font-display font-bold text-amber-400">฿{p.bounty}</p>
                    </div>
                    <Star size={16} className="text-neutral-600 group-hover:text-amber-400 transition-colors" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <RopeDivider />
      </section>

      {/* VOYAGE / TIMELINE */}
      <section id="voyage" className="py-24 px-6 bg-[#050505] border-t border-amber-400/10">
        <div className="max-w-3xl mx-auto">
          <SectionLabel eyebrow="The Log Pose" title="Voyage History" />
          <div className="relative pl-8 border-l border-neutral-800">
            {voyage.map((v, i) => (
              <Reveal key={v.title} className="relative mb-10 last:mb-0">
                <span className="absolute -left-[41px] top-0 w-8 h-8 rounded-full bg-[#0A0A0A] border border-amber-400/40 flex items-center justify-center">
                  <v.icon size={14} className="text-amber-400" />
                </span>
                <p className="text-xs uppercase tracking-wider text-amber-400/70 mb-1">{v.year}</p>
                <h3 className="font-display font-bold text-neutral-50 text-lg">{v.title}</h3>
                <p className="text-sm text-neutral-400 mt-1">{v.subtitle}</p>
                <p className="text-xs text-neutral-500 flex items-center gap-1 mt-2">
                  <MapPin size={12} /> {v.place}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#0A0A0A] border border-neutral-800 rounded-xl p-5">
                <p className="text-xs uppercase tracking-wider text-amber-400/70 mb-2 flex items-center gap-2">
                  <Skull size={14} /> Certifications
                </p>
                <p className="text-sm text-neutral-300">Oracle AI Vector Search Professional</p>
              </div>
              <div className="bg-[#0A0A0A] border border-neutral-800 rounded-xl p-5">
                <p className="text-xs uppercase tracking-wider text-amber-400/70 mb-2 flex items-center gap-2">
                  <Flag size={14} /> Grand Line Events
                </p>
                <p className="text-sm text-neutral-300">E-Summit Hackathon — IIT Madras</p>
                <p className="text-sm text-neutral-300">ABACUS'25 — Anna University</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT / DEN DEN MUSHI */}
      <section id="snail" className="py-24 px-6 border-t border-amber-400/10">
        <div className="max-w-2xl mx-auto text-center">
          <SectionLabel eyebrow="Send a Transponder Snail" title="Get In Touch" />
          <Reveal>
            <div className="bg-[#0A0A0A] border border-neutral-800 rounded-2xl p-8 sm:p-10">
              <Radio className="mx-auto text-amber-400 mb-6" size={36} strokeWidth={1.5} />
              <p className="text-neutral-400 mb-8">
                Whether it's a crew opening, a collaboration, or just a chat about the Grand
                Line of software engineering — my Den Den Mushi is always ringing.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                <a
                  href="mailto:moneshharish2357@gmail.com"
                  className="flex flex-col items-center gap-2 bg-[#050505] border border-neutral-800 rounded-xl p-5 hover:border-amber-400/50 transition-all hover:-translate-y-0.5"
                >
                  <Mail size={20} className="text-amber-400" />
                  <span className="text-xs text-neutral-300">Email</span>
                </a>
                <a
                  href="tel:+916381007516"
                  className="flex flex-col items-center gap-2 bg-[#050505] border border-neutral-800 rounded-xl p-5 hover:border-amber-400/50 transition-all hover:-translate-y-0.5"
                >
                  <Phone size={20} className="text-amber-400" />
                  <span className="text-xs text-neutral-300">Call</span>
                </a>
                <a
                  href="https://github.com/Monesh-11"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center gap-2 bg-[#050505] border border-neutral-800 rounded-xl p-5 hover:border-amber-400/50 transition-all hover:-translate-y-0.5"
                >
                  <GitGraph size={20} className="text-amber-400" />
                  <span className="text-xs text-neutral-300">GitHub</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-neutral-900 text-center">
        <p className="text-xs text-neutral-600 flex items-center justify-center gap-2">
          <Anchor size={12} /> Monesh B — Crew of the Grand Line Engineer, {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
