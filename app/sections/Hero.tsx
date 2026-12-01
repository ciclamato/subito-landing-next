"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { stats } from "../data";
import KineticTitle from "../components/KineticTitle";
import Counter from "../components/Counter";
import { ArrowUpRight } from "../components/Navbar";

const M = "/images/museos";

const shortcuts = [
  {
    kicker: "Museografía",
    title: "Transmedia",
    href: "#areas",
    images: [
      `${M}/07-museo-quiroga/quiroga-09.jpg`,
      `${M}/01-museo-de-la-piedra-preciosa/artigas-07.jpg`,
      `${M}/05-museo-carlos-gardel/gardel-01.jpg`,
      `${M}/04-museo-origenes/origenes-11.png`,
    ],
  },
  {
    kicker: "Soluciones",
    title: "Turismo Inteligente",
    href: "#dti",
    images: [
      `${M}/06-solar-de-artigas/solar-de-artigas-15.jpg`,
      `${M}/08-fray-bentos/fray-bentos-07.jpg`,
      "/images/next-ssmart-solutions.png",
      `${M}/06-solar-de-artigas/solar-de-artigas-04.jpg`,
    ],
  },
  {
    kicker: "Proyectos",
    title: "Portfolio",
    href: "#proyectos",
    images: [
      `${M}/02-fotos-milan/milan-02.jpg`,
      `${M}/03-museo-del-futbol/futbol-01.jpg`,
      `${M}/09-castillos-pittamiglio/pittamiglio-03.jpg`,
      `${M}/10-piazzolla/piazzolla-01.jpg`,
    ],
  },
];

const SLIDE_MS = 3200;
const CARD_OFFSET_MS = 900;

type Shortcut = (typeof shortcuts)[number];

/** Hero shortcut: an auto-advancing photo carousel with a label that links to its section. */
function ShortcutCard({ shortcut, index, isPlaying }: { shortcut: Shortcut; index: number; isPlaying: boolean }) {
  const [frame, setFrame] = useState(0);
  const count = shortcut.images.length;

  useEffect(() => {
    if (!isPlaying || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    // Offset each card so the three carousels don't change in unison.
    const start = setTimeout(() => {
      timer = setInterval(() => setFrame((f) => (f + 1) % count), SLIDE_MS);
    }, index * CARD_OFFSET_MS);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [isPlaying, index, count]);

  return (
    <a href={shortcut.href} className="shortcut">
      <span className="shortcut-media" aria-hidden>
        {shortcut.images.map((src, i) => (
          <img key={src} src={src} alt="" className={i === frame ? "active" : ""} loading={i === 0 ? "eager" : "lazy"} />
        ))}
      </span>
      <span className="shortcut-shade" aria-hidden />
      <span className="shortcut-dots" aria-hidden>
        {shortcut.images.map((src, i) => (
          <span key={src} className={i === frame ? "active" : ""} />
        ))}
      </span>
      <span className="shortcut-label">
        <span>{shortcut.kicker}</span>
        <span>{shortcut.title}</span>
      </span>
      <span className="shortcut-arrow">
        <ArrowUpRight />
      </span>
    </a>
  );
}

const EASE = [0.16, 1, 0.3, 1] as const;

interface HeroProps {
  introDone: boolean;
  onIntroDone: () => void;
}

export default function Hero({ introDone, onIntroDone }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const video = videoRef.current;
    if (video) video.playbackRate = 2.2;
    const fallback = setTimeout(onIntroDone, 2500);
    return () => clearTimeout(fallback);
  }, [onIntroDone]);

  const moveSpot = (e: React.PointerEvent) => {
    const el = sectionRef.current;
    if (!el || e.pointerType !== "mouse") return;
    el.style.setProperty("--spot-x", `${e.clientX}px`);
    el.style.setProperty("--spot-y", `${e.clientY}px`);
  };

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(10px)" },
    animate: introDone ? { opacity: 1, y: 0, filter: "blur(0px)" } : {},
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section id="inicio" ref={sectionRef} className={`hero${introDone ? " intro-done" : ""}`} onPointerMove={moveSpot}>
      <video
        ref={videoRef}
        className={`hero-video${introDone ? " hero-video--done" : ""}`}
        src="/subitored.mp4"
        autoPlay
        muted
        playsInline
        onEnded={onIntroDone}
      />

      <div className="hero-bg" aria-hidden>
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
        <div className="hero-grid" />
        <div className="hero-spot" />
      </div>

      <motion.div className="hero-inner" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.div className="eyebrow" {...enter(0)}>
          <span className="live-dot" />
          Laboratorio de ideas · Montevideo — Madrid
        </motion.div>

        <KineticTitle
          as="h1"
          className="hero-title"
          text={"Reinventamos la forma\nde *contar historias*"}
          play={introDone}
          delay={0.15}
        />

        <motion.p className="hero-tagline" {...enter(0.55)}>
          Fusionamos narrativa, diseño y tecnología emergente para crear experiencias inmersivas en
          cultura y turismo.
        </motion.p>

        <motion.div className="hero-shortcuts" {...enter(0.7)}>
          {shortcuts.map((s, i) => (
            <ShortcutCard key={s.href} shortcut={s} index={i} isPlaying={introDone} />
          ))}
        </motion.div>

        <motion.dl className="hero-stats" {...enter(0.85)}>
          {stats.map((s) => (
            <div key={s.label} className="hero-stat">
              <dt>{introDone ? <Counter value={s.number} /> : "0"}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

    </section>
  );
}
