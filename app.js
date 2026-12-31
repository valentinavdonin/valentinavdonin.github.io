(function () {
  var copy = {
    ru: {
      theme_dark: "Тёмная",
      theme_light: "Светлая",
      name: "Валентин Авдонин",
      role: "Frontend и Backend",
      hero_bio: "Привет. Делаю сайты, серверные API и всякие мелкие штуки для браузера. В основном на TypeScript, React, Python и PostgreSQL — без лишнего шума и раздутых зависимостей.",
      clock_label: "Сейчас у меня",
      clock_tz: "Урал, UTC+5",
      stat_repos: "открытых репо",
      stat_ach: "достижения",
      blackbar_desc: "Открываешь PDF или скрин, закрашиваешь лишнее и сохраняешь плоскую картинку — файл никуда не улетает. Внутри OCR на русском, английском и испанском.",
      open_app: "Открыть",
      code_link: "Код",
      readme_ru: "Описание",
      pair_desc: "Канбан-доска на React с поиском и фильтрами плюс бэкенд на FastAPI, SQLAlchemy и Postgres в Docker. Если бэк не запущен — доска просто работает в localStorage.",
      monitor_desc: "Маленький скрипт для Linux: раз в минуту смотрит на процесс, ловит перезапуск по /proc/stat и boot_id, пингует сервер и пишет реальный код ошибки curl в лог.",
      stack_label: "Чем обычно пользуюсь",
      ops_label: "Инфра",
      contact_label: "Написать",
      copy_word: "копировать",
      copied: "готово",
      infra_label: "Другой мой профиль",
      infra_prefix: "Задачи по Kubernetes, Terraform, Ansible и мониторингу держу отдельно на ",
      infra_suffix: " — там ещё 14 открытых репозиториев.",
      footer_copy: "© 2026 Валентин Авдонин",
      footer_note: "T — тема, L — язык"
    },
    en: {
      theme_dark: "Dark",
      theme_light: "Light",
      name: "Valentin Avdonin",
      role: "Frontend & Backend",
      hero_bio: "Hi, I'm Valentin. I build websites, backend APIs, and small browser tools — mostly TypeScript, React, Python, and PostgreSQL. Keeping things simple and easy to maintain.",
      clock_label: "Local time",
      clock_tz: "UTC+5",
      stat_repos: "public repos",
      stat_ach: "achievements",
      blackbar_desc: "Open a PDF or screenshot, black out sensitive parts, and save a flat image without uploading anything. Includes OCR for Russian, English, and Spanish.",
      open_app: "Open",
      code_link: "Code",
      readme_ru: "README (RU)",
      pair_desc: "A React Kanban board with search and filters paired with a FastAPI, SQLAlchemy, and Postgres backend in Docker. Runs fine on localStorage when the API is offline.",
      monitor_desc: "A small Linux script that checks a process every minute, spots restarts via /proc/stat and boot_id, pings an endpoint, and logs the real curl exit code.",
      stack_label: "What I usually work with",
      ops_label: "Infra",
      contact_label: "Email",
      copy_word: "copy",
      copied: "copied",
      infra_label: "Another profile",
      infra_prefix: "Kubernetes, Terraform, Ansible, and monitoring repos live separately on ",
      infra_suffix: " (14 public repos).",
      footer_copy: "© 2026 Valentin Avdonin",
      footer_note: "T — theme, L — lang"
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

  var lang = load("va-lang-bento2", "ru");
  if (lang !== "ru" && lang !== "en") lang = "ru";

  var theme = load("va-theme-bento2", "light");
  if (theme !== "light" && theme !== "dark") theme = "light";

  function renderTheme() {
    document.documentElement.dataset.theme = theme;
    if (metaTheme) metaTheme.content = theme === "dark" ? "#111110" : "#f0efe9";
    if (themeBtn) themeBtn.textContent = theme === "dark" ? copy[lang].theme_light : copy[lang].theme_dark;
    save("va-theme-bento2", theme);
  }

  function renderLang() {
    document.documentElement.lang = lang;
    var t = copy[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    var infraP = document.querySelector('[data-i18n="infra_desc"]');
    if (infraP) {
      var strong = document.createElement("strong");
      strong.textContent = "qwertqaze102-prog";
      infraP.textContent = t.infra_prefix;
      infraP.appendChild(strong);
      infraP.appendChild(document.createTextNode(t.infra_suffix));
    }
    if (langBtn) langBtn.textContent = lang === "ru" ? "EN" : "RU";
    renderTheme();
    save("va-lang-bento2", lang);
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
