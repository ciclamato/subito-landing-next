"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data";
import KineticTitle from "../components/KineticTitle";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import { ArrowUpRight } from "../components/Navbar";

type Project = (typeof projects)[number];

const countryOf = (p: Project) => p.location.split(",").pop()!.trim();

/** Column spans (of 12) that keep every bento row full. */
function bentoSpans(n: number): number[] {
  const rows = [[7, 5], [4, 4, 4], [5, 7], [4, 4, 4]];
  const spans: number[] = [];
  for (let r = 0; spans.length < n; r++) {
    const left = n - spans.length;
    let row = rows[r % rows.length];
    if (left < row.length) row = left === 1 ? [12] : [6, 6];
    spans.push(...row);
  }
  return spans;
}

function ProjectCard({ project, span, onOpen }: { project: Project; span: number; onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);
  const [primed, setPrimed] = useState(false); // load the extra previews on first hover only
  const [frame, setFrame] = useState(0);
  const preview = project.images.slice(0, 4);

  useEffect(() => {
    if (!hovered || preview.length < 2) return;
    const timer = setInterval(() => setFrame((f) => (f + 1) % preview.length), 1100);
    return () => clearInterval(timer);
  }, [hovered, preview.length]);

  return (
    <motion.article
      layout
      className="pcard"
      style={{ "--span": span } as React.CSSProperties}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => {
        setHovered(true);
        setPrimed(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setFrame(0);
      }}
    >
      <div className="pcard-media">
        {preview.map((img, i) =>
          i === 0 || primed ? (
            <img key={img.src} src={img.src} alt={i === 0 ? img.alt : ""} loading="lazy" className={i === frame ? "active" : ""} />
          ) : null
        )}
      </div>
      <div className="pcard-shade" />
      <span className="pcard-count">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        {project.images.length}
      </span>
      <div className="pcard-body">
        <div className="pcard-location">{project.location}</div>
        <h3 className="pcard-name">{project.name}</h3>
        <div className="pcard-type">{project.type}</div>
      </div>
      <span className="pcard-arrow" aria-hidden>
        <ArrowUpRight size={18} />
      </span>
      <button type="button" className="pcard-hit" onClick={onOpen} aria-label={`Ver galería de ${project.name}`} />
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("Todos");
  const [open, setOpen] = useState<Project | null>(null);

  const countries = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => counts.set(countryOf(p), (counts.get(countryOf(p)) ?? 0) + 1));
    return [["Todos", projects.length] as const, ...Array.from(counts.entries())];
  }, []);

  const visible = filter === "Todos" ? projects : projects.filter((p) => countryOf(p) === filter);
  const spans = bentoSpans(visible.length);

  return (
    <section id="proyectos" className="section projects">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal className="section-label">
              <span>04</span> Portfolio
            </Reveal>
            <KineticTitle className="section-title" text={"Proyectos que hablan\n*por sí solos*"} />
          </div>
          <Reveal className="section-subtitle" delay={0.2}>
            Museos, centros de interpretación y experiencias culturales en Uruguay, España, Argentina, Italia y Marruecos.
          </Reveal>
        </div>

        <Reveal className="filters">
          <div role="tablist" aria-label="Filtrar por país">
            {countries.map(([name, count]) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={filter === name}
                className={`filter${filter === name ? " active" : ""}`}
                onClick={() => setFilter(name)}
              >
                {filter === name && (
                  <motion.span layoutId="filter-active" className="filter-bg" transition={{ type: "spring", stiffness: 400, damping: 35 }} />
                )}
                <span>{name}</span>
                <sup>{count}</sup>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <ProjectCard key={project.name} project={project} span={spans[i]} onOpen={() => setOpen(project)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>{open && <Lightbox project={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
