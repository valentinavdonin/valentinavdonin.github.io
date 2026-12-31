(function () {
  var SNIPPETS = {
    api: {
      label: "bash — taskboard-api (FastAPI + SQLAlchemy 2.0 + PostgreSQL)",
      code: [
        "# Run locally with PostgreSQL 16",
        "docker compose up --build",
        "",
        "# Create project & task",
        'curl -s -X POST http://localhost:8000/api/v1/projects \\',
        '  -H "Content-Type: application/json" \\',
        '  -d \'{"name":"Core","description":"Main service"}\'',
        "",
        "# Filter & summarize",
        'curl -s "http://localhost:8000/api/v1/tasks?status=in_progress&limit=20"',
        "curl -s http://localhost:8000/api/v1/summary"
      ].join("\n")
    },
    ui: {
      label: "ts — devpulse-ui/src/lib/store.ts",
      code: [
        "export function computeSummary(tasks: Task[]): TaskSummary {",
        "  const total = tasks.length;",
        "  let todo = 0, inProgress = 0, done = 0;",
        "  for (const task of tasks) {",
        '    if (task.status === "todo") todo += 1;',
        '    else if (task.status === "in_progress") inProgress += 1;',
        "    else done += 1;",
        "  }",
        "  const completionPercent = total > 0",
        "    ? Math.round((done / total) * 1000) / 10",
        "    : 0;",
        "  return { total, todo, inProgress, done, completionPercent };",
        "}"
      ].join("\n")
    },
    cli: {
      label: "bash — test-monitor (make test)",
      code: [
        "$ make test",
        "bash tests/test_monitor.sh",
        "PASS: version flag",
        "PASS: not running skips curl",
        "PASS: restart logged (old pid=123 starttime=5000 -> new pid=456 starttime=9999)",
        "PASS: reboot does not log restart",
        "PASS: curl exit code preserved (exit=22)",
        "",
        "Summary: PASS=13 FAIL=0"
      ].join("\n")
    }
  };

  var PREVIEWS = {
    blackbar: {
      url: "valentinavdonin.github.io/blackbar",
      href: "https://valentinavdonin.github.io/blackbar/",
      stack: "pdf.js · pdf-lib · tesseract.js · MIT",
      img: "./assets/blackbar.jpg",
      alt: "Blackbar screenshot"
    },
    devpulse: {
      url: "fullstack.localhost.cc/devpulse",
      href: "./devpulse/",
      stack: "React 18 · TypeScript · Vite 6 · MIT",
      img: "./assets/devpulse.jpg",
      alt: "DevPulse UI Kanban screenshot"
    },
    taskboard: {
      url: "github.com/valentinavdonin/taskboard-api",
      href: "https://github.com/valentinavdonin/taskboard-api",
      stack: "FastAPI · SQLAlchemy 2.0 · PostgreSQL 16",
      code: [
        "GET    /healthz",
        "GET    /readyz",
        "POST   /api/v1/projects",
        "GET    /api/v1/tasks?status=in_progress",
        "PATCH  /api/v1/tasks/{id}",
        "GET    /api/v1/summary",
        "",
        "$ pytest -q",
        "4 passed in 1.51s",
        "",
        "Headers: X-Request-ID, OpenAPI /docs"
      ].join("\n")
    },
    monitor: {
      url: "github.com/valentinavdonin/test-monitor",
      href: "https://github.com/valentinavdonin/test-monitor",
      stack: "Bash · systemd · logrotate · Makefile",
      code: [
        "$ make test",
        "bash tests/test_monitor.sh",
        "PASS: version flag (1.1.0)",
        "PASS: /proc/<pid>/stat with spaces",
        "PASS: atomic state update (mktemp+mv)",
        "PASS: curl exit code preserved",
        "PASS: reboot does not log restart",
        "",
        "Summary: PASS=13 FAIL=0"
      ].join("\n")
    }
  };

  var I18N = {
    ru: {
      navHello: "Привет",
      navAbout: "О себе",
      navServices: "Что делаю",
      navStack: "Стек",
      navProjects: "Работы",
      navWorkflow: "Как работаю",
      navCode: "Код и API",
      navContacts: "Контакты",
      heroKicker: "Full-Stack · Frontend & Backend",
      heroLine1: "Привет, я Валентин",
      heroLine2: "Авдонин",
      heroLead: "Делаю веб-приложения, REST API и небольшие утилиты для браузера и Linux. Основной стек — TypeScript, React, Python, FastAPI и PostgreSQL.",
      ctaProjects: "Смотреть работы",
      wmAbout: "о себе",
      aboutA: "О",
      aboutB: "себе",
      aboutCaps: "ВАЛЕНТИН АВДОНИН · РАЗРАБОТЧИК",
      aboutP1: "Собираю проекты целиком — от интерфейса в браузере до API, схемы базы данных, Docker-контейнера и тестов. Делаю ставку на понятную архитектуру, строгую типизацию и минимум лишних зависимостей.",
      statRepos: "публичных репозиториев",
      statApps: "живых веб-приложения",
      statAch: "достижения GitHub",
      wmServices: "направления",
      servA: "Что",
      servB: "я делаю",
      s1Title: "ВЕБ-ПРИЛОЖЕНИЯ\nИ ИНТЕРФЕЙСЫ",
      s1Text: "SPA, панели управления и браузерные инструменты на React и TypeScript. Клиентская обработка файлов через Canvas, Web Workers и WebAssembly.",
      s2Title: "BACKEND\nИ REST API",
      s2Text: "Серверы на FastAPI и Node.js, валидация Pydantic, SQLAlchemy 2.0, PostgreSQL и SQLite. OpenAPI-схема, health-чеки, миграции и тесты pytest.",
      s3Title: "АВТОМАТИЗАЦИЯ\nИ LINUX-УТИЛИТЫ",
      s3Text: "Скрипты Bash, systemd oneshot/timer, logrotate, Makefile и CI-пайплайны. Аккуратная обработка ошибок и автотесты без магии.",
      wmStack: "технологии",
      stackA: "Основной",
      stackB: "стек",
      stackOps: "Отдельный трек:",
      wmProjects: "проекты",
      projA: "Мои",
      projB: "работы",
      fAll: "Все",
      pBlackbar: "Браузерное закрашивание PDF и изображений без загрузки файла на сервер. Встроенный OCR (RU/EN/ES), экранная клавиатура, темы и экспорт в плоский растр. Merry Shipmas 2026.",
      pDevpulse: "Интерфейс управления задачами на React 18, TypeScript (strict) и Vite 6. Поиск, фильтры, RU/EN, тёмная/светлая тема, 5 юнит-тестов. Работает на localStorage или с taskboard-api через VITE_API_URL.",
      pTaskboard: "REST API для проектов и задач на FastAPI, SQLAlchemy 2.0 и Pydantic v2. Локально на SQLite, в Docker Compose — с PostgreSQL 16. /healthz, /readyz, X-Request-ID, OpenAPI и тесты pytest (4/4).",
      pMonitor: "Лёгкий сервис systemd oneshot + timer + logrotate. Корректный разбор /proc/<pid>/stat при пробелах в имени, реальный код выхода curl, атомарная запись состояния и 13/13 автотестов.",
      openLive: "Открыть ↗",
      openDemo: "Живое демо ↗",
      openRepo: "Репозиторий ↗",
      source: "Код",
      allRepos: "Все публичные репозитории на GitHub →",
      wmWorkflow: "процесс",
      wfA: "Как",
      wfB: "работаю",
      wf1Title: "От идеи\nдо рабочего демо",
      wf1Sub: "MVP / Новый сервис / Веб-инструмент",
      wfApproach: "КАК ВЫГЛЯДИТ",
      wf1Body: "Фиксируем задачу и минимум нужных экранов/эндпоинтов. Собираю рабочий прототип в браузере, добавляю API и схему БД, покрываю критичные места тестами.",
      wfOutput: "НА ВЫХОДЕ",
      wf1Out: "Чистый репозиторий, Dockerfile / Compose, понятный README и живое демо.",
      wf2Title: "Доработка\nи стабилизация",
      wf2Sub: "Багфиксы / Рефакторинг / Интеграции",
      wf2Body: "Разбираю узкие места и баги по факту — логи, код выхода, граничные случаи. Чищу типизацию и зависимости, добавляю проверки в CI.",
      wfInfra: "ИНФРАСТРУКТУРА",
      wf2Out: "Если нужен деплой, TLS, мониторинг или Kubernetes — подключаю стек из DevOps-профиля.",
      wmCode: "код",
      codeA: "Код",
      codeB: "и API",
      wmContacts: "контакты",
      contA: "Связаться",
      contB: "со мной",
      contLoc: "Удалённо · UTC+5 · Открыт к интересным задачам и проектам",
      clickCopy: "нажмите, чтобы скопировать",
      copied: "скопировано ✓"
    },
    en: {
      navHello: "Hello",
      navAbout: "About",
      navServices: "What I do",
      navStack: "Stack",
      navProjects: "Work",
      navWorkflow: "Process",
      navCode: "Code & API",
      navContacts: "Contact",
      heroKicker: "Full-Stack · Frontend & Backend",
      heroLine1: "Hi, I'm Valentin",
      heroLine2: "Avdonin",
      heroLead: "I build web apps, REST APIs, and small browser and Linux utilities. Core stack: TypeScript, React, Python, FastAPI, and PostgreSQL.",
      ctaProjects: "View projects",
      wmAbout: "about",
      aboutA: "About",
      aboutB: "me",
      aboutCaps: "VALENTIN AVDONIN · DEVELOPER",
      aboutP1: "I build projects end to end — from browser UI down to the API, database schema, Docker container, and tests. Focused on clear architecture, strict typing, and minimal dependencies.",
      statRepos: "public repositories",
      statApps: "live web apps",
      statAch: "GitHub achievements",
      wmServices: "focus",
      servA: "What",
      servB: "I do",
      s1Title: "WEB APPS\n& INTERFACES",
      s1Text: "SPAs, dashboards, and client-side tools built with React and TypeScript. Local file processing via Canvas, Web Workers, and WebAssembly.",
      s2Title: "BACKEND\n& REST API",
      s2Text: "Services in FastAPI and Node.js with Pydantic validation, SQLAlchemy 2.0, PostgreSQL, and SQLite. OpenAPI schema, health checks, and pytest suites.",
      s3Title: "AUTOMATION\n& LINUX TOOLS",
      s3Text: "Bash scripts, systemd oneshot/timer units, logrotate, Makefiles, and CI pipelines. Explicit error handling and deterministic tests.",
      wmStack: "stack",
      stackA: "Core",
      stackB: "stack",
      stackOps: "Separate track:",
      wmProjects: "projects",
      projA: "Selected",
      projB: "work",
      fAll: "All",
      pBlackbar: "Client-side PDF and image redaction tool with zero server uploads. Local OCR (EN/RU/ES), on-screen keyboard, dark/light themes, and flat raster export. Merry Shipmas 2026.",
      pDevpulse: "Task board built with React 18, TypeScript (strict), and Vite 6. Search, filters, EN/RU toggle, light/dark themes, and 5 unit tests. Runs on localStorage or taskboard-api via VITE_API_URL.",
      pTaskboard: "REST API for projects and tasks using FastAPI, SQLAlchemy 2.0, and Pydantic v2. SQLite locally or PostgreSQL 16 in Docker Compose. /healthz, /readyz, X-Request-ID, OpenAPI, and pytest (4/4).",
      pMonitor: "Compact Linux monitor (systemd oneshot + timer + logrotate). Safe /proc/<pid>/stat parsing with spaces in comm, real curl exit code capture, atomic state writes, and 13/13 tests.",
      openLive: "Open app ↗",
      openDemo: "Live demo ↗",
      openRepo: "Repository ↗",
      source: "Code",
      allRepos: "All public repositories on GitHub →",
      wmWorkflow: "process",
      wfA: "How",
      wfB: "I work",
      wf1Title: "From idea\nto working demo",
      wf1Sub: "MVP / New service / Web tool",
      wfApproach: "PROCESS",
      wf1Body: "Define the core problem and minimal screens or endpoints. Ship a working browser prototype, add the API and DB schema, and cover critical paths with tests.",
      wfOutput: "DELIVERABLES",
      wf1Out: "Clean repository, Dockerfile / Compose, concise README, and a live demo.",
      wf2Title: "Fixes &\nstabilization",
      wf2Sub: "Debugging / Refactoring / Integrations",
      wf2Body: "Track down real failure modes — logs, exit codes, edge cases. Tighten types and dependencies, and wire checks into CI.",
      wfInfra: "INFRASTRUCTURE",
      wf2Out: "When deployment, TLS, monitoring, or Kubernetes are needed, I connect the DevOps track.",
      wmCode: "code",
      codeA: "Code",
      codeB: "& API",
      wmContacts: "contacts",
      contA: "Get in",
      contB: "touch",
      contLoc: "Remote · UTC+5 · Open to solid engineering work",
      clickCopy: "click to copy",
      copied: "copied ✓"
    }
  };

  function load(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var lang = load("va-lang-v8", "ru");
  if (lang !== "ru" && lang !== "en") lang = "ru";
  var activeFilter = "all";
  var activeSnip = "api";

  function applyLang() {
    document.documentElement.lang = lang;
    var t = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!t[key]) return;
      if (t[key].indexOf("\n") !== -1) {
        el.innerHTML = "";
        t[key].split("\n").forEach(function (line, i) {
          if (i > 0) el.appendChild(document.createElement("br"));
          el.appendChild(document.createTextNode(line));
        });
      } else {
        el.textContent = t[key];
      }
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    save("va-lang-v8", lang);
  }

  function showPreview(id) {
    var data = PREVIEWS[id] || PREVIEWS.blackbar;
    document.getElementById("previewUrl").textContent = data.url;
    document.getElementById("previewStack").textContent = data.stack;
    document.getElementById("previewLink").setAttribute("href", data.href);
    var img = document.getElementById("previewImg");
    var codeWrap = document.getElementById("previewCode");
    if (data.img) {
      img.hidden = false;
      img.src = data.img;
      img.alt = data.alt || "";
      codeWrap.hidden = true;
    } else {
      img.hidden = true;
      codeWrap.hidden = false;
      document.getElementById("previewCodeText").textContent = data.code || "";
    }
    document.querySelectorAll(".project-row").forEach(function (row) {
      row.classList.toggle("active", row.getAttribute("data-id") === id);
    });
  }

  function filterProjects() {
    var firstVisible = null;
    document.querySelectorAll(".project-row").forEach(function (row) {
      var show = activeFilter === "all" || row.getAttribute("data-category") === activeFilter;
      row.hidden = !show;
      if (show && !firstVisible) firstVisible = row.getAttribute("data-id");
    });
    if (firstVisible) showPreview(firstVisible);
  }

  function renderSnippet() {
    var s = SNIPPETS[activeSnip] || SNIPPETS.api;
    document.getElementById("snipLabel").textContent = s.label;
    document.getElementById("snipCode").textContent = s.code;
    document.querySelectorAll(".snip-tab").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-snip") === activeSnip);
    });
  }

  function copyText(text, btn) {
    var done = function () {
      var hint = btn.querySelector(".copy-hint");
      if (hint) {
        var prev = hint.textContent;
        hint.textContent = I18N[lang].copied;
        btn.classList.add("copied");
        setTimeout(function () { hint.textContent = prev; btn.classList.remove("copied"); }, 1400);
        return;
      }
      var old = btn.dataset.orig || btn.textContent;
      btn.dataset.orig = old;
      btn.textContent = I18N[lang].copied;
      btn.classList.add("copied");
      setTimeout(function () { btn.textContent = old; btn.classList.remove("copied"); }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
    }
  }

  // Drawer controls
  var drawer = document.getElementById("drawer");
  var backdrop = document.getElementById("drawerBackdrop");
  var menuToggle = document.getElementById("menuToggle");
  function setDrawer(open) {
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    backdrop.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  }
  menuToggle.addEventListener("click", function () { setDrawer(!drawer.classList.contains("open")); });
  document.getElementById("drawerClose").addEventListener("click", function () { setDrawer(false); });
  backdrop.addEventListener("click", function () { setDrawer(false); });
  drawer.querySelectorAll("a[href^='#']").forEach(function (a) {
    a.addEventListener("click", function () { setDrawer(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setDrawer(false);
  });

  // Topbar scrolled state & dot scroll-spy
  var topbar = document.getElementById("topbar");
  function onScroll() {
    topbar.classList.toggle("scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var sections = Array.prototype.slice.call(document.querySelectorAll("main > section[id]"));
  var dots = Array.prototype.slice.call(document.querySelectorAll(".side-dots a"));
  if ("IntersectionObserver" in window && sections.length && dots.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        dots.forEach(function (d) {
          d.classList.toggle("active", d.getAttribute("data-section") === id);
        });
      });
    }, { rootMargin: "-42% 0px -42% 0px" });
    sections.forEach(function (s) { io.observe(s); });
  }

  // Events
  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      applyLang();
    });
  });

  document.querySelectorAll(".filter-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      activeFilter = b.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach(function (x) {
        x.classList.toggle("active", x === b);
      });
      filterProjects();
    });
  });

  document.querySelectorAll(".project-row").forEach(function (row) {
    var id = row.getAttribute("data-id");
    row.addEventListener("mouseenter", function () { showPreview(id); });
    row.addEventListener("focus", function () { showPreview(id); });
    row.addEventListener("click", function (e) {
      if (e.target.closest("a, button")) return;
      showPreview(id);
    });
  });

  document.querySelectorAll(".snip-tab").forEach(function (b) {
    b.addEventListener("click", function () {
      activeSnip = b.getAttribute("data-snip");
      renderSnippet();
    });
  });

  document.getElementById("snipCopy").addEventListener("click", function () {
    copyText((SNIPPETS[activeSnip] || SNIPPETS.api).code, this);
  });

  document.querySelectorAll("[data-copy]").forEach(function (el) {
    el.addEventListener("click", function () {
      copyText(el.getAttribute("data-copy"), el);
    });
  });

  applyLang();
  renderSnippet();
  showPreview("blackbar");
})();