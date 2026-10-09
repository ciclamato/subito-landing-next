"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { stats } from "../data";
import KineticTitle from "../components/KineticTitle";
import Counter from "../components/Counter";
import AwardsMarquee from "../components/AwardsMarquee";
import { ArrowUpRight } from "../components/Navbar";

const shortcuts = [
  { label: "Museografía\nTransmedia", href: "#areas", icon: "/images/shortcut-museografia.svg" },
  { label: "Soluciones\nTurismo Inteligente", href: "#dti", icon: "/images/shortcut-dti.svg" },
  { label: "Proyectos\nPortfolio", href: "#proyectos", icon: "/images/shortcut-proyectos.svg" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

interface HeroProps {
  introDone: boolean;
  onIntroDone: () => void;
}

export default function Hero({ introDone, onIntroDone }: HeroProps) {
  const [hintDismissed, setHintDismissed] = useState(false);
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
            <a
              key={s.href}
              href={s.href}
              className="shortcut"
              onMouseEnter={() => setHintDismissed(true)}
              onTouchStart={() => setHintDismissed(true)}
            >
              <span className="shortcut-icon">
                <img src={s.icon} alt="" />
              </span>
              <span className="shortcut-label">
                {s.label.split("\n").map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
              <span className="shortcut-arrow">
                <ArrowUpRight />
              </span>
              {i === 2 && (
                <span className={`click-hint-icon${hintDismissed ? " dismissed" : ""}`} aria-hidden>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                    <path d="M398-120q-27 0-51.5-11.5T305-164L46-483l26-25q19-19 45-22t47 12l116 81v-403q0-17 11.5-28.5T320-880q17 0 28.5 11.5T360-840v557l-111-78 118 146q6 7 14 11t17 4h282q33 0 56.5-23.5T760-280v-280q0-17 11.5-28.5T800-600q17 0 28.5 11.5T840-560v280q0 66-47 113t-113 47H398Zm122-240Zm-80-80v-240q0-17 11.5-28.5T480-720q17 0 28.5 11.5T520-680v240h-80Zm160 0v-200q0-17 11.5-28.5T640-680q17 0 28.5 11.5T680-640v200h-80Z" />
                  </svg>
                </span>
              )}
            </a>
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

      <AwardsMarquee />
    </section>
  );
}
