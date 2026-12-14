import { Zap } from "lucide-react";

function Footer({ t }) {
  return (
    <footer className="footer">
      <a href="#home" className="brand footer-brand">
        <span className="brand-icon"><Zap size={22} /></span>
        <span>XYZ<span className="brand-light">Services</span></span>
      </a>

      <p>{t.footerText}</p>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} XYZ Services. {t.rights}
        </span>
        <a href="#home">{t.backToTop} ↑</a>
      </div>
    </footer>
  );
}

export default Footer;