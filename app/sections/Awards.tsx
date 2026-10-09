import { awards } from "../data";
import KineticTitle from "../components/KineticTitle";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";

export default function Awards() {
  const won = awards.filter((a) => a.status === "won").length;
  const finalist = awards.length - won;

  return (
    <section id="premios" className="section awards">
      <div className="container">
        <div className="section-head split">
          <div>
            <Reveal className="section-label">
              <span>06</span> Reconocimientos
            </Reveal>
            <KineticTitle className="section-title" text={"Reconocimiento\n*internacional*"} />
          </div>
          <Reveal className="awards-summary" delay={0.2}>
            <div>
              <Counter value={String(won)} className="bento-number gold" />
              <span className="bento-label">Premios ganados</span>
            </div>
            <div>
              <Counter value={String(finalist)} className="bento-number" />
              <span className="bento-label">Finalistas</span>
            </div>
          </Reveal>
        </div>

        <ul className="awards-list">
          {awards.map((award, i) => (
            <Reveal as="li" key={award.name} className={`award-row ${award.status}`} delay={i * 0.04} y={16}>
              <span className="award-row-index">{String(i + 1).padStart(2, "0")}</span>
              <span className="award-row-icon" aria-hidden>
                {award.status === "won" ? "★" : "◆"}
              </span>
              <span className="award-row-name">{award.name}</span>
              <span className="award-row-detail">{award.detail}</span>
              <span className="award-row-badge">{award.status === "won" ? "Ganador" : "Finalista"}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
