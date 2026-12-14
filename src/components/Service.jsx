import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Headset
} from "lucide-react";

const servicesIcons = [
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Headset
];

function Service({ t }) {
  return (
    <section className="services section" id="services">
      <div className="section-heading">
        <div className="eyebrow">
          <span className="eyebrow-dot"></span>
          {t.expertise}
        </div>

        <h2>{t.servicesTitle}</h2>
        <p>{t.servicesSub}</p>
      </div>

      <div className="service-grid">
        {t.services.map((service, i) => {
          const Icon = servicesIcons[i];

          return (
            <article className="service-card" key={service[2]}>
              <div className="service-card-top">
                <div className="service-icon">
                  <Icon size={25} />
                </div>
                <span>{service[2]}</span>
              </div>

              <h3>{service[0]}</h3>
              <p>{service[1]}</p>

              <a href="#contact" className="service-link">
                <ArrowUpRight size={20} />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Service;