(function () {
  var copy = {
    ru: {
      name: "Валентин Авдонин",
      role: "Frontend & Backend разработчик",
      theme_dark: "Тёмная",
      theme_light: "Светлая",
      intro_p1: "Делаю веб-приложения, серверные API и небольшие браузерные утилиты. Основной стек — TypeScript, React, Python и PostgreSQL.",
      intro_p2: "Предпочитаю простые, понятные решения без лишних зависимостей: чтобы код было легко читать, а сервис — спокойно поддерживать.",
      work_heading: "Проекты",
      blackbar_desc: "Закрашивание PDF и картинок прямо в браузере без загрузки файла на сервер. Встроенный OCR (RU/EN/ES), поиск и экспорт в плоскую картинку. Сделано для Merry Shipmas 2026.",
      devpulse_desc: "Канбан-доска задач на React 18 и TypeScript: поиск, фильтры по проектам и приоритетам, RU/EN, тёмная и светлая темы. Работает автономно в localStorage или в паре с taskboard-api.",
      taskboard_desc: "REST API для проектов и задач на FastAPI, SQLAlchemy 2.0 и Pydantic v2. Локально поднимается на SQLite, в Docker Compose — с PostgreSQL 16. Есть health-пробы, X-Request-ID и тесты pytest.",
      monitor_desc: "Компактный скрипт мониторинга Linux-процесса через systemd timer и logrotate. Отслеживает перезапуски по /proc/<pid>/stat и boot_id, атомарно пишет state и логирует реальный код ответа curl.",
      open_app: "Открыть",
      source_code: "Код",
      notes_link: "Описание",
      stack_heading: "Стек",
      infra_prefix: "Инфраструктурные и DevOps-проекты вынесены на отдельный профиль — ",
      links_heading: "Связь",
      footer_copy: "© 2026 Валентин Авдонин",
      hint_theme: "тема",
      hint_lang: "язык",
      copied: "скопировано"
    },
    en: {
      name: "Valentin Avdonin",
      role: "Frontend & Backend Developer",
      theme_dark: "Dark",
      theme_light: "Light",
      intro_p1: "I build web apps, backend APIs, and small browser utilities — mostly with TypeScript, React, Python, and PostgreSQL.",
      intro_p2: "I prefer straightforward code with minimal dependencies so things stay readable and easy to maintain over time.",
      work_heading: "Projects",
      blackbar_desc: "Redact PDFs and images locally in the browser without uploading files. Built-in OCR (EN/RU/ES), search, and flat image export. Made for Merry Shipmas 2026.",
      devpulse_desc: "Kanban task board in React 18 and TypeScript with search, project/priority filters, EN/RU switch, and light/dark themes. Runs offline with localStorage or connects to taskboard-api.",
      taskboard_desc: "REST API for projects and tasks using FastAPI, SQLAlchemy 2.0, and Pydantic v2. Runs on SQLite locally or PostgreSQL 16 in Docker Compose, with health probes, X-Request-ID, and pytest.",
      monitor_desc: "Minimal Bash + systemd timer script for watching a Linux process. Tracks restarts via /proc/<pid>/stat and boot_id, writes state atomically, and logs the real curl exit code.",
      open_app: "Live",
      source_code: "Code",
      notes_link: "README (RU)",
      stack_heading: "Stack",
      infra_prefix: "Infrastructure and DevOps work lives on a separate profile — ",
      links_heading: "Contact",
      footer_copy: "© 2026 Valentin Avdonin",
      hint_theme: "theme",
      hint_lang: "lang",
      copied: "copied"
    }
  };

  var langBtn = document.getElementById("lang-toggle");
  var themeBtn = document.getElementById("theme-toggle");
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var clockEl = document.getElementById("local-clock");

  function load(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }

  function save(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  var lang = load("va-lang-v2", "ru");
  if (lang !== "ru" && lang !== "en") lang = "ru";

  var theme = load("va-theme-v2", "light");
  if (theme !== "light" && theme !== "dark") theme = "light";

  function renderTheme() {
    document.documentElement.dataset.theme = theme;
    if (metaTheme) metaTheme.content = theme === "dark" ? "#0e1014" : "#fafafa";
    if (themeBtn) themeBtn.textContent = theme === "dark" ? copy[lang].theme_light : copy[lang].theme_dark;
    save("va-theme-v2", theme);
  }

  function renderLang() {
    document.documentElement.lang = lang;
    var t = copy[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    var note = document.querySelector('[data-i18n="infra_note"]');
    if (note) {
      var link = document.createElement("a");
      link.href = "https://github.com/qwertqaze102-prog/devops-portfolio-hub";
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "qwertqaze102-prog";
      note.textContent = t.infra_prefix;
      note.appendChild(link);
      note.appendChild(document.createTextNode("."));
    }
    if (langBtn) langBtn.textContent = lang === "ru" ? "EN" : "RU";
    renderTheme();
    save("va-lang-v2", lang);
  }

  function updateClock() {
    if (!clockEl) return;
    try {
      var now = new Date();
      var hhmm = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Yekaterinburg",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(now);
      clockEl.textContent = hhmm + " UTC+5";
    } catch (e) {
      clockEl.textContent = "UTC+5";
    }
  }

  function copyText(text, btn) {
    if (!btn) return;
    var original = btn.dataset.origLabel || btn.textContent;
    btn.dataset.origLabel = original;
    var finish = function () {
      btn.textContent = copy[lang].copied + " ✓";
      btn.classList.add("copied");
      setTimeout(function () {
        btn.textContent = btn.dataset.origLabel;
        btn.classList.remove("copied");
      }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(finish, function () {});
    } else {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); finish(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyText(btn.getAttribute("data-copy"), btn);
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
  setInterval(updateClock, 30000);
})();
