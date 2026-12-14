import { useState } from "react";
import { Zap, Globe2, ArrowUpRight, Menu, X } from "lucide-react";

function Navbar({ t, isArabic, setLanguage }) {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <span className="brand-icon"><Zap size={22} /></span>
        <span>XYZ<span className="brand-light">Services</span></span>
      </a>

      <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
        {t.nav.map((item, i) => (
          <a
            key={item}
            href={["#home", "#services", "#process", "#contact"][i]}
            onClick={() => setMobileMenu(false)}
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          className="language-btn"
          onClick={() => setLanguage(isArabic ? "en" : "ar")}
        >
          <Globe2 size={17} />
          {isArabic ? "English" : "العربية"}
        </button>

        <a href="#contact" className="nav-cta">
          {t.primary} <ArrowUpRight size={17} />
        </a>

        <button
          className="menu-btn"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;