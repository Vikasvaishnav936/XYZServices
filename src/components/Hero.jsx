import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

function Hero({ t }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="eyebrow-dot"></span>
          {t.badge}
        </div>

        <h1>
          {t.title}
          <span>{t.accent}</span>
        </h1>

        <p className="hero-description">{t.description}</p>

        <div className="hero-actions">
          <a href="#contact" className="primary-btn">
            {t.primary} <ArrowUpRight size={18} />
          </a>

          <a href="#services" className="secondary-btn">
            {t.secondary} <ArrowRight size={17} />
          </a>
        </div>

        <div className="hero-trust">
          <span className="trust-icon"><ShieldCheck size={20} /></span>
          {t.trusted}
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-main">
          <div className="visual-top">
            <span className="visual-label">{t.overview}</span>
            <span className="visual-status">
              <span></span> {t.growing}
            </span>
          </div>

          <div className="visual-heading">
            {t.visualHeading}<br />
            <span>{t.visualAccent}</span>
          </div>

          <div className="growth-chart">
            <div className="chart-bars">
              {[35, 48, 40, 62, 55, 75, 68, 90, 82, 100].map((h, i) => (
                <span key={i} style={{ height: `${h}%` }}></span>
              ))}
            </div>

            <div className="chart-bottom">
              <span>{t.growthOpportunities}</span>
              <span>01 — 10</span>
            </div>
          </div>
        </div>

        <div className="floating-card">
          <div className="float-icon">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <strong>{t.movingForward}</strong>
            <small>{t.oneStep}</small>
          </div>
        </div>

        <div className="visual-orb"></div>
      </div>
    </section>
  );
}

export default Hero;