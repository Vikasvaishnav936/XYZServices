import { useState } from "react";

import content from "./data/translations";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Service from "./components/Service";
import HowItWorks from "./components/HowItWorks";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

import "./index.css";

function App() {
  const [language, setLanguage] = useState("en");
  const [status, setStatus] = useState("");

  const t = content[language];
  const isArabic = language === "ar";

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    if (!form.checkValidity()) {
      setStatus(t.required);
      return;
    }

    setStatus(t.success);
    form.reset();
  };

  return (
    <div
      className={isArabic ? "app arabic" : "app"}
      dir={isArabic ? "rtl" : "ltr"}
    >
      <Navbar
        t={t}
        isArabic={isArabic}
        setLanguage={setLanguage}
      />

      <main>
        <Hero t={t} />
        <Service t={t} />
        <HowItWorks t={t} />
        <Contact
          t={t}
          handleSubmit={handleSubmit}
          status={status}
        />
      </main>

      <Footer t={t} />
      <WhatsAppButton />
    </div>
  );
}

export default App;