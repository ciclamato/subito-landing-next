"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { videos } from "../data";
import KineticTitle from "../components/KineticTitle";
import Reveal from "../components/Reveal";
import { lockScroll } from "../components/SmoothScroll";

type Video = (typeof videos)[number];

const youtubeId = (href: string) => href.split("/").pop()!.split("?")[0];

function VideoModal({ video, onClose }: { video: Video; onClose: () => void }) {
  useEffect(() => {
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="video-modal"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      data-lenis-prevent
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="video-frame"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.92, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 30 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId(video.href)}?autoplay=1&rel=0`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </motion.div>
      <button type="button" className="lb-close video-close" onClick={onClose} aria-label="Cerrar video" autoFocus>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </motion.div>
  );
}

export default function PortfolioVideos() {
  const [playing, setPlaying] = useState<Video | null>(null);

  return (
    <section id="videos" className="section videos">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal className="section-label">
              <span>06</span> Ver en acción
            </Reveal>
            <KineticTitle className="section-title" text={"Portfolio\n*en video*"} />
          </div>
          <Reveal className="section-subtitle" delay={0.2}>
            Recorridos por nuestros proyectos: museos llave en mano, pabellones internacionales y producciones
            inmersivas.
          </Reveal>
        </div>

        <div className="video-grid">
          {videos.map((video, i) => (
            <Reveal key={video.href} className={`video-cell${i === 0 ? " featured" : ""}`} delay={i * 0.1}>
              <button type="button" className="video-card" onClick={() => setPlaying(video)}>
                <img src={`https://i.ytimg.com/vi/${youtubeId(video.href)}/hqdefault.jpg`} alt="" loading="lazy" />
                <span className="video-shade" />
                <span className="video-play" aria-hidden>
                  <svg width="18" height="20" viewBox="0 0 16 18">
                    <polygon points="0,0 16,9 0,18" fill="currentColor" />
                  </svg>
                </span>
                <span className="video-info">
                  <span className="video-title">{video.title}</span>
                  <span className="video-desc">{video.desc}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}</AnimatePresence>
    </section>
  );
}
