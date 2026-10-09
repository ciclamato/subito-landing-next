"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import KineticTitle from "../components/KineticTitle";
import Reveal from "../components/Reveal";
import SpotlightCard from "../components/SpotlightCard";
import Counter from "../components/Counter";

const SpainFlag = () => (
  <svg width="27" height="18" viewBox="0 0 27 18" fill="none" className="flag" aria-hidden>
    <rect width="27" height="18" fill="#c60b1e" />
    <rect y="4.5" width="27" height="9" fill="#ffc400" />
    <circle cx="8" cy="9" r="2" fill="#c60b1e" opacity="0.8" />
  </svg>
);

const UruguayFlag = () => (
  <svg width="27" height="18" viewBox="0 0 27 18" fill="none" className="flag" aria-hidden>
    <rect width="27" height="18" fill="white" />
    <rect y="2" width="27" height="2" fill="#0038a8" />
    <rect y="6" width="27" height="2" fill="#0038a8" />
    <rect y="10" width="27" height="2" fill="#0038a8" />
    <rect y="14" width="27" height="2" fill="#0038a8" />
    <rect width="12" height="10" fill="white" />
    <circle cx="6" cy="5" r="2.5" fill="#fcd116" />
  </svg>
);

const manifesto =
  "Comenzamos en Madrid y tenemos una sede en Montevideo desde 2013. Combinamos narrativas tradicionales con tecnologías emergentes — Realidad Virtual, Realidad Aumentada, sensores, robótica y 3D — para crear experiencias memorables en museos, centros de interpretación y destinos turísticos.";

const technologies = ["Realidad Virtual", "Realidad Aumentada", "Sensores", "Robótica", "3D", "Video 360°", "WebAR", "IA"];

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export default function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: textRef, offset: ["start 0.85", "end 0.45"] });
  const words = manifesto.split(" ");

  return (
    <section id="nosotros" className="section about">
      <div className="container">
        <div className="section-head">
          <Reveal className="section-label">
            <span>01</span> Quiénes somos
          </Reveal>
          <KineticTitle className="section-title" text={"Un laboratorio de ideas\nentre *dos continentes*"} />
        </div>

        <p ref={textRef} className="manifesto" aria-label={manifesto}>
          <span aria-hidden>
            {words.map((word, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {word}
              </Word>
            ))}
          </span>
        </p>

        <div className="about-bento">
          <Reveal className="bento-cell bento-route">
            <SpotlightCard className="bento-card">
              <div className="route">
                <div className="route-stop">
                  <SpainFlag />
                  <span className="route-year">1998</span>
                  <span className="route-city">Comienzo · Madrid</span>
                </div>
                <svg className="route-arc" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden>
                  <path d="M2 58 C 60 -10, 140 -10, 198 58" />
                </svg>
                <div className="route-stop">
                  <UruguayFlag />
                  <span className="route-year">2013</span>
                  <span className="route-city">Sede · Montevideo</span>
                </div>
              </div>
              <p className="bento-caption">Museos y experiencias culturales en Uruguay, España, Argentina, Italia y Marruecos.</p>
            </SpotlightCard>
          </Reveal>

          <Reveal className="bento-cell bento-countries" delay={0.1}>
            <SpotlightCard className="bento-card">
              <svg className="bento-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                <path d="M2 12h20" />
              </svg>
              <Counter value="9" className="bento-number" />
              <span className="bento-label">Países con proyectos</span>
            </SpotlightCard>
          </Reveal>

          <Reveal className="bento-cell bento-camera" delay={0.15}>
            <SpotlightCard className="bento-card">
              <span className="bento-number small">360°/3D</span>
              <span className="bento-label">La única cámara 360°/3D de Uruguay</span>
            </SpotlightCard>
          </Reveal>

          <Reveal className="bento-cell bento-tech" delay={0.2}>
            <SpotlightCard className="bento-card">
              <span className="bento-label">Tecnologías que integramos</span>
              <div className="tech-marquee" aria-label={technologies.join(", ")}>
                <div className="tech-track" aria-hidden>
                  {[...technologies, ...technologies].map((t, i) => (
                    <span key={i} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
