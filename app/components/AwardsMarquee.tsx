import { awards } from "../data";

export default function AwardsMarquee() {
  // The list is rendered twice so the -50% translate loops seamlessly.
  return (
    <div className="awards-marquee" aria-label="Premios y reconocimientos">
      <div className="marquee-track">
        {[...awards, ...awards].map((award, i) => (
          <span key={i} className={`award-pill ${award.status}`} aria-hidden={i >= awards.length}>
            <span className="award-pill-icon">{award.status === "won" ? "★" : "◆"}</span>
            <span className="award-pill-text">
              <span className="award-pill-name">{award.name}</span>
              <span className="award-pill-detail">{award.detail}</span>
            </span>
            <span className="award-pill-badge">{award.status === "won" ? "Ganador" : "Finalista"}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
