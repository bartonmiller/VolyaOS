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
      "meta.title": "VolyaOS 1.3 (GNOME Edition) — Volya Prism",
      "meta.description": "VolyaOS 1.3 (GNOME Edition) — українська вільна операційна система на Fedora Workstation 45 з оптичним склом Volya Prism, Btrfs Snapper + GRUB та нативною екосистемою VolyaSoft.",
      "banner.ua.aria": "Солідарність з Україною",
      "banner.ua.text": "Підтримайте Україну — Росія має зупинити війну",
      "banner.ua.cta": "Допомогти Україні →",
      "brand.alt": "VolyaOS",
      "brand.tag": "1.3 GNOME",
      "nav.aria": "Головна навігація",
      "nav.start": "Стартова",
      "nav.why": "Чому VolyaOS",
      "nav.features": "Екосистема",
      "nav.compare": "Порівняння",
      "nav.download": "Завантаження",
      "ctrl.view.aria": "Режим перегляду",
      "view.start": "Стартова панель",
      "view.showcase": "Огляд системи",
      "ctrl.theme.aria": "Тема Volya Prism",
      "theme.light": "Світла",
      "theme.dark": "Темна",
      "ctrl.lang.aria": "Мова інтерфейсу",
      "lang.uk.title": "Перемкнути на українську (UA)",
      "lang.en.title": "Перемкнути на англійську (EN)",
      "start.aria": "Стартова панель",
      "start.crest_alt": "Емблема VolyaOS",
      "start.greeting": "Вітаємо у VolyaOS 1.3",
      "start.sub": "Швидкий локальний запуск • Оптичне скло Volya Prism • Wayland GNOME 51.1",
      "search.engine_aria": "Пошукова система",
      "search.input_aria": "Пошуковий запит",
      "search.placeholder": "Пошук у мережі або введіть URL… (натисніть /)",
      "search.btn": "Знайти",
      "tile.why.title": "Чому VolyaOS",
      "tile.why.sub": "Філософія, Btrfs і відмінності",
      "tile.features.title": "Можливості 1.3",
      "tile.features.sub": "8 застосунків VolyaSoft + Prism",
      "tile.download.title": "ISO та SHA256",
      "tile.download.sub": "Завантаження та перевірка образу",
      "tile.flathub.href": "https://flathub.org/uk",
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
      "hero.cta.sha": "SHA256 та інструкція",
      "hero.cta.why": "Дізнатися переваги",
      "hero.spec.btrfs": "Btrfs + Snapper + GRUB",
      "hero.spec.selinux": "SELinux Enforcing",
      "hero.spec.zram": "ZRAM zstd 100%",
      "hero.spec.media": "PipeWire + RPM Fusion + Flathub",
      "hero.emblem_alt": "Емблема VolyaOS 1.3",
      "hero.aside.heading": "VolyaOS 1.3 (GNOME Edition)",
      "hero.aside.sub": "100% вільне ПЗ без прихованої телеметрії та хмарних привʼязок.",
      "hero.meta.release": "Реліз",
      "hero.meta.license": "Ліцензія",
      "hero.meta.font": "Типографіка",
      "hero.meta.author": "Автор",
      "preview.title": "Інтерактивний превʼю-стенд Volya Prism",
      "preview.sub": "Перемикайте світлу й темну теми зверху — оцініть тришарове скло (бічна панель 0.50/0.46, робоча область 0.80/0.76, френель 135° та кути 16px).",
      "preview.panel.left": "Огляд · VolyaOS 1.3",
      "preview.panel.center": "14:35 · uk / us",
      "preview.panel.right": "Volya Quick Panel · Wi-Fi · Звук",
      "preview.nav.status": "Панель стану",
      "preview.nav.prism": "Volya Prism",
      "preview.nav.power": "Живлення та ігри",
      "preview.nav.guardian": "Volya Guardian",
      "preview.nav.suite": "VolyaSoft",
      "preview.win.heading": "Volya Control Center · org.volyaos.System1",
      "preview.metric.btrfs_lbl": "Btrfs / Snapper",
      "preview.metric.btrfs_val": "42 знімки · GRUB",
      "preview.metric.selinux_lbl": "SELinux",
      "preview.metric.selinux_val": "Enforcing",
      "preview.metric.zram_lbl": "ZRAM (zstd)",
      "preview.metric.zram_val": "Активний · 100%",
      "preview.win.summary": "Атомарні оновлення через Volya Updater (volya-pre-upgrade), швидкий аналіз диска у Volya Cleaner, нотатник Super+N та бездротова синхронізація Volya Connect.",
      "dock.ff": "Firefox VolyaOS",
      "dock.cc": "Volya Control Center",
      "dock.up": "Volya Updater",
      "dock.cl": "Volya Cleaner",
      "dock.sn": "Volya Snapshots",
      "dock.nt": "Volya Notes",
      "dock.st": "Volya Store",
      "dock.dm": "VDM — Менеджер завантажень",
      "why.title": "Чому VolyaOS 1.3 замість базової Fedora чи Ubuntu?",
      "why.sub": "Готова до щоденної праці система без тижневого доналаштування після встановлення.",
      "why.card1.title": "Тришарове скло Volya Prism",
      "why.card1.desc": "Живе Dual Kawase розмиття (sigma=28, brightness=0.88), розділена прозорість бічної та контентної панелей, діагональний френель 135° та апаратні кути 16px у Wayland.",
      "why.card2.title": "Відкат системи на рівні Btrfs + GRUB",
      "why.card2.desc": "Окремі підтоми @, @home, @snapshots і @var_log із примусовими знімками перед оновленнями (libdnf5 + volya-pre-upgrade) та вибором точки відновлення в меню GRUB.",
      "why.card3.title": "Жива українська мова та шрифти",
      "why.card3.desc": "Природна термінологія (uk_UA.UTF-8), гарнітури Plus Jakarta Sans та JetBrains Mono, 8 мов (uk, en, pl, de, fr, es, it, cs) і нуль навʼязливих пропрієтарних сервісів.",
      "why.card4.title": "Кодеки, ігри та смартфон із коробки",
      "why.card4.desc": "Попередньо увімкнені RPM Fusion Free/Nonfree, Flathub, PipeWire, ZRAM zstd, GameMode/MangoHud і стилізована бездротова синхронізація Volya Connect (GSConnect).",
      "features.title": "Екосистема VolyaSoft (GTK4 / libadwaita + org.volyaos.System1)",
      "features.sub": "Вісім нативних інструментів, обʼєднаних асинхронною службою volyad та Polkit.",
      "app.control.title": "Volya Control Center",
      "app.control.desc": "Панель стану, студія Volya Prism, SMART-діагностика накопичувачів, профілі живлення, геймінг-режим та швидка перевірка оновлень.",
      "app.qpanel.title": "Volya Quick Panel",
      "app.qpanel.desc": "Швидка скляна панель у GNOME 51.1 з плитками утиліт VolyaSoft, перемикачем теми, індикатором Volya Connect та перевіркою оновлень.",
      "app.snapshots.title": "Volya Snapshots + GRUB",
      "app.snapshots.desc": "Миттєві точки відновлення Btrfs Snapper (`Super+Ctrl+S`), аудит змінених файлів і автоматичні пункти завантаження у GRUB.",
      "app.guardian.title": "Volya Guardian",
      "app.guardian.desc": "Контроль зон брандмауера, відкритих портів, автозапуску сесії, SELinux Enforcing та гігієни системи без консольної рутини.",
      "app.updater.title": "Volya Updater",
      "app.updater.desc": "Атомарне оновлення VolyaOS, Fedora DNF5 і Flatpak з обовʼязковим створенням знімка `volya-pre-upgrade` та синхронізацією GRUB.",
      "app.cleaner.title": "Volya Cleaner",
      "app.cleaner.desc": "Асинхронний Btrfs-аналізатор (`@`, `@home`, `@snapshots`) із підрахунком місця до очищення, обрізкою старих знімків і `--batch`.",
      "app.vdm.title": "VDM (Download Manager)",
      "app.vdm.desc": "Багатопотоковий HTTP Range прискорювач завантажень із графіком швидкості та перевіркою контрольних сум SHA256/SHA512.",
      "app.notes.title": "Volya Notes (Super+N)",
      "app.notes.desc": "Швидкий нотатник у Markdown із живим рендерингом, миттєвим пошуком, автозбереженням і копіюванням блоків коду в 1 клік.",
      "compare.title": "Порівняння з базовою Fedora Workstation та Ubuntu LTS",
      "compare.sub": "Ключові інженерні й візуальні можливості прямо з коробки.",
      "cmp.th.feature": "Можливість",
      "cmp.th.volya": "VolyaOS 1.3 (GNOME)",
      "cmp.th.fedora": "Fedora Workstation 45",
      "cmp.th.ubuntu": "Ubuntu LTS",
      "cmp.r1.f": "Оптичне скло (Blur + Fresnel + 16px)",
      "cmp.r1.v": "✓ Volya Prism (Wayland)",
      "cmp.r1.fed": "Стандартна тема Adwaita",
      "cmp.r1.ubu": "Yaru без розмиття вікон",
      "cmp.r2.f": "Атомарні Btrfs pre-upgrade знімки + GRUB",
      "cmp.r2.v": "✓ Snapper + DNF5 + GRUB",
      "cmp.r2.fed": "Потрібне ручне налаштування",
      "cmp.r2.ubu": "Ext4 за замовчуванням",
      "cmp.r3.f": "Централізовані GTK4 утиліти (Updater, Cleaner, Notes, VDM)",
      "cmp.r3.v": "✓ 8 утиліт VolyaSoft",
      "cmp.r3.fed": "Лише базові утиліти GNOME",
      "cmp.r3.ubu": "Без Btrfs/Cleaner/Notes/VDM",
      "cmp.r4.f": "Примусова реклама чи пропрієтарний Snap Store",
      "cmp.r4.v": "✓ Відсутні (DNF5 + Flathub)",
      "cmp.r4.fed": "✓ Відсутні",
      "cmp.r4.ubu": "Snap-екосистема за замовчуванням",
      "cmp.r5.f": "Кодеки, RPM Fusion, Flathub та GSConnect",
      "cmp.r5.v": "✓ Готово одразу",
      "cmp.r5.fed": "Потрібне підключення після встановлення",
      "cmp.r5.ubu": "Потрібен Flathub та GSConnect вручну",
      "cmp.r6.f": "Українська локаль, Plus Jakarta Sans, браузер без заглушок Fedora",
      "cmp.r6.v": "✓ 100% нативна українська",
      "cmp.r6.fed": "Частковий переклад + start.fedoraproject.org",
      "cmp.r6.ubu": "Базова локаль",
      "dl.title": "Завантаження VolyaOS 1.3 та перевірка SHA256",
      "dl.sub": "Відтворюваний гібридний UEFI + BIOS Live ISO, зібраний у чистому mock-середовищі з SELinux Enforcing.",
      "dl.iso.heading": "VolyaOS-1.3-GNOME-x86_64.iso",
      "dl.iso.desc": "Образ для чистого встановлення або Live-запуску (UEFI / Legacy BIOS, Btrfs + LUKS2 в інсталяторі Anaconda WebUI).",
      "dl.iso.size_label": "Розмір:",
      "dl.sha.label": "Контрольна сума SHA256:",
      "dl.direct_btn": "Завантажити ISO (3.00 GiB)",
      "dl.hf_file_btn": "Сторінка файлу (HF)",
      "dl.hf_repo_btn": "Hugging Face Dataset",
      "dl.releases_btn": "GitHub Release v1.3",
      "dl.copy_sha": "Копіювати команду SHA256",
      "dl.copied": "Скопійовано до буфера обміну",
      "dl.sha_file_btn": "Файл .sha256",
      "dl.repo_btn": "RPM-дзеркало",
      "dl.support_btn": "Підтримка: @bartonmiller",
      "dl.guide.heading": "Перевірка цілісності та запис Live USB",
      "dl.step1.pre": "1. Перевірте контрольну суму перед записом флешки (або через",
      "dl.step1.post": "):",
      "dl.step2.pre": "2. Запишіть через Fedora Media Writer, GNOME Disks або",
      "footer.license": "VolyaOS 1.3 • Вільне ПЗ (GPL-3.0) • Автор і розробник: Нанко Тарас (Barton Miller)"
    },
    en: {
      "meta.title": "VolyaOS 1.3 (GNOME Edition) — Volya Prism",
      "meta.description": "VolyaOS 1.3 (GNOME Edition) — free and open-source desktop OS built on Fedora Workstation 45 with Volya Prism optical glass, Btrfs Snapper + GRUB recovery, and the native VolyaSoft suite.",
      "banner.ua.aria": "Stand with Ukraine",
      "banner.ua.text": "Stand with Ukraine — Russia must stop the war",
      "banner.ua.cta": "Support Ukraine →",
      "brand.alt": "VolyaOS",
      "brand.tag": "1.3 GNOME",
      "nav.aria": "Primary navigation",
      "nav.start": "Start Page",
      "nav.why": "Why VolyaOS",
      "nav.features": "Ecosystem",
      "nav.compare": "Comparison",
      "nav.download": "Download",
      "ctrl.view.aria": "View switcher",
      "view.start": "Start Hub",
      "view.showcase": "System Showcase",
      "ctrl.theme.aria": "Volya Prism theme",
      "theme.light": "Light",
      "theme.dark": "Dark",
      "ctrl.lang.aria": "Interface language",
      "lang.uk.title": "Switch to Ukrainian (UA)",
      "lang.en.title": "Switch to English (EN)",
      "start.aria": "Start hub",
      "start.crest_alt": "VolyaOS emblem",
      "start.greeting": "Welcome to VolyaOS 1.3",
      "start.sub": "Instant Offline Launch • Volya Prism Optical Glass • Wayland GNOME 51.1",
      "search.engine_aria": "Search engine",
      "search.input_aria": "Search query or URL",
      "search.placeholder": "Search the web or enter URL… (press /)",
      "search.btn": "Search",
      "tile.why.title": "Why VolyaOS",
      "tile.why.sub": "Architecture, Btrfs & advantages",
      "tile.features.title": "Features 1.3",
      "tile.features.sub": "8 VolyaSoft apps + Volya Prism",
      "tile.download.title": "ISO & SHA256",
      "tile.download.sub": "Download & checksum verification",
      "tile.flathub.href": "https://flathub.org/en",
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
      "hero.cta.sha": "SHA256 & USB Guide",
      "hero.cta.why": "Explore Advantages",
      "hero.spec.btrfs": "Btrfs + Snapper + GRUB",
      "hero.spec.selinux": "SELinux Enforcing",
      "hero.spec.zram": "ZRAM zstd 100%",
      "hero.spec.media": "PipeWire + RPM Fusion + Flathub",
      "hero.emblem_alt": "VolyaOS 1.3 emblem",
      "hero.aside.heading": "VolyaOS 1.3 (GNOME Edition)",
      "hero.aside.sub": "100% Free & Open-Source Software with zero telemetry or vendor lock-in.",
      "hero.meta.release": "Release",
      "hero.meta.license": "License",
      "hero.meta.font": "Typography",
      "hero.meta.author": "Author",
      "preview.title": "Interactive Volya Prism Preview",
      "preview.sub": "Toggle Light and Dark modes above to inspect layered optical glass (sidebar 0.50/0.46, content 0.80/0.76, 135deg Fresnel rims, 16px corners).",
      "preview.panel.left": "Overview · VolyaOS 1.3",
      "preview.panel.center": "14:35 · uk / us",
      "preview.panel.right": "Volya Quick Panel · Wi-Fi · Audio",
      "preview.nav.status": "System Status",
      "preview.nav.prism": "Volya Prism",
      "preview.nav.power": "Power & Gaming",
      "preview.nav.guardian": "Volya Guardian",
      "preview.nav.suite": "VolyaSoft",
      "preview.win.heading": "Volya Control Center · org.volyaos.System1",
      "preview.metric.btrfs_lbl": "Btrfs / Snapper",
      "preview.metric.btrfs_val": "42 snapshots · GRUB",
      "preview.metric.selinux_lbl": "SELinux",
      "preview.metric.selinux_val": "Enforcing",
      "preview.metric.zram_lbl": "ZRAM (zstd)",
      "preview.metric.zram_val": "Active · 100%",
      "preview.win.summary": "Atomic updates via Volya Updater (volya-pre-upgrade), async disk analysis in Volya Cleaner, Super+N quick notes, and wireless sync with Volya Connect.",
      "dock.ff": "Firefox VolyaOS",
      "dock.cc": "Volya Control Center",
      "dock.up": "Volya Updater",
      "dock.cl": "Volya Cleaner",
      "dock.sn": "Volya Snapshots",
      "dock.nt": "Volya Notes",
      "dock.st": "Volya Store",
      "dock.dm": "VDM — Volya Download Manager",
      "why.title": "Why Choose VolyaOS 1.3 Over Stock Fedora or Ubuntu?",
      "why.sub": "Turnkey engineering, atomic safety, and cohesive design out of the box.",
      "why.card1.title": "Three-Layer Volya Prism Optical Glass",
      "why.card1.desc": "Live Dual Kawase blur (sigma=28, brightness=0.88), distinct sidebar vs. content translucency, diagonal 135deg Fresnel specular rims, and hardware 16px Wayland corners.",
      "why.card2.title": "Btrfs + GRUB System Rollback",
      "why.card2.desc": "Dedicated @, @home, @snapshots, and @var_log subvolumes with mandatory pre-upgrade snapshots (libdnf5 + volya-pre-upgrade) and bootable GRUB recovery entries.",
      "why.card3.title": "Natural Ukrainian Localization & Typography",
      "why.card3.desc": "Authentic terminology (uk_UA.UTF-8), Plus Jakarta Sans and JetBrains Mono fonts, 8 system languages (uk, en, pl, de, fr, es, it, cs), and zero intrusive proprietary services.",
      "why.card4.title": "Codecs, Gaming & Phone Sync Ready",
      "why.card4.desc": "Preconfigured RPM Fusion Free/Nonfree, Flathub, PipeWire low-latency audio, ZRAM zstd, GameMode/MangoHud, and styled wireless phone integration via Volya Connect (GSConnect).",
      "features.title": "VolyaSoft Ecosystem (GTK4 / libadwaita + org.volyaos.System1)",
      "features.sub": "Eight first-party native applications powered by the asynchronous volyad D-Bus daemon.",
      "app.control.title": "Volya Control Center",
      "app.control.desc": "Live system overview, Volya Prism appearance studio, drive SMART health checks, power and gaming profiles, and quick update status.",
      "app.qpanel.title": "Volya Quick Panel",
      "app.qpanel.desc": "Glass GNOME 51.1 quick settings panel with VolyaSoft tool tiles, instant theme toggle, Volya Connect status, and live update badge.",
      "app.snapshots.title": "Volya Snapshots + GRUB",
      "app.snapshots.desc": "Instant Btrfs Snapper restore points (Super+Ctrl+S), file diff auditing, and automatic bootable recovery entries in GRUB.",
      "app.guardian.title": "Volya Guardian",
      "app.guardian.desc": "Firewall zone control, open socket monitor, session autostart manager, SELinux Enforcing guard, and system hygiene without terminal boilerplate.",
      "app.updater.title": "Volya Updater",
      "app.updater.desc": "Atomic updates across VolyaOS, Fedora DNF5, and Flatpak with a mandatory `volya-pre-upgrade` snapshot and GRUB sync before changes.",
      "app.cleaner.title": "Volya Cleaner",
      "app.cleaner.desc": "Asynchronous Btrfs storage analyzer (`@`, `@home`, `@snapshots`) with reclaimable size estimates, snapshot pruning, and `--batch` cleanup.",
      "app.vdm.title": "VDM (Download Manager)",
      "app.vdm.desc": "Multi-threaded HTTP Range download accelerator featuring a live speed graph and built-in SHA256/SHA512 checksum verification.",
      "app.notes.title": "Volya Notes (Super+N)",
      "app.notes.desc": "Instant Markdown scratchpad with live preview, full-text search, autosave, and one-click code block copy.",
      "compare.title": "Comparison vs. Stock Fedora Workstation & Ubuntu LTS",
      "compare.sub": "Architectural and visual capabilities available immediately after boot.",
      "cmp.th.feature": "Capability",
      "cmp.th.volya": "VolyaOS 1.3 (GNOME)",
      "cmp.th.fedora": "Fedora Workstation 45",
      "cmp.th.ubuntu": "Ubuntu LTS",
      "cmp.r1.f": "Optical Liquid Glass (Blur + Fresnel + 16px corners)",
      "cmp.r1.v": "✓ Volya Prism (Wayland)",
      "cmp.r1.fed": "Standard Adwaita theme",
      "cmp.r1.ubu": "Yaru without live window blur",
      "cmp.r2.f": "Atomic Btrfs pre-upgrade snapshots + GRUB",
      "cmp.r2.v": "✓ Snapper + DNF5 + GRUB",
      "cmp.r2.fed": "Manual post-install setup required",
      "cmp.r2.ubu": "Ext4 filesystem by default",
      "cmp.r3.f": "Unified GTK4 utilities (Updater, Cleaner, Notes, VDM)",
      "cmp.r3.v": "✓ 8 VolyaSoft native apps",
      "cmp.r3.fed": "Basic GNOME utilities only",
      "cmp.r3.ubu": "No Btrfs/Cleaner/Notes/VDM suite",
      "cmp.r4.f": "Forced telemetry, ads, or proprietary Snap Store",
      "cmp.r4.v": "✓ None (DNF5 + Flathub)",
      "cmp.r4.fed": "✓ None",
      "cmp.r4.ubu": "Snap ecosystem by default",
      "cmp.r5.f": "Multimedia codecs, RPM Fusion, Flathub & GSConnect",
      "cmp.r5.v": "✓ Preconfigured out of the box",
      "cmp.r5.fed": "Manual repo setup needed after install",
      "cmp.r5.ubu": "Manual Flathub & GSConnect setup",
      "cmp.r6.f": "Ukrainian locale, Plus Jakarta Sans & clean browser start page",
      "cmp.r6.v": "✓ 100% native + Volya Prism Start",
      "cmp.r6.fed": "Partial defaults + start.fedoraproject.org",
      "cmp.r6.ubu": "Basic locale defaults",
      "dl.title": "Download VolyaOS 1.3 & Verify SHA256",
      "dl.sub": "Reproducible hybrid UEFI + BIOS Live ISO built in isolated mock with host SELinux Enforcing.",
      "dl.iso.heading": "VolyaOS-1.3-GNOME-x86_64.iso",
      "dl.iso.desc": "Clean install and Live boot image (UEFI / Legacy BIOS, Btrfs + LUKS2 in the Anaconda WebUI installer).",
      "dl.iso.size_label": "Size:",
      "dl.sha.label": "SHA256 Checksum:",
      "dl.direct_btn": "Download ISO (3.00 GiB)",
      "dl.hf_file_btn": "ISO File Page (HF)",
      "dl.hf_repo_btn": "Hugging Face Dataset",
      "dl.releases_btn": "GitHub Release v1.3",
      "dl.copy_sha": "Copy SHA256 Check Command",
      "dl.copied": "Copied to clipboard",
      "dl.sha_file_btn": ".sha256 File",
      "dl.repo_btn": "RPM Mirror",
      "dl.support_btn": "Support: @bartonmiller",
      "dl.guide.heading": "Checksum Verification & Live USB Flash Guide",
      "dl.step1.pre": "1. Verify image integrity before flashing your USB drive (or verify inside",
      "dl.step1.post": "):",
      "dl.step2.pre": "2. Write to USB using Fedora Media Writer, GNOME Disks, or",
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

  function initialLang() {
    try {
      var params = new URLSearchParams(window.location.search || "");
      var qLang = params.get("lang");
      if (qLang === "en" || qLang === "uk") {
        return qLang;
      }
    } catch (_e) {
      /* ignore URLSearchParams errors */
    }
    var stored = safeGet(LANG_KEY, "");
    if (stored === "en" || stored === "uk") {
      return stored;
    }
    var candidates = [];
    if (Array.isArray(navigator.languages) && navigator.languages.length) {
      candidates = navigator.languages;
    } else if (navigator.language) {
      candidates = [navigator.language];
    }
    for (var i = 0; i < candidates.length; i++) {
      var raw = String(candidates[i] || "").trim().toLowerCase();
      if (!raw) continue;
      var base = raw.split(/[-_@.]/)[0];
      if (base === "uk" || base === "ru") return "uk";
      if (base === "en") return "en";
      return "en";
    }
    return "en";
  }

  var state = {
    theme: safeGet(
      THEME_KEY,
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    ),
    lang: initialLang(),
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

  function applyAttrTranslations(dict, attrData, targetAttr) {
    document.querySelectorAll("[" + attrData + "]").forEach(function (el) {
      var key = el.getAttribute(attrData);
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute(targetAttr, dict[key]);
      }
    });
  }

  function applyLang(lang, persist) {
    state.lang = lang === "en" ? "en" : "uk";
    document.documentElement.setAttribute("lang", state.lang);
    if (persist) {
      safeSet(LANG_KEY, state.lang);
    }
    var dict = I18N[state.lang];
    if (dict["meta.title"]) {
      document.title = dict["meta.title"];
    }
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });
    applyAttrTranslations(dict, "data-i18n-placeholder", "placeholder");
    applyAttrTranslations(dict, "data-i18n-title", "title");
    applyAttrTranslations(dict, "data-i18n-aria-label", "aria-label");
    applyAttrTranslations(dict, "data-i18n-alt", "alt");
    applyAttrTranslations(dict, "data-i18n-content", "content");
    applyAttrTranslations(dict, "data-i18n-href", "href");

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
        applyLang(btn.getAttribute("data-lang-btn"), true);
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
  applyLang(state.lang, false);
  bindControls();
  updateClock();
  setInterval(updateClock, 15000);
})();
