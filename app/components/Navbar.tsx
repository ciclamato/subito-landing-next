"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { lockScroll } from "./SmoothScroll";
import EmailLink from "./EmailLink";

const links = [
  { id: "nosotros", label: "Estudio" },
  { id: "areas", label: "Áreas" },
  { id: "dti", label: "Soluciones" },
  { id: "proyectos", label: "Proyectos" },
  { id: "premios", label: "Premios" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export const ArrowUpRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function Navbar({ visible }: { visible: boolean }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 400);
    setScrolled(y > 40);
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["inicio", ...links.map((l) => l.id), "contacto"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    lockScroll(menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Unlock synchronously so Lenis can follow the anchor in the same click.
  const closeMenu = () => {
    lockScroll(false);
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        className={`nav${scrolled ? " nav--scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={visible ? { y: hidden && !menuOpen ? -110 : 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <nav className="nav-pill" aria-label="Principal">
          <a href="#inicio" className="nav-logo" aria-label="Súbito Red, inicio">
            <img src="/images/simbolo-subito-icon.png" alt="" />
            <span>
              SÚBITO<b>RED</b>
            </span>
          </a>

          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={active === l.id ? "active" : ""}>
                  {active === l.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="nav-active-bg"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span>{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <a href="#contacto" className="nav-cta">
            Hablemos <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            className={`nav-burger${menuOpen ? " open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            data-lenis-prevent
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <ul>
              {[...links, { id: "contacto", label: "Contacto" }].map((l, i) => (
                <li key={l.id} className="kt-mask">
                  <motion.a
                    href={`#${l.id}`}
                    onClick={closeMenu}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease: EASE }}
                  >
                    <span className="mobile-menu-index">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="mobile-menu-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <EmailLink address="proyectos@subitored.es" />
              <a href="tel:+59899504809">+598 99 504 809</a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
