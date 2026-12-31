(function () {
  var copy = {
    ru: {
      status_text: "Открыт к проектам",
      theme_dark: "Тёмная",
      theme_light: "Светлая",
      name: "Валентин Авдонин",
      hero_bio: "Делаю веб-приложения, серверные API и небольшие браузерные утилиты. Люблю чистый код, минимум лишних зависимостей и понятную архитектуру.",
      clock_label: "ЛОКАЛЬНОЕ ВРЕМЯ",
      clock_tz: "Урал",
      stat_repos: "публ. репо",
      stat_ach: "достижения",
      blackbar_desc: "Закрашивание PDF и картинок прямо в браузере без отправки на сервер. Локальный OCR (RU/EN/ES), поиск и экспорт в плоскую картинку.",
      open_app: "Открыть приложение ↗",
      code_link: "Код ↗",
      pair_title: "devpulse-ui + taskboard-api",
      pair_desc: "Связанная пара: канбан-доска на React 18 и TypeScript (с автономным localStorage-режимом) и REST API на FastAPI + SQLAlchemy 2.0 + Docker Compose.",
      stack_label: "СТЕК И ИНСТРУМЕНТЫ",
      ops_heading: "Runtime",
      contact_label: "СВЯЗЬ",
      click_copy: "копировать",
      copied: "скопировано ✓",
      infra_label: "ОТДЕЛЬНЫЙ ТРЕК",
      infra_desc: "Kubernetes, Terraform, Ansible, observability и CI/CD-шаблоны собраны в отдельном аккаунте (14 публичных репозиториев).",
      footer_name: "Валентин Авдонин",
      hint_theme: "тема",
      hint_lang: "язык"
    },
    en: {
      status_text: "Open to projects",
      theme_dark: "Dark",
      theme_light: "Light",
      name: "Valentin Avdonin",
      hero_bio: "I build web apps, backend APIs, and small browser tools. Focused on clean code, minimal dependencies, and predictable architecture.",
      clock_label: "LOCAL TIME",
      clock_tz: "UTC+5",
      stat_repos: "public repos",
      stat_ach: "achievements",
      blackbar_desc: "Redact PDFs and images locally in the browser with zero uploads. Built-in OCR (EN/RU/ES), search, and flat image export.",
      open_app: "Open app ↗",
      code_link: "Code ↗",
      pair_title: "devpulse-ui + taskboard-api",
      pair_desc: "Paired full-stack build: React 18 + TypeScript Kanban board (with offline localStorage mode) and FastAPI + SQLAlchemy 2.0 REST API in Docker Compose.",
      stack_label: "STACK & TOOLS",
      ops_heading: "Runtime",
      contact_label: "CONTACT",
      click_copy: "copy",
      copied: "copied ✓",
      infra_label: "SEPARATE TRACK",
      infra_desc: "Kubernetes, Terraform, Ansible, observability, and CI/CD templates live on a dedicated account (14 public repos).",
      footer_name: "Valentin Avdonin",
      hint_theme: "theme",
      hint_lang: "lang"
    }
  };

  var langBtn = document.getElementById("lang-toggle");
  var themeBtn = document.getElementById("theme-toggle");
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var clockEl = document.getElementById("live-clock");

  function load(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }

  function save(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  var lang = load("va-lang-bento", "ru");
  if (lang !== "ru" && lang !== "en") lang = "ru";

  var theme = load("va-theme-bento", "light");
  if (theme !== "light" && theme !== "dark") theme = "light";

  function renderTheme() {
    document.documentElement.dataset.theme = theme;
    if (metaTheme) metaTheme.content = theme === "dark" ? "#0b0d12" : "#f3f4f8";
    if (themeBtn) themeBtn.textContent = theme === "dark" ? copy[lang].theme_light : copy[lang].theme_dark;
    save("va-theme-bento", theme);
  }

  function renderLang() {
    document.documentElement.lang = lang;
    var t = copy[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    if (langBtn) langBtn.textContent = lang === "ru" ? "EN" : "RU";
    renderTheme();
    save("va-lang-bento", lang);
  }

  function updateClock() {
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Yekaterinburg",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());
    } catch (e) {
      clockEl.textContent = "12:00";
    }
  }

  function copyValue(text, el) {
    var em = el.querySelector("em");
    var target = em || el;
    var prev = target.dataset.orig || target.textContent;
    target.dataset.orig = prev;
    var done = function () {
      target.textContent = copy[lang].copied;
      el.classList.add("copied");
      setTimeout(function () {
        target.textContent = copy[lang].click_copy && em ? copy[lang].click_copy : prev;
        el.classList.remove("copied");
      }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  document.querySelectorAll("[data-copy]").forEach(function (el) {
    el.addEventListener("click", function () {
      copyValue(el.getAttribute("data-copy"), el);
    });
  });

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      lang = lang === "ru" ? "en" : "ru";
      renderLang();
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      theme = theme === "light" ? "dark" : "light";
      renderTheme();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    var key = e.key.toLowerCase();
    if (key === "t") {
      theme = theme === "light" ? "dark" : "light";
      renderTheme();
    } else if (key === "l") {
      lang = lang === "ru" ? "en" : "ru";
      renderLang();
    }
  });

  renderLang();
  updateClock();
  setInterval(updateClock, 15000);
})();
