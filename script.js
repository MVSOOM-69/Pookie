
/* ========================================
   POOKIE — INTERACTION FOUNDATION
======================================== */

const POOKIE = {

  config: {
    name: "POOKIE",
    defaultLanguage: "en",
    supportedLanguages: ["en", "tr"]
  },

  state: {
    language: "en",
    menuOpen: false
  },

  init() {
    this.setupLanguage();
    this.setupMenu();
    this.setupAnimations();

    console.log("POOKIE is ready.");
  },

  setupLanguage() {
    document.documentElement.lang = this.state.language;
  },

  setupMenu() {
    // Navigation interactions will be added here.
  },

  setupAnimations() {
    // Scroll and floating illustration effects will be added here.
  },

  setLanguage(language) {
    if (!this.config.supportedLanguages.includes(language)) {
      return;
    }

    this.state.language = language;
    document.documentElement.lang = language;

    document.dispatchEvent(
      new CustomEvent("pookie:languagechange", {
        detail: { language }
      })
    );
  }

};


/* INITIALISE WEBSITE */

document.addEventListener("DOMContentLoaded", () => {
  POOKIE.init();
});
