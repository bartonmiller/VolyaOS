/* VolyaOS 1.3 — Volya Prism Start Page & Landing Site Controller (Zero external dependencies) */
(function () {
  "use strict";

  var THEME_KEY = "volyaos.prism.theme";
  var LANG_KEY = "volyaos.prism.lang";
  var ENGINE_KEY = "volyaos.prism.engine";

  var ENGINES = {
    ddg: { name: "DuckDuckGo", url: "https://duckduckgo.com/?q=" },
    startpage: { name: "Startpage", url: "https://www.startpage.com/sp/search?query=" },
    google: { name: "Google", url: "https://www.google.com/search?q=" }
  };

  var I18N = {
    uk: {
      "nav.start": "Стартова",
      "nav.why": "Чому VolyaOS",
      "nav.features": "Екосистема",
      "nav.compare": "Порівняння",
      "nav.download": "Завантаження",
      "view.start": "Стартова панель",
      "view.showcase": "Огляд системи",
      "theme.light": "Світла",
      "theme.dark": "Темна",
      "start.greeting": "Вітаємо у VolyaOS 1.3",
      "start.sub": "Швидкий локальний запуск • Оптичне скло Volya Prism • Wayland GNOME 51.1",
      "search.placeholder": "Пошук у мережі або введіть URL… (натисніть /)",
      "search.btn": "Знайти",
      "tile.why.title": "Чому VolyaOS",
      "tile.why.sub": "Філософія, Btrfs і відмінності",
      "tile.features.title": "Можливості 1.3",
      "tile.features.sub": "8 застосунків VolyaSoft + Prism",
      "tile.download.title": "ISO та SHA256",
      "tile.download.sub": "Завантаження та перевірка образу",
      "tile.flathub.title": "Flathub",
      "tile.flathub.sub": "Каталог програм Flatpak",
      "tile.github.title": "GitHub",
      "tile.github.sub": "Відкритий код та релізи",
      "tile.dou.title": "DOU.ua",
      "tile.dou.sub": "Українська ІТ-спільнота",
      "tile.itc.title": "ITC.ua",
      "tile.itc.sub": "Технологічні новини України",
      "tile.tg.title": "Telegram розробника",
      "tile.tg.sub": "Зворотний звʼязок @bartonmiller",
      "hero.kicker": "Fedora Workstation 45 · GNOME Shell 51.1 · Wayland",
      "hero.title": "Українська настільна ОС із живим оптичним склом Volya Prism",
      "hero.lead": "VolyaOS 1.3 (GNOME Edition) поєднує інженерну базу Fedora 45, тришарову оптику Liquid Glass, захист оновлень на рівні Btrfs + Snapper + GRUB і власну GTK4-екосистему VolyaSoft під вільною ліцензією GNU GPL-3.0.",
      "hero.cta.download": "Отримати VolyaOS 1.3 ISO",
      "hero.cta.why": "Дізнатися переваги",
      "hero.aside.sub": "100% вільне ПЗ без прихованої телеметрії та хмарних привʼязок.",
      "preview.title": "Інтерактивний превʼю-стенд Volya Prism",
      "preview.sub": "Перемикайте світлу й темну теми зверху — оцініть тришарове скло (бічна панель 0.50/0.46, робоча область 0.80/0.76, френель 135° та кути 16px).",
      "why.title": "Чому VolyaOS 1.3 замість базової Fedora чи Ubuntu?",
      "why.sub": "Готова до щоденної праці система без тижневого доналаштування після встановлення.",
      "features.title": "Екосистема VolyaSoft (GTK4 / libadwaita + org.volyaos.System1)",
      "features.sub": "Вісім нативних інструментів, обʼєднаних асинхронною службою volyad та Polkit.",
      "compare.title": "Порівняння з базовою Fedora Workstation та Ubuntu LTS",
      "compare.sub": "Ключові інженерні й візуальні можливості прямо з коробки.",
      "dl.title": "Завантаження VolyaOS 1.3 та перевірка SHA256",
      "dl.sub": "Відтворюваний гібридний UEFI + BIOS Live ISO, зібраний у чистому mock-середовищі з SELinux Enforcing.",
      "dl.copy_sha": "Копіювати команду SHA256",
      "dl.copied": "Скопійовано до буфера обміну",
      "footer.license": "VolyaOS 1.3 • Вільне ПЗ (GPL-3.0) • Автор і розробник: Нанко Тарас (Barton Miller)"
    },
    en: {
      "nav.start": "Start Page",
      "nav.why": "Why VolyaOS",
      "nav.features": "Ecosystem",
      "nav.compare": "Comparison",
      "nav.download": "Download",
      "view.start": "Start Hub",
      "view.showcase": "System Showcase",
      "theme.light": "Light",
      "theme.dark": "Dark",
      "start.greeting": "Welcome to VolyaOS 1.3",
      "start.sub": "Instant Offline Launch • Volya Prism Optical Glass • Wayland GNOME 51.1",
      "search.placeholder": "Search the web or enter URL… (press /)",
      "search.btn": "Search",
      "tile.why.title": "Why VolyaOS",
      "tile.why.sub": "Architecture, Btrfs & advantages",
      "tile.features.title": "Features 1.3",
      "tile.features.sub": "8 VolyaSoft apps + Volya Prism",
      "tile.download.title": "ISO & SHA256",
      "tile.download.sub": "Download & checksum verification",
      "tile.flathub.title": "Flathub",
      "tile.flathub.sub": "Linux Flatpak app directory",
      "tile.github.title": "GitHub",
      "tile.github.sub": "Open-source repositories & releases",
      "tile.dou.title": "DOU.ua",
      "tile.dou.sub": "Ukrainian engineering community",
      "tile.itc.title": "ITC.ua",
      "tile.itc.sub": "Ukrainian tech news & reviews",
      "tile.tg.title": "Developer Telegram",
      "tile.tg.sub": "Contact @bartonmiller",
      "hero.kicker": "Fedora Workstation 45 · GNOME Shell 51.1 · Wayland",
      "hero.title": "Ukrainian-First Desktop OS with True Optical Liquid Glass",
      "hero.lead": "VolyaOS 1.3 (GNOME Edition) unites Fedora Workstation 45 engineering with three-layer Volya Prism glass physics, atomic Btrfs + Snapper + GRUB recovery, and the native GTK4/libadwaita VolyaSoft suite under GNU GPL-3.0.",
      "hero.cta.download": "Get VolyaOS 1.3 ISO",
      "hero.cta.why": "Explore Advantages",
      "hero.aside.sub": "100% Free & Open-Source Software with zero telemetry or vendor lock-in.",
      "preview.title": "Interactive Volya Prism Preview",
      "preview.sub": "Toggle Light and Dark modes above to inspect layered optical glass (sidebar 0.50/0.46, content 0.80/0.76, 135deg Fresnel rims, 16px corners).",
      "why.title": "Why Choose VolyaOS 1.3 Over Stock Fedora or Ubuntu?",
      "why.sub": "Turnkey engineering, atomic safety, and cohesive design out of the box.",
      "features.title": "VolyaSoft Ecosystem (GTK4 / libadwaita + org.volyaos.System1)",
      "features.sub": "Eight first-party native applications powered by the asynchronous volyad D-Bus daemon.",
      "compare.title": "Comparison vs. Stock Fedora Workstation & Ubuntu LTS",
      "compare.sub": "Architectural and visual capabilities available immediately after boot.",
      "dl.title": "Download VolyaOS 1.3 & Verify SHA256",
      "dl.sub": "Reproducible hybrid UEFI + BIOS Live ISO built in isolated mock with host SELinux Enforcing.",
      "dl.copy_sha": "Copy SHA256 Check Command",
      "dl.copied": "Copied to clipboard",
      "footer.license": "VolyaOS 1.3 • Free Software (GPL-3.0) • Author & Developer: Nanko Taras (Barton Miller)"
    }
  };

  function safeGet(key, fallback) {
    try {
      return window.localStorage.getItem(key) || fallback;
    } catch (_e) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_e) {
      /* file:// restricted storage fallback */
    }
  }

  var state = {
    theme: safeGet(
      THEME_KEY,
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    ),
    lang: safeGet(LANG_KEY, "uk"),
    view: document.body.getAttribute("data-default-view") || (window.location.protocol === "file:" ? "start" : "showcase"),
    engine: safeGet(ENGINE_KEY, "ddg")
  };

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    safeSet(THEME_KEY, state.theme);
    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-theme-btn") === state.theme;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function applyView(view) {
    state.view = view === "showcase" ? "showcase" : "start";
    document.body.setAttribute("data-view", state.view);
    document.querySelectorAll("[data-view-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-view-btn") === state.view;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function applyLang(lang) {
    state.lang = lang === "en" ? "en" : "uk";
    document.documentElement.setAttribute("lang", state.lang);
    safeSet(LANG_KEY, state.lang);
    var dict = I18N[state.lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    updateClock();
  }

  function updateClock() {
    var timeEl = document.getElementById("live-clock-time");
    var dateEl = document.getElementById("live-clock-date");
    if (!timeEl || !dateEl) return;
    var now = new Date();
    var locale = state.lang === "en" ? "en-US" : "uk-UA";
    try {
      timeEl.textContent = now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
      dateEl.textContent = now.toLocaleDateString(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch (_e) {
      timeEl.textContent = now.toTimeString().slice(0, 5);
      dateEl.textContent = now.toDateString();
    }
  }

  function bindControls() {
    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(btn.getAttribute("data-theme-btn"));
      });
    });

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang-btn"));
      });
    });

    document.querySelectorAll("[data-view-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyView(btn.getAttribute("data-view-btn"));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    var engineSelect = document.getElementById("search-engine");
    var searchForm = document.getElementById("volya-search-form");
    var searchInput = document.getElementById("volya-search-input");

    if (engineSelect) {
      if (ENGINES[state.engine]) {
        engineSelect.value = state.engine;
      }
      engineSelect.addEventListener("change", function () {
        state.engine = engineSelect.value;
        safeSet(ENGINE_KEY, state.engine);
      });
    }

    if (searchForm && searchInput) {
      searchForm.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var q = searchInput.value.trim();
        if (!q) return;
        if (/^https?:\/\//i.test(q)) {
          window.location.href = q;
          return;
        }
        if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(q) && q.indexOf(" ") === -1) {
          window.location.href = "https://" + q;
          return;
        }
        var eng = ENGINES[(engineSelect && engineSelect.value) || state.engine] || ENGINES.ddg;
        window.location.href = eng.url + encodeURIComponent(q);
      });

      document.addEventListener("keydown", function (ev) {
        if (ev.key === "/" && document.activeElement !== searchInput && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
          var tag = document.activeElement ? document.activeElement.tagName : "";
          if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
            ev.preventDefault();
            searchInput.focus();
          }
        }
      });
    }

    var copyBtn = document.getElementById("copy-sha-btn");
    var shaCmd = document.getElementById("sha-verify-cmd");
    if (copyBtn && shaCmd) {
      copyBtn.addEventListener("click", function () {
        var txt = shaCmd.textContent.trim();
        var done = function () {
          var prev = copyBtn.textContent;
          copyBtn.textContent = I18N[state.lang]["dl.copied"];
          setTimeout(function () {
            copyBtn.textContent = I18N[state.lang]["dl.copy_sha"] || prev;
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(done, function () {});
        }
      });
    }
  }

  applyTheme(state.theme);
  applyView(state.view);
  applyLang(state.lang);
  bindControls();
  updateClock();
  setInterval(updateClock, 15000);
})();
