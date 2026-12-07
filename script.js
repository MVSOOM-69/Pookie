
/* =====================================
   POOKIE — NAVIGATION INTERACTIONS
===================================== */

const POOKIE = {

  state: {
    language: "en",
    menuOpen: false
  },

  translations: {

    en: {
      announcement: "A little kindness goes a long way.",
      home: "Home",
      story: "Our Story",
      purpose: "Our Purpose",
      impact: "Our Impact",
      donate: "Support Us",
      intro: "A small initiative supporting children's education through scholarships.",
      storyTitle: "Our Little Story",
      storyText: "Every meaningful journey begins with a little kindness.",
      purposeTitle: "A Chance to Dream",
      purposeText: "We aim to support children's educational journeys through scholarships.",
      impactTitle: "Little Contributions, Big Dreams",
      impactText: "Follow genuine updates about the support received and scholarships provided.",
      donateTitle: "Kindness Starts Somewhere.",
      donateText: "Your support can help make educational opportunities possible.",
      contact: "Get in Touch"
    },

    tr: {
      announcement: "Küçük bir iyilik, büyük fark yaratabilir.",
      home: "Ana Sayfa",
      story: "Hikâyemiz",
      purpose: "Amacımız",
      impact: "Etkimiz",
      donate: "Destek Ol",
      intro: "Burslar aracılığıyla çocukların eğitimini destekleyen küçük bir girişim.",
      storyTitle: "Küçük Hikâyemiz",
      storyText: "Her anlamlı yolculuk küçük bir iyilikle başlar.",
      purposeTitle: "Hayal Kurma Fırsatı",
      purposeText: "Burslarla çocukların eğitim yolculuklarını desteklemeyi amaçlıyoruz.",
      impactTitle: "Küçük Katkılar, Büyük Hayaller",
      impactText: "Alınan destekler ve sağlanan burslarla ilgili gerçek gelişmeleri takip edin.",
      donateTitle: "İyilik Bir Yerden Başlar.",
      donateText: "Desteğiniz eğitim fırsatlarının oluşmasına yardımcı olabilir.",
      contact: "İletişime Geç"
    }

  },

  init() {
    this.setupMenu();
    this.setupLanguage();
    this.setupHeader();
    this.setupNavigation();
  },

  setupMenu() {
    const toggle = document.getElementById("menuToggle");
    const links = document.getElementById("navLinks");

    if (!toggle || !links) return;

    toggle.addEventListener("click", () => {
      this.state.menuOpen = !this.state.menuOpen;

      links.classList.toggle("open", this.state.menuOpen);
      toggle.classList.toggle("active", this.state.menuOpen);

      toggle.setAttribute(
        "aria-expanded",
        String(this.state.menuOpen)
      );

      toggle.setAttribute(
        "aria-label",
        this.state.menuOpen
          ? "Close navigation menu"
          : "Open navigation menu"
      );
    });
  },

  closeMenu() {
    const toggle = document.getElementById("menuToggle");
    const links = document.getElementById("navLinks");

    if (!toggle || !links) return;

    this.state.menuOpen = false;

    links.classList.remove("open");
    toggle.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
  },

  setupLanguage() {
    const switcher = document.getElementById("languageSwitch");

    if (!switcher) return;

    switcher.addEventListener("click", () => {
      const nextLanguage =
        this.state.language === "en" ? "tr" : "en";

      this.setLanguage(nextLanguage);
    });
  },

  setLanguage(language) {
    if (!this.translations[language]) return;

    this.state.language = language;

    document.documentElement.lang = language;

    const label = document.getElementById("languageLabel");

    if (label) {
      label.textContent = language.toUpperCase();
    }

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      const translation = this.translations[language][key];

      if (translation) {
        element.textContent = translation;
      }
    });

    document.dispatchEvent(
      new CustomEvent("pookie:languagechange", {
        detail: { language }
      })
    );

    this.closeMenu();
  },

  setupHeader() {
    const header = document.getElementById("site-header");

    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle(
        "scrolled",
        window.scrollY > 20
      );
    };

    window.addEventListener("scroll", updateHeader, {
      passive: true
    });

    updateHeader();
  },

  setupNavigation() {
    document.querySelectorAll("#navLinks a, .mobile-donate").forEach(link => {
      link.addEventListener("click", () => {
        this.closeMenu();
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        this.closeMenu();
      }
    });
  }

};


/* INITIALISE */

document.addEventListener("DOMContentLoaded", () => {
  POOKIE.init();
});
