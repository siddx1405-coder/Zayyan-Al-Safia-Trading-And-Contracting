import { useEffect, useState } from "react";

type Lang = "en" | "ar";

const images = {
  curtain: "/uploads/13fd1c9d-9818-49b5-8497-e33f93335090.png",
  carpet: "/uploads/18d5f396-40e2-4676-8fbd-87450eae8163.png",
  spc: "/uploads/665eb346-c24d-402a-a736-1ae9674d0426.png",
  officeFloor: "/uploads/2bbfb923-eeab-482a-8810-72cd880cbdb2.png",
  tv: "/uploads/0f5b1e30-3230-4994-9661-50406e331a28.png",
  blind: "/uploads/6111c5be-53f2-499a-ad2a-abc38ae4fa12.png",
  sofa: "/uploads/9bce819d-6502-4736-8576-4a2f7ff33952.png",
  officeCarpet: "/uploads/75791f77-d606-4081-9c40-656f8eaccc6b.png",
  wallpaper: "/uploads/8d1c007f-2230-4d91-a2a5-63516e611ecd.png",
  cabinet: "/uploads/c6cd3969-c134-4dfa-b69d-8e8b434c25d9.png",
};

const content = {
  en: {
    nav: ["Home", "About", "Services", "Portfolio", "Contact"],
    heroEyebrow: "Interior Decoration · Trading · Contracting",
    heroTitle: (
      <>
        Spaces of <em>distinction,</em>
        <br />
        made for living.
      </>
    ),
    heroText:
      "Elevating homes and workplaces across Qatar with considered design, quality materials and expert craftsmanship.",
    explore: "Explore our work",
    consultation: "Book a consultation",
    scroll: "Scroll to discover",
    aboutLabel: "Our story",
    aboutTitle: (
      <>
        Crafting exceptional interiors for <em>over 15 years.</em>
      </>
    ),
    aboutText:
      "Zayyan Al Safia Trading and Contracting is a trusted interior decoration company in Qatar. We create refined residential, commercial, educational and healthcare spaces—combining premium materials, skilled execution and attentive service from concept to completion.",
    stats: [
      ["15+", "Years of experience"],
      ["10+", "Specialist services"],
      ["100%", "Tailored solutions"],
    ],
    servicesLabel: "What we do",
    servicesTitle: "Complete interior solutions",
    servicesIntro: "One experienced partner for every surface, finish and detail.",
    serviceNames: [
      "Curtains",
      "Carpets",
      "SPC Flooring",
      "Office Flooring",
      "TV Décor",
      "Office Curtains",
      "Custom Sofas",
      "Office Carpet Tiles",
      "Wallpaper",
      "Wall Cabinets",
    ],
    portfolioLabel: "Selected work & materials",
    portfolioTitle: (
      <>
        Designed with purpose.
        <br />
        <em>Finished with care.</em>
      </>
    ),
    capabilitiesLabel: "More capabilities",
    capabilitiesTitle: "From finishing touches to full transformations",
    capabilities: [
      "Wood flooring",
      "Vinyl flooring for schools & hospitals",
      "Decorative wall panels",
      "Gypsum board works",
      "Painting & plastering",
      "Tiles installation",
      "General maintenance",
      "Complete interior decoration",
    ],
    contactLabel: "Start a project",
    contactTitle: (
      <>
        Let’s transform
        <br />
        <em>your space.</em>
      </>
    ),
    contactText:
      "Tell us what you have in mind. Our team will help you select the right materials and create a solution tailored to your space.",
    whatsapp: "Chat on WhatsApp",
    call: "Call us",
    location: "Visit our showroom",
    address: "Street 45, Industrial Area, Qatar",
    email: "Email",
    footerText: "Quality interiors. Expertly delivered.",
    rights: "All rights reserved.",
    menu: "Menu",
    close: "Close",
  },
  ar: {
    nav: ["الرئيسية", "من نحن", "خدماتنا", "أعمالنا", "تواصل معنا"],
    heroEyebrow: "الديكور الداخلي · التجارة · المقاولات",
    heroTitle: (
      <>
        مساحات <em>استثنائية،</em>
        <br />
        مصممة للحياة.
      </>
    ),
    heroText:
      "نرتقي بالمنازل ومساحات العمل في قطر من خلال التصميم المدروس والمواد عالية الجودة والحرفية المتقنة.",
    explore: "اكتشف أعمالنا",
    consultation: "احجز استشارة",
    scroll: "مرر للاستكشاف",
    aboutLabel: "قصتنا",
    aboutTitle: (
      <>
        نصنع ديكورات استثنائية منذ <em>أكثر من 15 عاماً.</em>
      </>
    ),
    aboutText:
      "زيان الصافية للتجارة والمقاولات هي شركة موثوقة للديكور الداخلي في قطر. نصمم وننفذ مساحات سكنية وتجارية وتعليمية وصحية راقية، بالجمع بين المواد الممتازة والتنفيذ الاحترافي والخدمة الدقيقة من الفكرة حتى الإنجاز.",
    stats: [
      ["+15", "عاماً من الخبرة"],
      ["+10", "خدمات متخصصة"],
      ["%100", "حلول مصممة حسب الطلب"],
    ],
    servicesLabel: "ماذا نقدم",
    servicesTitle: "حلول داخلية متكاملة",
    servicesIntro: "شريك واحد ذو خبرة لكل سطح وتشطيب وتفصيل.",
    serviceNames: [
      "ستائر منزلية",
      "سجاد",
      "أرضيات SPC",
      "أرضيات المكاتب",
      "ديكور التلفزيون",
      "ستائر المكاتب",
      "أرائك مخصصة",
      "بلاط سجاد المكاتب",
      "ورق الجدران",
      "خزائن جدارية",
    ],
    portfolioLabel: "مختارات من أعمالنا وخاماتنا",
    portfolioTitle: (
      <>
        تصميم هادف.
        <br />
        <em>وتشطيب بعناية.</em>
      </>
    ),
    capabilitiesLabel: "خدمات إضافية",
    capabilitiesTitle: "من اللمسات النهائية إلى التجديد الكامل",
    capabilities: [
      "أرضيات خشبية",
      "أرضيات فينيل للمدارس والمستشفيات",
      "ألواح جدارية ديكورية",
      "أعمال الجبس بورد",
      "الدهان واللياسة",
      "تركيب البلاط",
      "أعمال الصيانة العامة",
      "الديكور الداخلي المتكامل",
    ],
    contactLabel: "ابدأ مشروعك",
    contactTitle: (
      <>
        لنحوّل
        <br />
        <em>مساحتك.</em>
      </>
    ),
    contactText:
      "شاركنا فكرتك، وسيساعدك فريقنا على اختيار المواد المناسبة وابتكار حل مصمم خصيصاً لمساحتك.",
    whatsapp: "تواصل عبر واتساب",
    call: "اتصل بنا",
    location: "تفضل بزيارة معرضنا",
    address: "شارع 45، المنطقة الصناعية، قطر",
    email: "البريد الإلكتروني",
    footerText: "ديكورات راقية. تنفيذ بخبرة.",
    rights: "جميع الحقوق محفوظة.",
    menu: "القائمة",
    close: "إغلاق",
  },
};

const serviceImages = [
  images.curtain,
  images.carpet,
  images.spc,
  images.officeFloor,
  images.tv,
  images.blind,
  images.sofa,
  images.officeCarpet,
  images.wallpaper,
  images.cabinet,
];
const featured = [4, 6, 9, 0, 2, 7];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[lang];
  const isArabic = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.title = isArabic
      ? "زيان الصافية | للديكور الداخلي والمقاولات"
      : "Zayyan Al Safia | Interior Decoration & Contracting";
  }, [lang, isArabic]);

  const ids = ["home", "about", "services", "portfolio", "contact"];
  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className={isArabic ? "arabic" : ""}>
      <div className="cr-bar">
        <div>
          <span>{isArabic ? "رقم السجل التجاري" : "Commercial Registration"}</span>
          <strong>CR NO. 183117</strong>
        </div>
        <i></i>
        <a href="tel:+97433860495">
          <span>{isArabic ? "اتصل بنا" : "Mobile"}</span>
          <strong dir="ltr">+974 3386 0495</strong>
        </a>
      </div>

      <header className="site-header">
        <button className="brand" onClick={() => goTo("home")} aria-label="Zayyan Al Safia home">
          <span className="brand-mark">ZS</span>
          <span className="brand-name">
            <b>{isArabic ? "زيان الصافية" : "ZAYYAN AL SAFIA"}</b>
            <small>{isArabic ? "للتجارة والمقاولات" : "TRADING & CONTRACTING"}</small>
          </span>
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {t.nav.map((item, i) => (
            <button key={item} onClick={() => goTo(ids[i])}>
              {item}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="lang-switch" onClick={() => setLang(isArabic ? "en" : "ar")}>
            {isArabic ? "EN" : "عربي"}
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label={t.menu}>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <button className="close-menu" onClick={() => setMenuOpen(false)}>
          {t.close} <span>×</span>
        </button>
        <nav>
          {t.nav.map((item, i) => (
            <button key={item} onClick={() => goTo(ids[i])}>
              <small>0{i + 1}</small>
              {item}
            </button>
          ))}
        </nav>
      </div>

      <section className="hero" id="home">
        <img src={images.tv} alt="Custom luxury TV wall decor by Zayyan Al Safia" />
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <p className="eyebrow light">{t.heroEyebrow}</p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-copy">{t.heroText}</p>
          <div className="hero-buttons">
            <button className="button primary" onClick={() => goTo("portfolio")}>
              {t.explore}
              <ArrowIcon />
            </button>
            <a
              className="button text-button"
              href="https://wa.me/97433860495"
              target="_blank"
              rel="noreferrer"
            >
              {t.consultation}
            </a>
          </div>
        </div>
        <div className="hero-index">
          <span>01</span>
          <i></i>
          <span>05</span>
        </div>
        <button className="scroll-note" onClick={() => goTo("about")}>
          <i></i>
          {t.scroll}
        </button>
      </section>

      <section className="about section-pad" id="about">
        <div className="section-label">
          <span>01</span>
          <p>{t.aboutLabel}</p>
        </div>
        <div className="about-grid">
          <h2>{t.aboutTitle}</h2>
          <div className="about-copy">
            <p>{t.aboutText}</p>
            <div className="stats">
              {t.stats.map(([number, label]) => (
                <div key={label}>
                  <strong>{number}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-head">
          <div className="section-label">
            <span>02</span>
            <p>{t.servicesLabel}</p>
          </div>
          <div>
            <h2>{t.servicesTitle}</h2>
            <p>{t.servicesIntro}</p>
          </div>
        </div>
        <div className="service-grid">
          {t.serviceNames.map((name, i) => (
            <article className="service-card" key={name}>
              <div className="service-image">
                <img src={serviceImages[i]} alt={name} loading="lazy" />
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="service-card-title">
                <h3>{name}</h3>
                <ArrowIcon />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio section-pad" id="portfolio">
        <div className="portfolio-heading">
          <div className="section-label light">
            <span>03</span>
            <p>{t.portfolioLabel}</p>
          </div>
          <h2>{t.portfolioTitle}</h2>
        </div>
        <div className="portfolio-grid">
          {featured.map((index, order) => (
            <figure key={index} className={`project project-${order + 1}`}>
              <img src={serviceImages[index]} alt={t.serviceNames[index]} loading="lazy" />
              <figcaption>
                <span>{String(order + 1).padStart(2, "0")}</span>
                <h3>{t.serviceNames[index]}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="capabilities section-pad">
        <div className="section-label">
          <span>04</span>
          <p>{t.capabilitiesLabel}</p>
        </div>
        <div className="capabilities-grid">
          <h2>{t.capabilitiesTitle}</h2>
          <div className="capability-list">
            {t.capabilities.map((item, i) => (
              <div key={item}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{item}</h3>
                <ArrowIcon />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-bg">
          <img src={images.curtain} alt="" />
        </div>
        <div className="contact-content">
          <div className="section-label light">
            <span>05</span>
            <p>{t.contactLabel}</p>
          </div>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <div className="contact-buttons">
            <a
              className="button primary"
              href="https://wa.me/97433860495"
              target="_blank"
              rel="noreferrer"
            >
              {t.whatsapp}
              <ArrowIcon />
            </a>
            <a className="button outline" href="tel:+97433860495">
              {t.call}
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-mark">ZS</div>
            <h3>{isArabic ? "زيان الصافية" : "ZAYYAN AL SAFIA"}</h3>
            <p>{t.footerText}</p>
          </div>
          <div className="footer-detail">
            <span>{t.location}</span>
            <p>{t.address}</p>
          </div>
          <div className="footer-detail">
            <span>{t.call}</span>
            <a href="tel:+97433860495">+974 3386 0495</a>
            <a href="https://wa.me/97433860495">WhatsApp</a>
          </div>
          <div className="footer-detail">
            <span>{t.email}</span>
            <a href="mailto:zayyanalsafia@gmail.com">zayyanalsafia@gmail.com</a>
            <a href="mailto:zulkarnine7@gmail.com">zulkarnine7@gmail.com</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Zayyan Al Safia. {t.rights}
          </p>
          <p>
            {isArabic ? "صُنع بواسطة" : "Made by"}{" "}
            <a href="https://www.xenosysweb.com/" target="_blank" rel="noreferrer">
              @Xenosys Qatar
            </a>{" "}
            · <a href="tel:+97470643918">+974 7064 3918</a>
          </p>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href="https://wa.me/97433860495"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.05 2.67A13.15 13.15 0 0 0 4.8 22.61L2.9 29.33l6.9-1.82a13.13 13.13 0 1 0 6.25-24.84Zm0 23.92c-2.04 0-4.03-.55-5.76-1.59l-.41-.24-4.1 1.08 1.1-3.98-.27-.42a10.76 10.76 0 1 1 9.44 5.15Zm5.9-8.06c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.33-.16-1.37-.5-2.6-1.61a9.72 9.72 0 0 1-1.8-2.24c-.19-.33-.02-.5.14-.66.15-.15.32-.38.49-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.86.4-.3.33-1.13 1.1-1.13 2.67 0 1.56 1.16 3.08 1.32 3.29.16.22 2.26 3.46 5.5 4.85.77.33 1.37.53 1.83.68.77.24 1.47.21 2.03.13.62-.09 1.91-.78 2.18-1.54.27-.76.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38Z" />
        </svg>
      </a>
    </main>
  );
}

export default App;
