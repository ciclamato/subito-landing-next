"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { lockScroll } from "./SmoothScroll";

interface LightboxProps {
  project: {
    location: string;
    name: string;
    type: string;
    images: { src: string; alt: string }[];
  };
  onClose: () => void;
}

const slide = {
  enter: (dir: number) => ({ x: dir > 0 ? "25%" : "-25%", opacity: 0, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? "-25%" : "25%", opacity: 0, scale: 0.96 }),
};

export default function Lightbox({ project, onClose }: LightboxProps) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const total = project.images.length;

  const go = (step: number) => setState(([i]) => [(i + step + total) % total, step]);
  const jump = (target: number) => setState(([i]) => [target, target > i ? 1 : -1]);

  useEffect(() => {
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const image = project.images[index];

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Galería: ${project.name}`}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="lb-top">
        <div>
          <div className="lb-location">{project.location}</div>
          <h3 className="lb-title">{project.name}</h3>
          <div className="lb-type">{project.type}</div>
        </div>
        <div className="lb-actions">
          <span className="lb-count">
            {pad(index + 1)} <i>/</i> {pad(total)}
          </span>
          <button type="button" className="lb-close" onClick={onClose} aria-label="Cerrar galería" autoFocus>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div className="lb-stage">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={index}
            src={image.src}
            alt={image.alt}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
          />
        </AnimatePresence>
        <button type="button" className="lb-nav prev" onClick={() => go(-1)} aria-label="Foto anterior">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button type="button" className="lb-nav next" onClick={() => go(1)} aria-label="Foto siguiente">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="lb-caption">{image.alt}</div>

      <div className="lb-thumbs">
        {project.images.map((img, k) => (
          <button
            key={img.src}
            type="button"
            className={k === index ? "active" : ""}
            onClick={() => jump(k)}
            aria-label={`Ver foto ${k + 1}: ${img.alt}`}
          >
            <img src={img.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
