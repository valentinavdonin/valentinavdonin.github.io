(function () {
  var dict = {
    en: {
      nav_projects: "Projects",
      nav_achievements: "Achievements",
      nav_stack: "Stack",
      nav_contact: "Contact",
      theme_light: "Light",
      theme_dark: "Dark",
      hero_eyebrow: "Full-Stack Developer · Frontend & Backend",
      hero_title: "Valentin Avdonin",
      hero_lead: "I build responsive web applications, client-side browser tools, reliable backend APIs, and lightweight Linux utilities.",
      cta_blackbar: "Open Blackbar",
      cta_infra: "Infra / SRE Profile",
      projects_title: "Selected Projects",
      badge_live: "Live · Frontend",
      badge_fe: "Frontend",
      badge_be: "Backend API",
      badge_backend: "Backend · Systems",
      badge_shipped: "Shipped",
      blackbar_desc: "Client-side PDF and image redaction tool running directly in the browser. Includes local WASM OCR (eng/rus/spa), text search with an EN/RU on-screen keyboard, dark/light themes, and flat raster export so removed text cannot be recovered underneath.",
      devpulse_desc: "React 18 + TypeScript + Vite Kanban task board with live search, project and priority filters, EN/RU toggle, dark/light theme, localStorage demo mode, and optional taskboard-api integration.",
      taskboard_desc: "FastAPI + SQLAlchemy 2.0 + Pydantic v2 REST API for projects and tasks. Includes filtering, search, pagination, /healthz & /readyz, X-Request-ID middleware, pytest suite, Docker Compose with PostgreSQL 16, and CI.",
      monitor_desc: "Lightweight Linux process monitor built with Bash, systemd oneshot/timer, and logrotate. Detects restarts safely via /proc/<pid>/stat starttime + boot_id, updates state atomically, preserves real curl exit codes, and ships with automated tests and CI.",
      link_app: "Launch App ↗",
      link_source: "Source ↗",
      ach_title: "Achievements & Events",
      ach_shipmas: "Built and shipped Blackbar, a privacy-first browser PDF/image redactor with bundled WASM OCR models for English, Russian, and Spanish.",
      ach_infra_title: "Separate DevOps & SRE Track",
      ach_infra_desc: "Kubernetes blueprints, Terraform AWS modules, observability suites, and CI/CD templates are maintained separately on qwertqaze102-prog.",
      stack_title: "Tech Stack",
      stack_fe: "Frontend",
      stack_be: "Backend & Data",
      stack_ops: "Runtime & Tooling",
      contact_title: "Contact"
    },
    ru: {
      nav_projects: "Проекты",
      nav_achievements: "Достижения",
      nav_stack: "Стек",
      nav_contact: "Контакты",
      theme_light: "Светлая",
      theme_dark: "Тёмная",
      hero_eyebrow: "Full-Stack разработчик · Frontend и Backend",
      hero_title: "Валентин Авдонин",
      hero_lead: "Разрабатываю веб-приложения, клиентские браузерные инструменты, бэкенд API и компактные Linux-утилиты.",
      cta_blackbar: "Открыть Blackbar",
      cta_infra: "Infra / SRE профиль",
      projects_title: "Избранные проекты",
      badge_live: "Работает · Frontend",
      badge_fe: "Frontend",
      badge_be: "Backend API",
      badge_backend: "Backend · Systems",
      badge_shipped: "Выпущен",
      blackbar_desc: "Браузерный инструмент для закрашивания PDF и изображений прямо на устройстве. Встроенный WASM OCR (eng/rus/spa), поиск с экранной клавиатурой EN/RU, тёмная/светлая темы и плоский экспорт без скрытого текста под плашками.",
      devpulse_desc: "Канбан-доска на React 18 + TypeScript + Vite: живой поиск, фильтры по проектам и приоритету, EN/RU, тёмная/светлая темы, демо-режим на localStorage и интеграция с taskboard-api.",
      taskboard_desc: "REST API на FastAPI + SQLAlchemy 2.0 + Pydantic v2 для проектов и задач: фильтры, поиск, пагинация, /healthz и /readyz, X-Request-ID, тесты pytest, Docker Compose с PostgreSQL 16 и CI.",
      monitor_desc: "Лёгкий мониторинг Linux-процесса на Bash, systemd (oneshot/timer) и logrotate. Ловит перезапуски по starttime + boot_id, атомарно обновляет state, сохраняет реальный код выхода curl и покрыт автотестами с CI.",
      link_app: "Открыть ↗",
      link_source: "Исходники ↗",
      ach_title: "Достижения и события",
      ach_shipmas: "Собран и запущен Blackbar — браузерный редактор закрашивания PDF и изображений с локальными WASM-моделями OCR для EN/RU/ES.",
      ach_infra_title: "Отдельный DevOps / SRE трек",
      ach_infra_desc: "Kubernetes blueprint, модули Terraform для AWS, стеки наблюдаемости и шаблоны CI/CD ведутся отдельно на qwertqaze102-prog.",
      stack_title: "Технологический стек",
      stack_fe: "Frontend",
      stack_be: "Backend и данные",
      stack_ops: "Runtime и инструменты",
      contact_title: "Контакты"
    }
  };

  var themeBtn = document.getElementById("theme-toggle");
  var langBtn = document.getElementById("lang-toggle");
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function getSaved(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setSaved(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  var initialTheme = getSaved("va-theme", window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  var initialLang = getSaved("va-lang", (navigator.language || "en").toLowerCase().startsWith("ru") ? "ru" : "en");
  if (initialTheme !== "light" && initialTheme !== "dark") initialTheme = "dark";
  if (initialLang !== "ru" && initialLang !== "en") initialLang = "en";

  function applyLang(lang) {
    document.documentElement.lang = lang;
    var table = dict[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (table[key]) el.textContent = table[key];
    });
    if (langBtn) langBtn.textContent = lang === "en" ? "RU" : "EN";
    applyTheme(document.documentElement.dataset.theme || initialTheme);
    setSaved("va-lang", lang);
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (metaTheme) metaTheme.content = theme === "light" ? "#f6f6f3" : "#111214";
    var lang = document.documentElement.lang === "ru" ? "ru" : "en";
    if (themeBtn) {
      themeBtn.textContent = theme === "light" ? dict[lang].theme_dark : dict[lang].theme_light;
    }
    setSaved("va-theme", theme);
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
      applyTheme(next);
    });
  }

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = document.documentElement.lang === "ru" ? "en" : "ru";
      applyLang(next);
    });
  }

  applyTheme(initialTheme);
  applyLang(initialLang);
})();
