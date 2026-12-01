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
              <a href="https://wa.me/59899504809" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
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
