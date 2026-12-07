
/* ==========================================
   POOKIE — WEBSITE INTERACTIONS
========================================== */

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

      heroEyebrow: "A LITTLE KINDNESS INITIATIVE",
      heroTitle: "Little help.<br><em>Big dreams.</em>",
      heroDescription: "Every child deserves the chance to learn, grow and dream. We're here to make a little difference, one scholarship at a time.",
      heroButton: "Make a Difference",
      discover: "Discover our story",
      heroNote: "Small acts. Meaningful possibilities.",
      artCaption: "A brighter tomorrow",
      artLabelTop: "MADE WITH",
      artLabelMain: "Kindness.",
      heroBottom: "A LITTLE HELP CAN GO A LONG WAY",

      storyTitle: "A little story<br><em>with a big heart.</em>",
      storyText: "POOKIE began with a simple thought: small acts of kindness can help create meaningful opportunities.",
      learnMore: "Learn more",

      purposeTitle: "Every dream deserves<br><em>a chance to grow.</em>",
      purposeText: "Our purpose is to support children's education through scholarships and thoughtful contributions.",

      impactTitle: "Little contributions.<br><em>Big possibilities.</em>",
      impactText: "We'll share genuine updates about contributions received and the educational support provided.",
      impactCardTitle: "Every little bit matters.",
      impactCardText: "Follow our journey and see how support is used.",

      donateTitle: "Let's make room<br><em>for more dreams.</em>",
      donateText: "Your kindness can help support a child's educational journey.",
      contact: "Get in Touch",

      footerTagline: "Little help. Big dreams."
    },

    tr: {
      announcement: "Küçük bir iyilik, büyük fark yaratabilir.",
      home: "Ana Sayfa",
      story: "Hikâyemiz",
      purpose: "Amacımız",
      impact: "Etkimiz",
      donate: "Destek Ol",

      heroEyebrow: "KÜÇÜK BİR İYİLİK GİRİŞİMİ",
      heroTitle: "Küçük destekler.<br><em>Büyük hayaller.</em>",
      heroDescription: "Her çocuk öğrenme, gelişme ve hayal kurma fırsatını hak eder. Her bursla küçük bir fark yaratmak için buradayız.",
      heroButton: "Bir Fark Yarat",
      discover: "Hikâyemizi keşfet",
      heroNote: "Küçük adımlar. Anlamlı fırsatlar.",
      artCaption: "Daha aydınlık bir yarın",
      artLabelTop: "İYİLİKLE",
      artLabelMain: "Hazırlandı.",
      heroBottom: "KÜÇÜK BİR DESTEK BÜYÜK FARK YARATABİLİR",

      storyTitle: "Küçük bir hikâye<br><em>büyük bir yürekle.</em>",
      storyText: "POOKIE basit bir düşünceyle başladı: küçük iyilikler anlamlı fırsatlar oluşturmaya yardımcı olabilir.",
      learnMore: "Daha fazlası",

      purposeTitle: "Her hayal<br><em>bir şansı hak eder.</em>",
      purposeText: "Amacımız, burslar ve anlamlı katkılar aracılığıyla çocukların eğitimini desteklemektir.",

      impactTitle: "Küçük katkılar.<br><em>Büyük imkânlar.</em>",
      impactText: "Alınan katkılar ve sağlanan eğitim desteği hakkında gerçek gelişmeleri paylaşacağız.",
      impactCardTitle: "Her küçük katkı değerlidir.",
      impactCardText: "Yolculuğumuzu takip edin ve desteğin nasıl kullanıldığını görün.",

      donateTitle: "Daha fazla hayale<br><em>yer açalım.</em>",
      donateText: "İyiliğiniz bir çocuğun eğitim yolculuğunu destekleyebilir.",
      contact: "İletişime Geç",

      footerTagline: "Küçük destekler. Büyük hayaller."
    }

  },

init() {
  this.setupMenu();
  this.setupLanguage();
  this.setupHeader();
  this.setupNavigation();
  this.setupAnchorLinks();

  this.setLanguage(this.state.language);

  console.log("POOKIE is ready.");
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

    const otherLabel = document.getElementById("languageOther");

if (label) {
  label.textContent = language.toUpperCase();
}

if (otherLabel) {
  otherLabel.textContent = language === "en" ? "TR" : "EN";
}
    

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      const translation = this.translations[language][key];

      if (translation) {
        element.innerHTML = translation;
      }
    });

    this.closeMenu();

    document.dispatchEvent(
      new CustomEvent("pookie:languagechange", {
        detail: { language }
      })
    );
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
    document.querySelectorAll("#navLinks a").forEach(link => {
      link.addEventListener("click", () => {
        this.closeMenu();
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        this.closeMenu();
      }
    });
  },

  setupAnchorLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener("click", event => {
        const target = document.querySelector(link.getAttribute("href"));

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
    });
  }

};


/* INITIALISE WEBSITE */

document.addEventListener("DOMContentLoaded", () => {
  POOKIE.init();
});
