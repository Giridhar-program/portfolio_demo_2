"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence,
} from "framer-motion";

/* ─── Data ─────────────────────────────────────────────── */
const SERVICES = [
  { num: "01", title: "Creative Direction",
    desc: "Defining the vision before anyone builds a thing. The work of making decisions that hold under pressure — and look inevitable in retrospect.",
    tags: ["Vision Architecture", "Campaign Strategy", "Creative Leadership"] },
  { num: "02", title: "Brand Identity",
    desc: "Systems that hold shape under pressure. Marks that mean something at every size, in every context, without needing explanation.",
    tags: ["Visual Systems", "Logomarks", "Brand Language"] },
  { num: "03", title: "Digital Strategy",
    desc: "Where the message goes and why it lands. Audience mechanics, channel logic, and the structural decisions that make reach meaningful.",
    tags: ["Audience Architecture", "Channel Strategy", "Content Systems"] },
  { num: "04", title: "Art Direction",
    desc: "The frame that makes everything inside it matter. Directing image, motion, and space so that the first second does the work of a thousand words.",
    tags: ["Image Direction", "Motion Language", "Visual Editing"] },
  { num: "05", title: "Systems Design",
    desc: "Structure that scales without losing its edge. Design systems, component libraries, and the operational layer that makes creative work reproducible.",
    tags: ["Design Systems", "Component Logic", "Scale Architecture"] },
];

const MANIFESTO =
  "Systems that know what they are don't apologize for it. Every decision is legible. Every constraint is intentional. The work is the argument. Nothing else needs to be said.";

const MARQUEE_ITEMS = [
  "Creative Direction", "Brand Identity", "Digital Strategy",
  "Art Direction", "Systems Design", "Creative Direction",
  "Brand Identity", "Digital Strategy", "Art Direction", "Systems Design",
];

const STATS = [
  { val: "12+", label: "Years of practice" },
  { val: "40+", label: "Brands defined" },
  { val: "03",  label: "Continents active" },
];

/* ─── Custom Cursor ─────────────────────────────────────── */
function GiriCursor() {
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const cx = useSpring(mx, { damping: 22, stiffness: 280, mass: 0.5 });
  const cy = useSpring(my, { damping: 22, stiffness: 280, mass: 0.5 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); };
    window.addEventListener("mousemove", move);
    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);
    const targets = document.querySelectorAll("a, button");
    targets.forEach(el => { el.addEventListener("mouseenter", onEnter); el.addEventListener("mouseleave", onLeave); });
    return () => {
      window.removeEventListener("mousemove", move);
      targets.forEach(el => { el.removeEventListener("mouseenter", onEnter); el.removeEventListener("mouseleave", onLeave); });
    };
  }, [mx, my]);

  return (
    <motion.div className="giri-cursor" style={{ x: cx, y: cy }}
      animate={{ scale: hovered ? 4 : 1, opacity: hovered ? 0.25 : 0.7 }}
      transition={{ duration: 0.2 }} />
  );
}

/* ─── Scramble hook ─────────────────────────────────────── */
function useScramble(target: string, delay = 300) {
  const [display, setDisplay] = useState(target.split("").map(() => "?"));
  const [done, setDone] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setDisplay(target.split("")); setDone(true); return; }
    let frame = 0; const maxF = 12; const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const timer = setTimeout(() => {
      const id = setInterval(() => {
        frame++;
        setDisplay(target.split("").map((ch, i) => frame >= maxF - 2 ? ch : frame > i * 2 ? ch : ABC[Math.floor(Math.random() * 26)]));
        if (frame >= maxF) { clearInterval(id); setDone(true); }
      }, 55);
    }, delay);
    return () => clearTimeout(timer);
  }, [target, delay]);
  return { display, done };
}

/* ─── Nav ───────────────────────────────────────────────── */
function GiriNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <nav className={`giri-nav${scrolled ? " giri-nav--scrolled" : ""}`} role="navigation" aria-label="Primary">
        <div className="giri-nav__logo">GIRI</div>
        <div className="giri-nav__links">
          {["Expertise", "Approach", "Contact"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="giri-nav__link">{l}</a>
          ))}
        </div>
        <button className={`giri-nav__toggle${open ? " giri-nav__toggle--open" : ""}`}
          onClick={() => setOpen(p => !p)} aria-expanded={open} aria-label="Toggle navigation">
          <span className="giri-nav__toggle-bar" /><span className="giri-nav__toggle-bar" />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div className="giri-overlay giri-overlay--open"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 34px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 34px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 34px)" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            role="dialog" aria-modal="true">
            <div>
              {["Expertise", "Approach", "Contact"].map((l, i) => (
                <motion.a key={l} href={`#${l.toLowerCase()}`} className="giri-overlay__link"
                  onClick={close}
                  initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.08, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}>
                  {l}
                </motion.a>
              ))}
            </div>
            <div className="giri-overlay__meta">
              <span>GIRI</span><span>Creative Direction &amp; Digital Systems</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Hero ──────────────────────────────────────────────── */
function GiriHero() {
  const { display, done } = useScramble("GIRI", 300);
  const lv = {
    hidden: { opacity: 0, y: 52, rotateX: -18 },
    visible: (i: number) => ({ opacity: 1, y: 0, rotateX: 0,
      transition: { delay: 0.05 * i + 0.7, duration: 0.72, ease: [0.16, 1, 0.3, 1] as const } }),
  };
  return (
    <section className="giri-hero" id="hero" aria-label="Introduction">
      {/* Cinematic portrait */}
      <div className="giri-hero__img-panel">
        <div className="giri-hero__img-overlay" />
      </div>

      <motion.div className="giri-hero__eyebrow"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 0.6 }}>
        GIRI — Creative Direction
      </motion.div>

      <h1 className="giri-hero__name" aria-label="Giri">
        {display.map((ch, i) => (
          <motion.span key={i} className="giri-hero__letter" custom={i}
            variants={lv} initial="hidden" animate={done ? "visible" : "hidden"}>{ch}</motion.span>
        ))}
      </h1>

      <motion.p className="giri-hero__descriptor"
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
        Creative Direction — Digital Systems
      </motion.p>

      <div className="giri-hero__bottom-row" aria-hidden="true">
        <span className="giri-hero__scroll-line" />
        <span className="giri-hero__scroll">Scroll</span>
      </div>
    </section>
  );
}

/* ─── Marquee ───────────────────────────────────────────── */
function GiriMarquee() {
  const all = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="giri-marquee" aria-hidden="true">
      <div className="giri-marquee__track">
        {all.map((item, i) => (
          <span key={i} className="giri-marquee__word">
            {item}{i < all.length - 1 && <span className="giri-marquee__sep">&nbsp;—&nbsp;</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Services ──────────────────────────────────────────── */
function GiriServices() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const toggle = (i: number) => setOpenIdx(p => p === i ? null : i);

  return (
    <section className="giri-services" id="expertise" aria-label="Services">
      <div className="giri-services__header">
        <span className="giri-services__label">Selected Expertise</span>
        <span className="giri-services__count">2024</span>
      </div>
      <ul role="list">
        {SERVICES.map((s, i) => {
          const isOpen = openIdx === i;
          const isDimmed = openIdx !== null && !isOpen;
          return (
            <motion.li key={s.num}
              className={`giri-service${isOpen ? " giri-service--open" : ""}${isDimmed ? " giri-service--dimmed" : ""}`}
              initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: isDimmed ? 0.2 : 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
              <button className="giri-service__trigger" onClick={() => toggle(i)}
                aria-expanded={isOpen} id={`svc-${i}`}>
                <span className="giri-service__num">{s.num}</span>
                <span className="giri-service__title">{s.title}</span>
                <span className="giri-service__arrow" aria-hidden="true">→</span>
              </button>
              <div className={`giri-service__body${isOpen ? " giri-service__body--open" : ""}`}
                role="region" aria-labelledby={`svc-${i}`}>
                <div className="giri-service__inner">
                  <div className="giri-service__content">
                    <p className="giri-service__desc">{s.desc}</p>
                    <div className="giri-service__tags">
                      {s.tags.map(t => <span key={t} className="giri-service__tag">{t}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

/* ─── Philosophy — word-by-word + cinematic BG ──────────── */
function GiriPhilosophy() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.2"] });
  const words = MANIFESTO.split(" ");
  /* BG fades in as words reveal */
  const bgOpacity = useTransform(scrollYProgress, [0.05, 0.7], [0, 0.58]);

  return (
    <section className="giri-philosophy" id="approach" aria-label="Approach" ref={ref}>
      {/* Temple photo — fades in with the manifesto */}
      <motion.div className="giri-philosophy__bg" style={{ opacity: bgOpacity }}>
        <div className="giri-philosophy__bg-overlay" />
      </motion.div>

      <span className="giri-philosophy__section-label">Approach — 03</span>
      <div className="giri-philosophy__text" aria-label={MANIFESTO}>
        {words.map((word, i) => {
          const band = 1 / words.length;
          const start = Math.min(i * band * 0.9, 0.85);
          const end = Math.min(start + band * 1.8, 1);
          return <ScrollWord key={i} word={word} progress={scrollYProgress} start={start} end={end} />;
        })}
      </div>
    </section>
  );
}

function ScrollWord({ word, progress, start, end }: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  start: number; end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.08, 1]);
  const color = useTransform(progress, [start, end], ["#38383E", "#F4F4F6"]);
  return <motion.span className="giri-word" style={{ opacity, color }}>{word}{" "}</motion.span>;
}

/* ─── Evidence ──────────────────────────────────────────── */
function GiriEvidence() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.4"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"]);
  const contentOpacity = useTransform(scrollYProgress, [0.25, 1], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.25, 1], [28, 0]);

  return (
    <section className="giri-evidence" id="evidence" aria-label="Evidence" ref={ref}>
      <div className="giri-evidence__bg" />
      <motion.div className="giri-evidence__number" style={{ clipPath }} aria-hidden="true">07</motion.div>
      <motion.div className="giri-evidence__content" style={{ opacity: contentOpacity, y: contentY }}>
        <div className="giri-evidence__stats">
          {STATS.map(s => (
            <div key={s.val} className="giri-evidence__stat">
              <div className="giri-evidence__val">{s.val}</div>
              <div className="giri-evidence__stat-label">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="giri-evidence__quote">
          <p className="giri-evidence__quote-text">&ldquo;The kind of thinking that changes how a room sees itself.&rdquo;</p>
          <span className="giri-evidence__quote-attr">— Collaborator, undisclosed</span>
        </div>
      </motion.div>
    </section>
  );
}

/* ─── Contact ───────────────────────────────────────────── */
function GiriContact() {
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const rectRef = useRef<SVGRectElement>(null);
  const [perim, setPerim] = useState(0);

  useEffect(() => {
    function calc() {
      if (!ctaRef.current || !rectRef.current) return;
      const w = ctaRef.current.offsetWidth; const h = ctaRef.current.offsetHeight;
      rectRef.current.setAttribute("width", String(w)); rectRef.current.setAttribute("height", String(h));
      const p = 2 * (w + h); setPerim(p);
      rectRef.current.style.strokeDasharray = String(p); rectRef.current.style.strokeDashoffset = String(p);
    }
    calc(); window.addEventListener("resize", calc); return () => window.removeEventListener("resize", calc);
  }, []);

  const traceIn = () => { if (!rectRef.current || !perim) return; rectRef.current.style.transition = "stroke-dashoffset 680ms cubic-bezier(0.16,1,0.3,1)"; rectRef.current.style.strokeDashoffset = "0"; };
  const traceOut = () => { if (!rectRef.current || !perim) return; rectRef.current.style.transition = "stroke-dashoffset 440ms ease-in"; rectRef.current.style.strokeDashoffset = String(perim); };

  return (
    <section className="giri-contact" id="contact" aria-label="Contact">
      <div className="giri-contact__bg" />
      <div className="giri-contact__bg-overlay" />

      <motion.div className="giri-contact__meta"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <span className="giri-contact__label">Get in Touch</span>
        <span className="giri-contact__idx">05</span>
      </motion.div>

      <motion.a href="mailto:hello@giri.studio" className="giri-contact__email"
        initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}>
        hello@giri.studio
      </motion.a>

      <motion.a ref={ctaRef} href="mailto:hello@giri.studio" className="giri-contact__cta"
        onMouseEnter={traceIn} onMouseLeave={traceOut}
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}>
        <span>Start a Conversation</span>
        <svg className="giri-cta-svg" aria-hidden="true" focusable="false">
          <rect ref={rectRef} className="giri-cta-rect" x="0" y="0" />
        </svg>
      </motion.a>

      <footer className="giri-footer">
        <span>GIRI</span>
        <span>Creative Direction &amp; Digital Systems</span>
        <span>&copy; 2024</span>
      </footer>
    </section>
  );
}

/* ─── Page ──────────────────────────────────────────────── */
export default function GiriPage() {
  return (
    <div className="giri-root">
      <div className="giri-grain" aria-hidden="true" />
      <GiriCursor />
      <GiriNav />
      <main>
        <GiriHero />
        <GiriMarquee />
        <GiriServices />
        <GiriPhilosophy />
        <GiriEvidence />
        <GiriContact />
      </main>
    </div>
  );
}
