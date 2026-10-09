"use client";

import { useEffect, useState } from "react";
import KineticTitle from "../components/KineticTitle";
import Reveal from "../components/Reveal";
import Magnetic from "../components/Magnetic";
import SpotlightCard from "../components/SpotlightCard";
import { ArrowUpRight } from "../components/Navbar";
import { scrollToTarget } from "../components/SmoothScroll";
import EmailLink from "../components/EmailLink";

/** Local time in an office's time zone; rendered client-side only. */
function Clock({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("es", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <span className="office-clock">
      <span className="live-dot" />
      {time}
    </span>
  );
}

export default function Footer() {
  return (
    <footer id="contacto" className="footer">
      <div className="footer-glow" aria-hidden />
      <div className="container">
        <div className="footer-cta">
          <Reveal className="section-label">
            <span>07</span> Contacto
          </Reveal>
          <KineticTitle className="footer-title" text={"*¿Hablamos?*"} />
          <Reveal as="div" className="footer-lead" delay={0.2}>
            Escribinos y diseñemos juntos la próxima experiencia.
          </Reveal>
          <Reveal className="footer-actions" delay={0.3}>
            <Magnetic>
              <EmailLink address="proyectos@subitored.es" className="btn btn-primary">
                <ArrowUpRight />
              </EmailLink>
            </Magnetic>
            <Magnetic>
              <a href="https://wa.me/59899504809" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                WhatsApp <ArrowUpRight />
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="offices">
          <Reveal>
            <SpotlightCard className="bento-card office">
              <div className="office-head">
                <div>
                  <div className="office-city">Montevideo</div>
                  <div className="office-country">Uruguay · Sede</div>
                </div>
                <Clock timeZone="America/Montevideo" />
              </div>
              <p>Súbito Red Desarrollos</p>
              <p>Cuareim 2116, 11100 Montevideo</p>
              <p>
                <EmailLink address="proyectos@subitored.es" />
              </p>
              <p>
                <a href="tel:+59899504809">T. +598 99 504 809</a>
              </p>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1}>
            <SpotlightCard className="bento-card office">
              <div className="office-head">
                <div>
                  <div className="office-city">Madrid</div>
                  <div className="office-country">España</div>
                </div>
                <Clock timeZone="Europe/Madrid" />
              </div>
              <p className="office-role">Mayda A. Islas, Country Manager</p>
              <p>
                <a href="tel:+34656857001">T. +34 656 85 70 01</a>
              </p>
              <p>
                <EmailLink address="direccion@destinoplus.com" />
              </p>
            </SpotlightCard>
          </Reveal>
        </div>

        <div className="footer-bottom">
          <span suppressHydrationWarning>© {new Date().getFullYear()} Súbito Red Desarrollos</span>
          <span>Laboratorio de ideas desde 1994</span>
          <button type="button" className="footer-top" onClick={() => scrollToTarget(0)}>
            Volver arriba ↑
          </button>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden>
        SÚBITO<span>RED</span>
      </div>
    </footer>
  );
}
