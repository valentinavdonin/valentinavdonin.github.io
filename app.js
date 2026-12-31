(function () {
  var copy = {
    ru: {
      brand_name: "Валентин Авдонин",
      nav_services: "Чем помогаю",
      nav_projects: "Проекты",
      nav_approach: "Подход",
      nav_contact: "Связь",
      theme_dark: "Тёмная",
      theme_light: "Светлая",
      hero_eyebrow: "Frontend & Backend разработчик",
      hero_title: "Собираю веб-приложения, API и рабочие инструменты под ключ.",
      hero_lead: "Привет, я Валентин. Помогаю превратить идею в живой сервис: от аккуратного интерфейса и базы данных до тестов, контейнера и HTTPS на своём домене. Стараюсь держать код простым, чтобы его можно было спокойно поддерживать через год.",
      cta_tg: "Написать в Telegram",
      cta_work: "Смотреть проекты",
      side_time_label: "Сейчас у меня",
      side_place: "Урал, UTC+5",
      side_avail_k: "Формат",
      side_avail_v: "Проектная работа, удалённо",
      side_lang_k: "Языки",
      side_dom_k: "Адрес",
      services_title: "Чем могу помочь",
      services_sub: "Не только репозитории на GitHub — задачи от макета до работающего сервиса.",
      srv1_t: "Веб-интерфейсы и утилиты",
      srv1_d: "Адаптивные сайты, личные кабинеты, дашборды и браузерные инструменты на React, TypeScript или чистом JS — быстрые и понятные без лишнего визуального шума.",
      srv2_t: "Серверные API и данные",
      srv2_d: "REST API на Python (FastAPI) и Node.js, проектирование схем PostgreSQL и SQLite, кэширование на Redis, валидация, OpenAPI-документация и автотесты.",
      srv3_t: "Автоматизация и запуск",
      srv3_d: "Сборка в Docker Compose, настройка Linux / systemd / Nginx, CI-проверки, привязка доменов и выпуск SSL — чтобы проект нормально работал в сети.",
      projects_title: "Избранные проекты",
      projects_sub: "Живые продукты, полные стеки и системные утилиты — без учебных заглушек.",
      blackbar_desc: "Инструмент для приватного закрашивания PDF и картинок прямо в браузере. Файл не уходит на сервер: внутри локальный OCR (RU/EN/ES), поиск с экранной клавиатурой и экспорт в плоскую картинку.",
      open_live: "Открыть продукт",
      view_code: "Код",
      pair_desc: "Цельная связка frontend + backend: канбан-доска на React 18 с поиском, фильтрами и офлайн-режимом в localStorage, плюс REST API на FastAPI, SQLAlchemy 2.0 и PostgreSQL 16 в Docker Compose.",
      monitor_desc: "Скрипт мониторинга Linux-процесса через systemd timer и logrotate. Безопасно читает /proc/<pid>/stat и boot_id, атомарно пишет state и сохраняет настоящий код ошибки curl. Покрыт тестами (13/13).",
      read_notes: "Описание",
      infra_kicker: "Отдельное направление · DevOps & SRE",
      infra_desc: "Инфраструктурные и платформенные проекты веду отдельно: Kubernetes, Terraform для AWS, Ansible, Prometheus/Grafana, Loki и готовые шаблоны CI/CD (14 открытых репозиториев).",
      infra_s1: "инфра-репо",
      infra_s2: "основной фокус",
      open_site: "Открыть сайт",
      approach_title: "Как работаю",
      approach_sub: "Короткий процесс без лишних созвонов и раздутого ТЗ.",
      st1_t: "Разбираю задачу",
      st1_d: "Уточняю цель, ограничения и самый прямой способ сделать рабочую первую версию.",
      st2_t: "Собираю и проверяю",
      st2_d: "Пишу понятный код без лишних зависимостей, проверяю ключевые сценарии тестами.",
      st3_t: "Довожу до живой ссылки",
      st3_d: "Настраиваю сборку, Docker или статический хостинг, домен, HTTPS и короткий README.",
      stack_label: "Инструменты",
      ops_label: "Среда",
      facts_label: "Коротко о профиле",
      f_repos: "открытых репо (Full-Stack)",
      f_ach: "достижения GitHub",
      f_ops: "открытых репо (DevOps / SRE)",
      f_sites: "живых сайта с проектами",
      contact_kicker: "Связь",
      contact_title: "Есть задача или идея? Напишите напрямую.",
      contact_desc: "Быстрее всего отвечаю в Telegram. Подойдут и короткое описание задачи, и ссылка на проект или вакансию.",
      copy_word: "копировать",
      copied: "готово",
      footer_name: "Валентин Авдонин",
      footer_note: "T — тема · L — язык"
    },
    en: {
      brand_name: "Valentin Avdonin",
      nav_services: "Services",
      nav_projects: "Projects",
      nav_approach: "Process",
      nav_contact: "Contact",
      theme_dark: "Dark",
      theme_light: "Light",
      hero_eyebrow: "Frontend & Backend Developer",
      hero_title: "I build web apps, APIs, and practical tools end to end.",
      hero_lead: "Hi, I'm Valentin. I turn ideas into running software — from clean interfaces and databases to tests, containers, and live HTTPS on your own domain. I keep code straightforward so it stays easy to maintain.",
      cta_tg: "Message on Telegram",
      cta_work: "View projects",
      side_time_label: "Local time",
      side_place: "Ural, UTC+5",
      side_avail_k: "Availability",
      side_avail_v: "Project work, remote",
      side_lang_k: "Languages",
      side_dom_k: "Domain",
      services_title: "What I can help with",
      services_sub: "More than GitHub repos — taking tasks from an idea to a live service.",
      srv1_t: "Web interfaces & tools",
      srv1_d: "Responsive sites, dashboards, and client-side browser utilities built with React, TypeScript, or vanilla JS — fast, legible, and free of clutter.",
      srv2_t: "Backend APIs & data",
      srv2_d: "REST APIs with Python (FastAPI) and Node.js, PostgreSQL and SQLite schemas, Redis caching, validation, OpenAPI docs, and automated tests.",
      srv3_t: "Automation & shipping",
      srv3_d: "Docker Compose setups, Linux / systemd / Nginx configuration, CI checks, custom domains, and TLS certificates so projects run reliably online.",
      projects_title: "Selected projects",
      projects_sub: "Live products, full-stack builds, and systems tooling.",
      blackbar_desc: "Privacy-first PDF and image redactor running in the browser. Files stay on your device: local WASM OCR (EN/RU/ES), search with an on-screen keyboard, and flat raster export.",
      open_live: "Open app",
      view_code: "Code",
      pair_desc: "End-to-end frontend + backend build: a React 18 Kanban board with search, filters, and offline localStorage mode paired with a FastAPI, SQLAlchemy 2.0, and PostgreSQL 16 API in Docker Compose.",
      monitor_desc: "Linux process monitor using systemd timer and logrotate. Safely parses /proc/<pid>/stat and boot_id, updates state atomically, logs real curl exit codes, and includes 13/13 automated tests.",
      read_notes: "README (RU)",
      infra_kicker: "Separate track · DevOps & SRE",
      infra_desc: "Infrastructure and platform engineering live on a separate profile: Kubernetes, AWS Terraform modules, Ansible, Prometheus/Grafana, Loki, and CI/CD templates (14 public repos).",
      infra_s1: "infra repos",
      infra_s2: "main focus",
      open_site: "Visit site",
      approach_title: "How I work",
      approach_sub: "Short, direct workflow without endless meetings.",
      st1_t: "Clarify the goal",
      st1_d: "Pin down what actually matters and pick the simplest path to a working first version.",
      st2_t: "Build & verify",
      st2_d: "Write readable code with minimal dependencies and test the important paths.",
      st3_t: "Ship it live",
      st3_d: "Set up the build, Docker or static hosting, custom domain, HTTPS, and a clear README.",
      stack_label: "Tools",
      ops_label: "Runtime",
      facts_label: "At a glance",
      f_repos: "public repos (Full-Stack)",
      f_ach: "GitHub achievements",
      f_ops: "public repos (DevOps / SRE)",
      f_sites: "live portfolio sites",
      contact_kicker: "Contact",
      contact_title: "Have a task or idea? Reach out directly.",
      contact_desc: "Telegram is the fastest way to reach me. A short note, project link, or role description works great.",
      copy_word: "copy",
      copied: "copied",
      footer_name: "Valentin Avdonin",
      footer_note: "T — theme · L — lang"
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

  var lang = load("va-lang-v5", "ru");
  if (lang !== "ru" && lang !== "en") lang = "ru";

  var theme = load("va-theme-v5", "light");
  if (theme !== "light" && theme !== "dark") theme = "light";

  function renderTheme() {
    document.documentElement.dataset.theme = theme;
    if (metaTheme) metaTheme.content = theme === "dark" ? "#111110" : "#f0efe9";
    if (themeBtn) themeBtn.textContent = theme === "dark" ? copy[lang].theme_light : copy[lang].theme_dark;
    save("va-theme-v5", theme);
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
    save("va-lang-v5", lang);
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
        target.textContent = em ? copy[lang].copy_word : prev;
        el.classList.remove("copied");
      }, 1300);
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
