/* ==========================================================================
   NibblyTails — homepage interactie (vanilla JS, geen dependencies)
   ========================================================================== */
(function () {
  "use strict";

  /* ---- Mobiel menu ------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Symptoom-checker -------------------------------------------------- */
  const RECOMMENDATIONS = {
    jeuk: {
      title: "NibblyTails Anti-Jeuk",
      body: "Krabben, bijten en likken pak je het beste bij de bron aan: de darm en de huidbarrière. Onze hero-formule, met zichtbaar resultaat in 4–8 weken — of je geld terug."
    },
    huid: {
      title: "NibblyTails Anti-Jeuk",
      body: "Droge huid en een doffe vacht vragen om omega-3 en huidbarrière-steun. Anti-Jeuk voedt de huid van binnenuit, met een zachtere vacht binnen 4–8 weken."
    },
    darm: {
      title: "NibblyTails Anti-Jeuk",
      body: "Een onrustige darm zit vaak aan de basis van meer dan je denkt. De probiotica in Anti-Jeuk ondersteunen de balans, met merkbaar resultaat in 4–8 weken."
    },
    onrust: {
      title: "NibblyTails Anti-Jeuk",
      body: "We kijken naar je hond als geheel. Start met onze dagelijkse basis en laat onze dierenarts meedenken — met 60 dagen garantie, zonder risico."
    }
  };

  const checker = document.getElementById("checker");
  if (checker) {
    const steps = checker.querySelectorAll(".checker-step");
    const result = checker.querySelector(".checker-result");
    const bar = document.getElementById("checkerBar");
    const restart = document.getElementById("checkerRestart");
    const resultTitle = document.getElementById("resultTitle");
    const resultBody = document.getElementById("resultBody");
    let chosenTag = "jeuk";
    const PROGRESS = { "1": "33%", "2": "66%", "3": "100%", result: "100%" };

    function show(stepKey) {
      steps.forEach(function (s) {
        s.classList.toggle("is-active", s.getAttribute("data-step") === stepKey);
      });
      result.classList.toggle("is-active", stepKey === "result");
      if (bar) bar.style.width = PROGRESS[stepKey] || "33%";
    }
    function renderResult() {
      const rec = RECOMMENDATIONS[chosenTag] || RECOMMENDATIONS.jeuk;
      if (resultTitle) resultTitle.textContent = rec.title;
      if (resultBody) resultBody.textContent = rec.body;
    }
    checker.querySelectorAll(".opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const tag = btn.getAttribute("data-tag");
        if (tag) chosenTag = tag;
        const next = btn.getAttribute("data-next");
        if (next === "result") { renderResult(); show("result"); }
        else if (next) { show(next); }
      });
    });
    if (restart) {
      restart.addEventListener("click", function () { chosenTag = "jeuk"; show("1"); });
    }
  }

  /* ---- FAQ-accordeon ----------------------------------------------------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.addEventListener("click", function () {
      const open = item.classList.toggle("is-open");
      a.style.maxHeight = open ? a.scrollHeight + "px" : null;
    });
  });

  /* ---- Scroll-reveal ----------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
