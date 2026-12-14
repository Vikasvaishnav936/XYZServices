function HowItWorks({ t }) {
  return (
    <section className="process section" id="process">
      <div className="section-heading">
        <div className="eyebrow">
          <span className="eyebrow-dot"></span>
          {t.ourProcess}
        </div>

        <h2>{t.processTitle}</h2>
        <p>{t.processSub}</p>
      </div>

      <div className="process-grid">
        {t.steps.map((step) => (
          <div className="process-card" key={step[0]}>
            <span className="step-number">{step[0]}</span>
            <div className="step-line"></div>
            <h3>{step[1]}</h3>
            <p>{step[2]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;