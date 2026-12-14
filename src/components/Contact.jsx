import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";

function Contact({ t, handleSubmit, status }) {
  return (
    <section className="contact section" id="contact">
      <div className="contact-info">
        <div className="eyebrow">
          <span className="eyebrow-dot"></span>
          {t.contactBadge}
        </div>

        <h2>{t.contactTitle}</h2>
        <p>{t.contactSub}</p>

        <div className="contact-points">
          {t.contactPoints.map((point) => (
            <div key={point}>
              <CheckCircle2 size={19} />
              {point}
            </div>
          ))}
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            {t.name}
            <input
              name="name"
              required
              minLength="2"
              placeholder={t.placeholderName}
            />
          </label>

          <label>
            {t.phone}
            <input
              name="phone"
              required
              type="tel"
              pattern="[0-9+() -]{7,20}"
              placeholder={t.placeholderPhone}
            />
          </label>
        </div>

        <label>
          {t.email}
          <input
            name="email"
            required
            type="email"
            placeholder={t.placeholderEmail}
          />
        </label>

        <label>
          {t.message}
          <textarea
            name="message"
            required
            minLength="10"
            rows="4"
            placeholder={t.placeholderMessage}
          />
        </label>

        <button type="submit" className="primary-btn submit-btn">
          {t.send} <ArrowUpRight size={18} />
        </button>

        {status && (
          <p className="form-status" role="status">{status}</p>
        )}

        <p className="form-note">
          <ShieldCheck size={15} /> {t.formNote}
        </p>
      </form>
    </section>
  );
}

export default Contact;