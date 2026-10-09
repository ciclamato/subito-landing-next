"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { areas } from "../data";
import KineticTitle from "../components/KineticTitle";
import Reveal from "../components/Reveal";

type Area = (typeof areas)[number];

interface AreaCardProps {
  area: Area;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function AreaCard({ area, index, total, progress }: AreaCardProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ["start end", "start start"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);

  // Each card shrinks a little as the following ones stack on top of it.
  const targetScale = 1 - (total - index - 1) * 0.045;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="area-sticky">
      <motion.article className="area-card" style={{ scale, top: `calc(-6vh + ${index * 26}px)` }}>
        <div className="area-text">
          <span className="area-index">
            {String(index + 1).padStart(2, "0")}
            <small>/{String(total).padStart(2, "0")}</small>
          </span>
          <h3>{area.title}</h3>
          <p>{area.description}</p>
          <div className="area-tags">
            {area.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="area-media" ref={mediaRef}>
          <motion.img src={area.image} alt={area.title} loading="lazy" style={{ scale: imageScale }} />
        </div>
      </motion.article>
    </div>
  );
}

export default function Areas() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section id="areas" className="section areas">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal className="section-label">
              <span>02</span> Áreas de trabajo
            </Reveal>
            <KineticTitle className="section-title" text={"Cinco capacidades,\nuna *visión integrada*"} />
          </div>
          <Reveal className="section-subtitle" delay={0.2}>
            Desde la concepción arquitectónica hasta la operación de destinos inteligentes, cubrimos todo el
            ciclo de la experiencia cultural.
          </Reveal>
        </div>

        <div className="area-stack" ref={stackRef}>
          {areas.map((area, i) => (
            <AreaCard key={area.title} area={area} index={i} total={areas.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
