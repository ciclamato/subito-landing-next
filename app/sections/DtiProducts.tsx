import { dtiProducts } from "../data";
import KineticTitle from "../components/KineticTitle";
import Reveal from "../components/Reveal";
import SpotlightCard from "../components/SpotlightCard";
import Counter from "../components/Counter";
import { ArrowUpRight } from "../components/Navbar";

// Bento slots, in the same order as dtiProducts.
const slots = ["wide", "tall", "", "", "", "wide"];

export default function DtiProducts() {
  return (
    <section id="dti" className="section dti">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal className="section-label">
              <span>03</span> Soluciones digitales
            </Reveal>
            <KineticTitle className="section-title" text={"Ecosistema para Destinos\n*Turísticos Inteligentes*"} />
          </div>
          <Reveal className="section-subtitle" delay={0.2}>
            Una suite integrada de productos que transforma la gestión turística desde el diagnóstico hasta la
            experiencia del visitante.
            <span className="callout">
              <span className="live-dot" /> Cubre entre el 60% y 70% de los indicadores SEGITTUR
            </span>
          </Reveal>
        </div>

        <div className="dti-bento">
          {dtiProducts.map((product, i) => (
            <Reveal key={product.name} className={`dti-cell ${slots[i]}${product.href ? " has-link" : ""}`} delay={(i % 3) * 0.08}>
              <SpotlightCard className="bento-card dti-card">
                <div className="dti-top">
                  <div className="dti-icon">
                    <img src={product.icon} alt="" />
                  </div>
                  <span className="dti-badge">{product.badge}</span>
                </div>

                {i === 0 && (
                  <div className="dti-metric">
                    <Counter value="155" className="bento-number" />
                    <span className="bento-label">indicadores DTI gestionados</span>
                  </div>
                )}
                {slots[i] === "tall" && (
                  <div className="dti-orbit" aria-hidden>
                    <span />
                    <span />
                    <span />
                    <img src={product.icon} alt="" />
                  </div>
                )}

                <div className="dti-body">
                  <h3 className="dti-name">{product.name}</h3>
                  <p className="dti-desc">{product.desc}</p>
                  {product.href && (
                    <span className="dti-visit" aria-hidden>
                      {new URL(product.href).hostname} <ArrowUpRight size={14} />
                    </span>
                  )}
                </div>
                {product.href && (
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dti-link"
                    aria-label={`Visitar ${product.name} (se abre en una pestaña nueva)`}
                  />
                )}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
