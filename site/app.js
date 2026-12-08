/* VolyaOS 1.4 — Volya Prism Multi-Page Controller, Start Hub & Interactive UI Playground */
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

  var POWER_PROFILES = {
    saver: { cpu: "22%", watts: "8 W", meter: "0.24" },
    balanced: { cpu: "44%", watts: "18 W", meter: "0.52" },
    performance: { cpu: "86%", watts: "42 W", meter: "0.88" }
  };

  var I18N = {
    uk: {
      "meta.home.title": "VolyaOS 1.4 (GNOME Edition) — Volya Prism",
      "meta.home.desc": "VolyaOS 1.4 (GNOME Edition) — вільна настільна ОС на Fedora Workstation 45 з оптичним склом Volya Prism, відновленням Btrfs + Snapper + GRUB та нативними GTK4-утилітами VolyaSoft.",
      "meta.features.title": "Основа системи — VolyaOS 1.4 (GNOME Edition)",
      "meta.features.desc": "Архітектура VolyaOS 1.4: Fedora Workstation 45, GNOME Shell 51.1 Wayland, Volya Prism, Btrfs + Snapper + GRUB, ZRAM zstd, SELinux Enforcing та локалізація.",
      "meta.ecosystem.title": "Екосистема VolyaSoft — VolyaOS 1.4 (GNOME Edition)",
      "meta.ecosystem.desc": "Нативні GTK4/libadwaita застосунки та розширення GNOME 51.1: Volya Installer, Control Center, Quick Panel, Updater, Cleaner, Notes, VDM, Guardian та Volya Connect.",
      "meta.download.title": "Завантаження та SHA256 — VolyaOS 1.4 (GNOME Edition)",
      "meta.download.desc": "Завантаження VolyaOS-1.4-GNOME-x86_64.iso з Hugging Face, перевірка SHA256, підписаний RPM-репозиторій та документація проєкту.",

      "banner.ua.aria": "Солідарність з Україною",
      "banner.ua.text": "Підтримайте Україну — Росія має зупинити війну",
      "banner.ua.cta": "Допомогти Україні →",
      "brand.alt": "VolyaOS",
      "brand.tag": "1.4 GNOME",
      "nav.aria": "Головна навігація",
      "nav.home": "Огляд",
      "nav.features": "Система",
      "nav.ecosystem": "Екосистема",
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
      "start.greeting": "Вітаємо у VolyaOS 1.4",
      "start.sub": "Швидкий локальний запуск • Оптичне скло Volya Prism • Wayland GNOME 51.1",
      "search.engine_aria": "Пошукова система",
      "search.input_aria": "Пошуковий запит",
      "search.placeholder": "Пошук у мережі або введіть URL… (натисніть /)",
      "search.btn": "Знайти",
      "tile.why.title": "Основа системи",
      "tile.why.sub": "Fedora 45, Btrfs + GRUB, безпека",
      "tile.features.title": "Екосистема VolyaSoft",
      "tile.features.sub": "9 утиліт GTK4 та Quick Panel",
      "tile.download.title": "ISO та SHA256",
      "tile.download.sub": "Завантаження й підписаний RPM-репозиторій",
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
      "hero.title": "Настільна ОС на базі Fedora 45 з інтерфейсом Volya Prism і відкатом Btrfs",
      "hero.lead": "VolyaOS 1.4 (GNOME Edition) поєднує Fedora Workstation 45, тришарове оформлення Volya Prism на Wayland, атомарне відновлення Btrfs + Snapper + GRUB та нативні GTK4-утиліти VolyaSoft під ліцензією GNU GPL-3.0.",
      "hero.cta.download": "Завантажити VolyaOS 1.4",
      "hero.cta.playground": "Інтерактивний стенд",
      "hero.cta.features": "Архітектура системи",
      "hero.spec.btrfs": "Btrfs + Snapper + GRUB",
      "hero.spec.selinux": "SELinux Enforcing",
      "hero.spec.zram": "ZRAM zstd 100%",
      "hero.spec.media": "PipeWire + RPM Fusion + Flathub",
      "hero.emblem_alt": "Емблема VolyaOS 1.4",
      "hero.aside.heading": "VolyaOS 1.4 (GNOME Edition)",
      "hero.aside.sub": "100% відкритий код, без прихованої телеметрії та примусових хмарних сервісів.",
      "hero.meta.release": "Реліз",
      "hero.meta.license": "Ліцензія",
      "hero.meta.font": "Типографіка",
      "hero.meta.author": "Автор",

      "preview.title": "Інтерактивний стенд Volya Prism",
      "preview.sub": "Перемикайте категорії зліва, щоб побачити окремі інтерактивні екрани: швидкі перемикачі, знімки Btrfs і обслуговування системи.",
      "preview.panel.left": "Огляд · VolyaOS 1.4",
      "pg.tabs.aria": "Розділи системи",
      "pg.nav.overview": "Головне меню",
      "pg.nav.snapshots": "Знімки системи",
      "pg.nav.maintenance": "Оновлення та очищення",
      "pg.head.overview": "Головне меню · Volya Quick Panel",
      "pg.head.snapshots": "Знімки системи · ua.volyaos.Snapshots",
      "pg.head.maintenance": "Оновлення та очищення · org.volyaos.System1",
      "pg.badge.overview": "Wayland · GNOME 51.1",
      "pg.badge.snapshots": "Btrfs · GRUB",
      "pg.badge.maintenance": "DNF5 · Polkit",
      "pg.power.label": "Профіль живлення",
      "pg.power.saver": "Економія",
      "pg.power.balanced": "Збалансований",
      "pg.power.performance": "Продуктивний",
      "pg.power.gov.saver": "powersave",
      "pg.power.gov.balanced": "schedutil",
      "pg.power.gov.performance": "performance",
      "pg.snap.summary": "@ · @home · @snapshots — {snap} у меню GRUB",
      "pg.snap.kind.manual": "Знімок #{id} · Ручна точка відновлення",
      "pg.snap.kind.pre": "Знімок #{id} · Перед оновленням (volya-pre-upgrade)",
      "pg.snap.kind.timeline": "Знімок #{id} · Погодинний таймер Snapper",
      "pg.snap.kind.base": "Знімок #{id} · Базовий стан VolyaOS 1.4",
      "pg.snap.meta": "Створено {time} · Підтоми @, @home · GRUB2",
      "pg.snap.badge.new": "Щойно",
      "pg.snap.badge.active": "Активний",
      "pg.snap.badge.grub": "GRUB",
      "pg.maint.upd.title": "Volya Updater · DNF5 + Flatpak",
      "pg.maint.upd.sub_pending": "Доступно 4 оновлення (знімок volya-pre-upgrade перед записом)",
      "pg.maint.upd.sub_done": "Усі пакети актуальні · знімок перед оновленням #{snap} записано",
      "pg.maint.upd.badge_pending": "4 пакунки",
      "pg.maint.upd.badge_done": "Актуально",
      "pg.maint.cln.title": "Volya Cleaner · @, @home, @snapshots",
      "pg.maint.cln.sub_dirty": "58% зайнято · 1.8 GiB кешу DNF5 та журналів до очищення",
      "pg.maint.cln.sub_clean": "48% зайнято · 1.8 GiB звільнено, старі журнали обрізано",
      "pg.maint.cln.badge_dirty": "1.8 GiB",
      "pg.maint.cln.badge_clean": "0 B",
      "pg.maint.grd.title": "Volya Guardian · SELinux & Firewalld",
      "pg.maint.grd.sub_on": "SELinux Enforcing активний · відкриті порти перевірено",
      "pg.maint.grd.sub_off": "Режим пасивного аудиту · блокування портів призупинено",
      "pg.maint.grd.badge_on": "Захист ON",
      "pg.maint.grd.badge_off": "Аудит",
      "pg.btn.snapshot": "+ Створити знімок",
      "pg.btn.updater": "Перевірити та оновити",
      "pg.btn.updater_done": "Оновлення встановлено",
      "pg.btn.cleaner": "Очистити кеш (1.8 GiB)",
      "pg.btn.cleaner_done": "Кеш очищено (0 B)",
      "pg.toggle.wifi": "Wi-Fi",
      "pg.toggle.wifi_on": "5 ГГц · 866 Мбіт/с",
      "pg.toggle.wifi_off": "Вимкнено",
      "pg.toggle.night": "Нічне світло",
      "pg.toggle.night_on": "4200K · Теплий фільтр",
      "pg.toggle.night_off": "6500K · Денний",
      "pg.toggle.dnd": "Не турбувати",
      "pg.toggle.dnd_on": "Сповіщення приглушено",
      "pg.toggle.dnd_off": "Сповіщення активні",
      "pg.toggle.guardian": "Volya Guardian",
      "pg.toggle.guardian_on": "SELinux + Firewall",
      "pg.toggle.guardian_off": "Спостереження",
      "pg.state.on": "УВІМК",
      "pg.state.off": "ВИМК",
      "pg.top.wifi_on": "Wi-Fi",
      "pg.top.wifi_off": "Офлайн",
      "pg.top.dnd_on": "Тиша",
      "pg.top.dnd_off": "Сповіщення",
      "pg.top.guard_on": "Захист ON",
      "pg.top.guard_off": "Захист OFF",
      "pg.log.ready": "volyad готовий · Знімків Btrfs: {snap} · Перевірено org.volyaos.System1",
      "pg.log.wifi_on": "Мережа: Wi-Fi підʼєднано (5 ГГц, NetworkManager)",
      "pg.log.wifi_off": "Мережа: інтерфейс Wi-Fi вимкнено",
      "pg.log.night_on": "Mutter: увімкнено Нічне світло (4200K фільтр поверх стільниці)",
      "pg.log.night_off": "Mutter: відновлено денну колірну температуру (6500K)",
      "pg.log.dnd_on": "Оболонка GNOME: режим «Не турбувати» активний",
      "pg.log.dnd_off": "Оболонка GNOME: сповіщення знову відображаються",
      "pg.log.guardian_on": "Volya Guardian: SELinux Enforcing та firewalld-зони активні",
      "pg.log.guardian_off": "Volya Guardian: увімкнено аудит без блокування",
      "pg.log.power_saver": "power-profiles-daemon: режим Економія (ЦП 22% · 8 W · powersave)",
      "pg.log.power_balanced": "power-profiles-daemon: режим Збалансований (ЦП 44% · 18 W · schedutil)",
      "pg.log.power_performance": "power-profiles-daemon: режим Продуктивний (ЦП 86% · 42 W · performance)",
      "pg.log.snapshot_created": "snapper create: створено точку відновлення #{snap} і оновлено GRUB",
      "pg.log.updater_done": "volya-pre-upgrade #{snap} + dnf5 upgrade: 4 пакети оновлено",
      "pg.log.updater_clean": "Перевірка завершена: нових оновлень немає",
      "pg.log.cleaner_done": "volya-cleaner --batch: очищено 1.8 GiB (кеш DNF5, журнали, мініатюри)",
      "pg.log.cleaner_already_clean": "volya-cleaner: дисковий кеш уже чистий, дія не потрібна",
      "pg.log.nav_overview": "Розділ «Головне меню»: перемикачі Quick Panel та профілі живлення",
      "pg.log.nav_snapshots": "Розділ «Знімки системи»: журнал Btrfs Snapper та пункти GRUB",
      "pg.log.nav_maintenance": "Розділ «Оновлення та очищення»: Volya Updater, Cleaner і Guardian",
      "dock.ff": "Firefox VolyaOS",
      "dock.cc": "Volya Control Center",
      "dock.up": "Volya Updater",
      "dock.cl": "Volya Cleaner",
      "dock.sn": "Volya Snapshots",
      "dock.nt": "Volya Notes",
      "dock.st": "Volya Store",
      "dock.dm": "VDM — Менеджер завантажень",

      "home.sections.title": "Ключові розділи документації та релізу",
      "home.sections.sub": "Кожна сторінка завантажує лише потрібний контент для мінімального навантаження на мобільні й енергоощадні пристрої.",
      "home.card1.title": "Основа системи та Btrfs",
      "home.card1.desc": "Детальний розбір Fedora Workstation 45, оптичних шарів Volya Prism у Wayland, розмітки Btrfs + GRUB, безпеки SELinux Enforcing та локалізації.",
      "home.card1.cta": "Перейти до архітектури →",
      "home.card2.title": "9 застосунків VolyaSoft",
      "home.card2.desc": "Огляд Volya Installer, Control Center, Quick Panel, Updater, Cleaner, Notes, VDM, Guardian і Volya Connect над системною шиною volyad.",
      "home.card2.cta": "Відкрити екосистему →",
      "home.card3.title": "ISO, SHA256 та RPM-репозиторій",
      "home.card3.desc": "Пряме завантаження образу 2.98 GiB (1.4-6) з Hugging Face, перевірка SHA256, підписаний RPM-репозиторій і інструкція запису USB.",
      "home.card3.cta": "Перейти до завантаження →",

      "feat.hero.kicker": "Системна архітектура VolyaOS 1.4",
      "feat.hero.title": "Fedora Workstation 45, GNOME 51.1 Wayland, Btrfs та безпека",
      "feat.hero.lead": "Кожен системний рівень налаштовано на рівні RPM-пакетів, Kickstart і systemd-сервісів без ручних скриптів після встановлення.",
      "feat.hero.cta": "Переглянути VolyaSoft →",
      "feat.grid.title": "Інженерні підсистеми",
      "feat.grid.sub": "Графіка, файлова система, безпека, швидкодія та локалізація.",
      "feat.c1.title": "Тришарове скло Volya Prism у Wayland",
      "feat.c1.desc": "Dual Kawase розмиття в Blur my Shell (sigma=28, brightness=0.88), окремі альфа-шари бічної (0.46/0.50) і контентної панелей (0.76/0.80), френель 135° та апаратні кути 16px у Rounded Window Corners Reborn.",
      "feat.c2.title": "Файлова система Btrfs + Snapper + GRUB",
      "feat.c2.desc": "Розділені підтоми @, @home, @snapshots і @var_log. Хуки libdnf5 і помічник volya-pre-upgrade автоматично фіксують знімок до змін і додають завантажувальний запис у GRUB.",
      "feat.c3.title": "Модель безпеки SELinux та Polkit",
      "feat.c3.desc": "Профіль SELinux Enforcing без вимкнень, firewalld з виділеним профілем для Volya Connect (GSConnect) і розмежування привілеїв між GTK4-клієнтами та volyad через Polkit.",
      "feat.c4.title": "ZRAM, аудіо PipeWire та мультимедіа",
      "feat.c4.desc": "Стиснутий swap у памʼяті ZRAM (zstd, 100% RAM, vm.swappiness=180), стек PipeWire + WirePlumber, ігрові профілі GameMode/MangoHud, підключені RPM Fusion Free/Nonfree та Flathub.",
      "feat.c5.title": "Чесна локалізація та langtable",
      "feat.c5.desc": "Українська мова (uk_UA.UTF-8) і шрифти Plus Jakarta Sans + JetBrains Mono стоять першими у виборі; під час вибору іншої мови у Volya Installer система не залишає змішаних локалей. Live ISO підбирає мову через volya-live-geolocale.",
      "feat.c6.title": "Політики Firefox без телеметрії та заглушок",
      "feat.c6.desc": "Замість start.fedoraproject.org і fedora-bookmarks використовується локальна сторінка старту з автовизначенням мови ОС, керовані закладки та відсутність примусового Snap Store.",
      "compare.title": "Порівняння з базовою Fedora Workstation та Ubuntu LTS",
      "compare.sub": "Ключові інженерні й візуальні можливості прямо з коробки.",
      "cmp.th.feature": "Можливість",
      "cmp.th.volya": "VolyaOS 1.4 (GNOME)",
      "cmp.th.fedora": "Fedora Workstation 45",
      "cmp.th.ubuntu": "Ubuntu LTS",
      "cmp.r1.f": "Оптичне скло (Blur + Fresnel + 16px)",
      "cmp.r1.v": "Volya Prism (Wayland)",
      "cmp.r1.fed": "Стандартна тема Adwaita",
      "cmp.r1.ubu": "Yaru без розмиття вікон",
      "cmp.r2.f": "Атомарні Btrfs pre-upgrade знімки + GRUB",
      "cmp.r2.v": "Snapper + DNF5 + GRUB",
      "cmp.r2.fed": "Потрібне ручне налаштування",
      "cmp.r2.ubu": "Ext4 за замовчуванням",
      "cmp.r3.f": "Централізовані GTK4 утиліти (Installer, Guardian, Updater, Cleaner, Notes, VDM)",
      "cmp.r3.v": "9 утиліт VolyaSoft",
      "cmp.r3.fed": "Лише базові утиліти GNOME",
      "cmp.r3.ubu": "Без Btrfs/Cleaner/Notes/VDM",
      "cmp.r4.f": "Примусова реклама чи пропрієтарний Snap Store",
      "cmp.r4.v": "Відсутні (DNF5 + Flathub)",
      "cmp.r4.fed": "Відсутні",
      "cmp.r4.ubu": "Snap-екосистема за замовчуванням",
      "cmp.r5.f": "Кодеки, RPM Fusion, Flathub та GSConnect",
      "cmp.r5.v": "Готово одразу",
      "cmp.r5.fed": "Потрібне підключення після встановлення",
      "cmp.r5.ubu": "Потрібен Flathub та GSConnect вручну",
      "cmp.r6.f": "Українська локаль, Plus Jakarta Sans, чистий старт браузера",
      "cmp.r6.v": "Нативна + локальний старт VolyaOS",
      "cmp.r6.fed": "Частковий переклад + start.fedoraproject.org",
      "cmp.r6.ubu": "Базова локаль",
      "feat.next.title": "Далі: застосунки та розширення VolyaSoft",
      "feat.next.sub": "Усі власні утиліти побудовано на Python 3, PyGObject (GTK4 / libadwaita) і спільній системній шині D-Bus.",
      "feat.next.btn": "Відкрити екосистему →",

      "eco.hero.kicker": "VolyaSoft · GTK4 / libadwaita · GNOME Shell 51.1",
      "eco.hero.title": "Нативна екосистема утиліт і розширень VolyaSoft",
      "eco.hero.lead": "Девʼять спеціалізованих інструментів без Electron та дублювання функцій, обʼєднаних системною службою volyad (org.volyaos.System1) і захистом Polkit.",
      "eco.hero.cta": "Завантажити ISO →",
      "eco.grid.title": "Застосунки та розширення робочого простору",
      "eco.grid.sub": "Кожен інструмент відповідає за чітко окреслену підсистему.",
      "app.control.title": "Volya Control Center",
      "app.control.desc": "Панель стану системи, налаштування Volya Prism, SMART-діагностика дисків, профілі живлення, геймінг-режим та швидкий статус оновлень.",
      "app.qpanel.title": "Volya Quick Panel",
      "app.qpanel.desc": "Скляна панель швидких дій у верхній стрічці GNOME 51.1: перемикач світлої/темної теми, швидкий запуск утиліт VolyaSoft, стан Volya Connect і оновлень.",
      "app.updater.title": "Volya Updater",
      "app.updater.desc": "Атомарне оновлення пакетів VolyaOS, DNF5 і Flatpak через volyad із примусовим створенням знімка volya-pre-upgrade та оновленням GRUB перед записом змін.",
      "app.cleaner.title": "Volya Cleaner",
      "app.cleaner.desc": "Асинхронний аналізатор підтомів Btrfs (@, @home, @snapshots) із підрахунком звільнюваного місця, обрізкою старих знімків і автоматичним режимом --batch.",
      "app.notes.title": "Volya Notes (Super+N)",
      "app.notes.desc": "Швидкий нотатник у Markdown з асоціацією файлів .md (text/markdown) за замовчуванням, пошуком, автозбереженням та копіюванням блоків коду в 1 клік.",
      "app.vdm.title": "VDM (Download Manager)",
      "app.vdm.desc": "Багатопотоковий HTTP Range менеджер завантажень із графіком швидкості та вбудованою перевіркою контрольних сум SHA256 і SHA512.",
      "app.guardian.title": "Volya Guardian",
      "app.guardian.desc": "Окремий центр безпеки на GTK4: контроль SELinux Enforcing, зон firewalld, відкритих сокетів, автозапуску сесії, перевірки цілісності RPM (rpm -Va) і захисних знімків Btrfs.",
      "app.installer.title": "Volya Installer",
      "app.installer.desc": "Покроковий встановлювач GPT + EFI + Btrfs (@, @home, @snapshots) із миттєвою зміною 8 мов на льоту, менеджером розкладок XKB (evdev.xml), захистом активних дисків та підтвердженням PIN.",
      "app.connect.title": "Volya Connect",
      "app.connect.desc": "Бездротова інтеграція смартфонів Android і ноутбука на базі GSConnect у стилі Volya Prism із попередньо налаштованими правилами firewalld.",
      "eco.bus.title": "Архітектура міжпроцесної взаємодії та відновлення",
      "eco.bus.sub": "Додаткові утиліти та системна інтеграція поверх єдиного бекенду.",
      "eco.bus.c1.title": "Служба volyad (org.volyaos.System1)",
      "eco.bus.c1.desc": "Єдиний привілейований D-Bus демон для методів CheckSystemUpdates, RunSystemUpgrade, AnalyzeStorage, RunCleanup і керування профілями системи без блокування GTK4 UI.",
      "eco.bus.c2.title": "Volya Snapshots (Super+Ctrl+S)",
      "eco.bus.c2.desc": "Окремий графічний інтерфейс (ua.volyaos.Snapshots) для створення ручних точок відновлення Snapper, порівняння змінених файлів і синхронізації записів GRUB.",
      "eco.bus.c3.title": "Volya Store та Volya Welcome",
      "eco.bus.c3.desc": "Майстер першого запуску (ua.volyaos.Welcome) та кураторський каталог нативного ПЗ і Flatpak-застосунків (ua.volyaos.Store) з природною двомовною локалізацією.",
      "eco.next.title": "Готові встановити або протестувати у Live-режимі?",
      "eco.next.sub": "Перейдіть на сторінку завантаження, щоб отримати ISO-образ, SHA256 та конфігурацію RPM-репозиторію.",
      "eco.next.btn": "До завантаження →",

      "dl.hero.kicker": "Випуск VolyaOS 1.4 · x86_64 · UEFI + Legacy BIOS",
      "dl.hero.title": "Завантаження образу, перевірка SHA256 і RPM-репозиторій",
      "dl.hero.lead": "Гібридний Live ISO зібраний у чистому mock-середовищі зі збереженням host SELinux Enforcing. Підтримує Live-запуск і чисте встановлення на Btrfs (@, @home, @snapshots) через Volya Installer.",
      "dl.iso.heading": "VolyaOS-1.4-GNOME-x86_64.iso",
      "dl.iso.desc": "Образ для чистого встановлення або Live-запуску (UEFI / Legacy BIOS, GPT + EFI + Btrfs @, @home, @snapshots у Volya Installer).",
      "dl.iso.size_label": "Розмір:",
      "dl.sha.label": "Контрольна сума SHA256:",
      "dl.direct_btn": "Завантажити ISO (2.98 GiB)",
      "dl.hf_file_btn": "Сторінка файлу (HF)",
      "dl.hf_repo_btn": "Hugging Face Dataset",
      "dl.releases_btn": "GitHub Release v1.4",
      "dl.copy_sha": "Копіювати команду SHA256",
      "dl.copied": "Скопійовано до буфера обміну",
      "dl.sha_file_btn": "Файл .sha256",
      "dl.repo_btn": "RPM-дзеркало",
      "dl.support_btn": "Підтримка: @bartonmiller",
      "dl.guide.heading": "Перевірка цілісності та запис Live USB",
      "dl.step1.pre": "1. Перевірте контрольну суму перед записом флешки (або через",
      "dl.step1.post": "):",
      "dl.step2.pre": "2. Запишіть через Fedora Media Writer, GNOME Disks або",
      "dl.reqs.note": "Мінімальні вимоги: x86_64 CPU, 4 ГБ ОЗП (рекомендовано 8 ГБ+), 25 ГБ на диску або Btrfs-розділ, UEFI чи Legacy BIOS.",
      "dl.repo.heading": "Підписаний RPM-репозиторій VolyaOS (repo/)",
      "dl.repo.desc": "Усі пакунки volyaos-release, volyaos-apps, volyaos-theme-prism та volyaos-gnome-extensions підписані ключем GPG проєкту.",
      "dl.repo.key_btn": "Завантажити RPM-GPG-KEY-VolyaOS",
      "dl.repo.browse_btn": "Відкрити індекс repo/",
      "dl.repo.copy_btn": "Копіювати конфіг .repo",
      "dl.docs.heading": "Документація та примітки до релізу",
      "dl.docs.desc": "Технічні матеріали у репозиторії GitHub та статичному дзеркалі docs/.",
      "dl.docs.readme": "Огляд репозиторію, архітектура та інструкція встановлення",
      "dl.docs.why": "Порівняння рішень та інженерні компроміси платформи",
      "dl.docs.features": "Повний технічний опис стеків і утиліт VolyaSoft",
      "dl.docs.relnotes": "Детальний журнал змін між версіями 1.0 та 1.4",
      "dl.docs.announce": "Технічне зведення публічного випуску 1.4",

      "footer.license": "VolyaOS 1.4 • Вільне ПЗ (GPL-3.0) • Автор і розробник: Нанко Тарас (Barton Miller)"
    },
    en: {
      "meta.home.title": "VolyaOS 1.4 (GNOME Edition) — Volya Prism",
      "meta.home.desc": "VolyaOS 1.4 (GNOME Edition) — free and open-source desktop OS built on Fedora Workstation 45 with Volya Prism optical glass, Btrfs + Snapper + GRUB recovery, and the native GTK4 VolyaSoft suite.",
      "meta.features.title": "System Foundation — VolyaOS 1.4 (GNOME Edition)",
      "meta.features.desc": "VolyaOS 1.4 architecture: Fedora Workstation 45, GNOME Shell 51.1 Wayland, Volya Prism glass, Btrfs + Snapper + GRUB, ZRAM zstd, SELinux Enforcing, and clean localization.",
      "meta.ecosystem.title": "VolyaSoft Ecosystem — VolyaOS 1.4 (GNOME Edition)",
      "meta.ecosystem.desc": "Native GTK4/libadwaita utilities and GNOME 51.1 extensions: Volya Installer, Control Center, Quick Panel, Updater, Cleaner, Notes, VDM, Guardian, and Volya Connect.",
      "meta.download.title": "Download & SHA256 — VolyaOS 1.4 (GNOME Edition)",
      "meta.download.desc": "Download VolyaOS-1.4-GNOME-x86_64.iso from Hugging Face, verify SHA256 checksums, inspect the signed RPM repository, and read technical docs.",

      "banner.ua.aria": "Stand with Ukraine",
      "banner.ua.text": "Stand with Ukraine — Russia must stop the war",
      "banner.ua.cta": "Support Ukraine →",
      "brand.alt": "VolyaOS",
      "brand.tag": "1.4 GNOME",
      "nav.aria": "Primary navigation",
      "nav.home": "Overview",
      "nav.features": "Foundation",
      "nav.ecosystem": "Ecosystem",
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
      "start.greeting": "Welcome to VolyaOS 1.4",
      "start.sub": "Instant Offline Launch • Volya Prism Optical Glass • Wayland GNOME 51.1",
      "search.engine_aria": "Search engine",
      "search.input_aria": "Search query or URL",
      "search.placeholder": "Search the web or enter URL… (press /)",
      "search.btn": "Search",
      "tile.why.title": "System Foundation",
      "tile.why.sub": "Fedora 45, Btrfs + GRUB, security",
      "tile.features.title": "VolyaSoft Suite",
      "tile.features.sub": "9 native GTK4 tools + Quick Panel",
      "tile.download.title": "ISO & SHA256",
      "tile.download.sub": "Download & signed RPM repository",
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
      "hero.title": "Fedora 45 Desktop OS with Volya Prism Glass & Btrfs Rollback",
      "hero.lead": "VolyaOS 1.4 (GNOME Edition) integrates Fedora Workstation 45, three-layer Volya Prism Wayland styling, atomic Btrfs + Snapper + GRUB recovery, and the native GTK4 VolyaSoft suite under GNU GPL-3.0.",
      "hero.cta.download": "Get VolyaOS 1.4 ISO",
      "hero.cta.playground": "Interactive UI Playground",
      "hero.cta.features": "System Foundation",
      "hero.spec.btrfs": "Btrfs + Snapper + GRUB",
      "hero.spec.selinux": "SELinux Enforcing",
      "hero.spec.zram": "ZRAM zstd 100%",
      "hero.spec.media": "PipeWire + RPM Fusion + Flathub",
      "hero.emblem_alt": "VolyaOS 1.4 emblem",
      "hero.aside.heading": "VolyaOS 1.4 (GNOME Edition)",
      "hero.aside.sub": "100% Free & Open-Source Software with zero telemetry or cloud lock-in.",
      "hero.meta.release": "Release",
      "hero.meta.license": "License",
      "hero.meta.font": "Typography",
      "hero.meta.author": "Author",

      "preview.title": "Interactive Volya Prism UI Playground",
      "preview.sub": "Switch sidebar categories to explore dedicated interactive panels: Quick Panel toggles, Btrfs snapshots, and system maintenance.",
      "preview.panel.left": "Overview · VolyaOS 1.4",
      "pg.tabs.aria": "System categories",
      "pg.nav.overview": "Overview",
      "pg.nav.snapshots": "Btrfs & Snapper",
      "pg.nav.maintenance": "Updater & Cleaner",
      "pg.head.overview": "Overview · Volya Quick Panel",
      "pg.head.snapshots": "System Snapshots · ua.volyaos.Snapshots",
      "pg.head.maintenance": "Updater & Cleaner · org.volyaos.System1",
      "pg.badge.overview": "Wayland · GNOME 51.1",
      "pg.badge.snapshots": "Btrfs · GRUB",
      "pg.badge.maintenance": "DNF5 · Polkit",
      "pg.power.label": "Power Profile",
      "pg.power.saver": "Battery Saver",
      "pg.power.balanced": "Balanced",
      "pg.power.performance": "Performance",
      "pg.power.gov.saver": "powersave",
      "pg.power.gov.balanced": "schedutil",
      "pg.power.gov.performance": "performance",
      "pg.snap.summary": "@ · @home · @snapshots — {snap} in GRUB menu",
      "pg.snap.kind.manual": "Snapshot #{id} · Manual restore point",
      "pg.snap.kind.pre": "Snapshot #{id} · Pre-upgrade (volya-pre-upgrade)",
      "pg.snap.kind.timeline": "Snapshot #{id} · Hourly Snapper timeline",
      "pg.snap.kind.base": "Snapshot #{id} · VolyaOS 1.4 baseline",
      "pg.snap.meta": "Created {time} · Subvolumes @, @home · GRUB2",
      "pg.snap.badge.new": "New",
      "pg.snap.badge.active": "Active",
      "pg.snap.badge.grub": "GRUB",
      "pg.maint.upd.title": "Volya Updater · DNF5 + Flatpak",
      "pg.maint.upd.sub_pending": "4 updates available (volya-pre-upgrade snapshot created automatically)",
      "pg.maint.upd.sub_done": "All packages up to date · pre-upgrade snapshot #{snap} recorded",
      "pg.maint.upd.badge_pending": "4 packages",
      "pg.maint.upd.badge_done": "Up to date",
      "pg.maint.cln.title": "Volya Cleaner · @, @home, @snapshots",
      "pg.maint.cln.sub_dirty": "58% used · 1.8 GiB DNF5 cache & journals reclaimable",
      "pg.maint.cln.sub_clean": "48% used · 1.8 GiB reclaimed, old journals pruned",
      "pg.maint.cln.badge_dirty": "1.8 GiB",
      "pg.maint.cln.badge_clean": "0 B",
      "pg.maint.grd.title": "Volya Guardian · SELinux & Firewalld",
      "pg.maint.grd.sub_on": "SELinux Enforcing active · open sockets audited",
      "pg.maint.grd.sub_off": "Passive audit mode · active blocking paused",
      "pg.maint.grd.badge_on": "Enforcing",
      "pg.maint.grd.badge_off": "Audit",
      "pg.btn.snapshot": "+ Create Snapshot",
      "pg.btn.updater": "Check & Apply Updates",
      "pg.btn.updater_done": "System Up to Date",
      "pg.btn.cleaner": "Clean Cache (1.8 GiB)",
      "pg.btn.cleaner_done": "Cache Clean (0 B)",
      "pg.toggle.wifi": "Wi-Fi",
      "pg.toggle.wifi_on": "5 GHz · 866 Mbps",
      "pg.toggle.wifi_off": "Disconnected",
      "pg.toggle.night": "Night Light",
      "pg.toggle.night_on": "4200K · Warm filter",
      "pg.toggle.night_off": "6500K · Daylight",
      "pg.toggle.dnd": "Do Not Disturb",
      "pg.toggle.dnd_on": "Alerts muted",
      "pg.toggle.dnd_off": "Alerts active",
      "pg.toggle.guardian": "Volya Guardian",
      "pg.toggle.guardian_on": "SELinux + Firewall",
      "pg.toggle.guardian_off": "Audit mode",
      "pg.state.on": "ON",
      "pg.state.off": "OFF",
      "pg.top.wifi_on": "Wi-Fi",
      "pg.top.wifi_off": "Offline",
      "pg.top.dnd_on": "Muted",
      "pg.top.dnd_off": "Alerts",
      "pg.top.guard_on": "Guardian ON",
      "pg.top.guard_off": "Guardian OFF",
      "pg.log.ready": "volyad ready · Btrfs snapshots: {snap} · Verified org.volyaos.System1",
      "pg.log.wifi_on": "Network: Wi-Fi connected (5 GHz via NetworkManager)",
      "pg.log.wifi_off": "Network: Wi-Fi radio disabled",
      "pg.log.night_on": "Mutter: Night Light enabled (4200K warm overlay active)",
      "pg.log.night_off": "Mutter: restored neutral daylight temperature (6500K)",
      "pg.log.dnd_on": "GNOME Shell: Do Not Disturb enabled",
      "pg.log.dnd_off": "GNOME Shell: notifications resumed",
      "pg.log.guardian_on": "Volya Guardian: SELinux Enforcing and firewalld zones active",
      "pg.log.guardian_off": "Volya Guardian: passive audit mode active",
      "pg.log.power_saver": "power-profiles-daemon: Battery Saver (CPU 22% · 8 W · powersave)",
      "pg.log.power_balanced": "power-profiles-daemon: Balanced (CPU 44% · 18 W · schedutil)",
      "pg.log.power_performance": "power-profiles-daemon: Performance (CPU 86% · 42 W · performance)",
      "pg.log.snapshot_created": "snapper create: snapshot #{snap} recorded and GRUB menu updated",
      "pg.log.updater_done": "volya-pre-upgrade #{snap} + dnf5 upgrade: 4 packages updated",
      "pg.log.updater_clean": "Check complete: system is already up to date",
      "pg.log.cleaner_done": "volya-cleaner --batch: reclaimed 1.8 GiB (DNF5 cache, journals, thumbnails)",
      "pg.log.cleaner_already_clean": "volya-cleaner: disk caches already clean, nothing to prune",
      "pg.log.nav_overview": "Overview: Quick Panel toggles and active power profile",
      "pg.log.nav_snapshots": "Btrfs & Snapper: restore points timeline and GRUB entries",
      "pg.log.nav_maintenance": "Updater & Cleaner: DNF5 upgrades, Btrfs cleanup, and Guardian posture",
      "dock.ff": "Firefox VolyaOS",
      "dock.cc": "Volya Control Center",
      "dock.up": "Volya Updater",
      "dock.cl": "Volya Cleaner",
      "dock.sn": "Volya Snapshots",
      "dock.nt": "Volya Notes",
      "dock.st": "Volya Store",
      "dock.dm": "VDM — Volya Download Manager",

      "home.sections.title": "Focused Technical Pages",
      "home.sections.sub": "Each route serves only its own static HTML document to keep memory usage and paint times minimal on low-power and mobile devices.",
      "home.card1.title": "System Foundation & Btrfs",
      "home.card1.desc": "Deep dive into Fedora Workstation 45, Volya Prism Wayland glass layers, Btrfs + GRUB subvolumes, SELinux Enforcing, and clean locale setup.",
      "home.card1.cta": "Explore foundation →",
      "home.card2.title": "9 VolyaSoft Applications",
      "home.card2.desc": "Architecture of Volya Installer, Control Center, Quick Panel, Updater, Cleaner, Notes, VDM, Guardian, and Volya Connect backed by volyad.",
      "home.card2.cta": "Open ecosystem →",
      "home.card3.title": "ISO, SHA256 & RPM Repository",
      "home.card3.desc": "Direct 2.98 GiB (1.4-6) ISO download on Hugging Face, SHA256 verification commands, GPG-signed RPM repository config, and USB flashing steps.",
      "home.card3.cta": "Go to downloads →",

      "feat.hero.kicker": "VolyaOS 1.4 System Architecture",
      "feat.hero.title": "Fedora Workstation 45, GNOME 51.1 Wayland, Btrfs & Security",
      "feat.hero.lead": "Every subsystem is configured cleanly via RPM packaging, Kickstart, and systemd units without fragile post-install scripts.",
      "feat.hero.cta": "Browse VolyaSoft →",
      "feat.grid.title": "Core Engineering Subsystems",
      "feat.grid.sub": "Compositor optics, filesystem snapshots, security enforcement, performance tuning, and localization.",
      "feat.c1.title": "Three-Layer Volya Prism on Wayland",
      "feat.c1.desc": "Dual Kawase blur via Blur my Shell (sigma=28, brightness=0.88), distinct sidebar (0.46/0.50) and pane (0.76/0.80) translucency, 135deg Fresnel rims, and hardware 16px corners via Rounded Window Corners Reborn.",
      "feat.c2.title": "Btrfs + Snapper + Bootable GRUB Recovery",
      "feat.c2.desc": "Dedicated @, @home, @snapshots, and @var_log subvolumes. libdnf5 actions and volya-pre-upgrade take pre-change snapshots and expose bootable recovery entries directly in GRUB.",
      "feat.c3.title": "SELinux Enforcing & Polkit Privilege Separation",
      "feat.c3.desc": "Strict SELinux Enforcing policy throughout, preconfigured firewalld service rules for Volya Connect (GSConnect), and unprivileged GTK4 frontends delegating root actions through volyad + Polkit.",
      "feat.c4.title": "ZRAM Swap, PipeWire Audio & Multimedia Stack",
      "feat.c4.desc": "In-memory zstd ZRAM swap (100% RAM capacity, vm.swappiness=180), low-latency PipeWire + WirePlumber audio, GameMode/MangoHud, and RPM Fusion Free/Nonfree + Flathub enabled out of the box.",
      "feat.c5.title": "Clean Localization & langtable Ordering",
      "feat.c5.desc": "Ukrainian (uk_UA.UTF-8) with Plus Jakarta Sans and JetBrains Mono ranks first in langtable, while English or other choices in Volya Installer never leave mixed-locale leftovers. Live ISO detects country via volya-live-geolocale.",
      "feat.c6.title": "Telemetry-Free Firefox Defaults",
      "feat.c6.desc": "Replaces start.fedoraproject.org and fedora-bookmarks with an offline OS-locale start page, managed bookmarks in policies.json, and zero forced Snap Store integrations.",
      "compare.title": "Comparison vs. Stock Fedora Workstation & Ubuntu LTS",
      "compare.sub": "Architectural and visual capabilities available immediately after boot.",
      "cmp.th.feature": "Capability",
      "cmp.th.volya": "VolyaOS 1.4 (GNOME)",
      "cmp.th.fedora": "Fedora Workstation 45",
      "cmp.th.ubuntu": "Ubuntu LTS",
      "cmp.r1.f": "Optical Liquid Glass (Blur + Fresnel + 16px corners)",
      "cmp.r1.v": "Volya Prism (Wayland)",
      "cmp.r1.fed": "Standard Adwaita theme",
      "cmp.r1.ubu": "Yaru without live window blur",
      "cmp.r2.f": "Atomic Btrfs pre-upgrade snapshots + GRUB",
      "cmp.r2.v": "Snapper + DNF5 + GRUB",
      "cmp.r2.fed": "Manual post-install setup required",
      "cmp.r2.ubu": "Ext4 filesystem by default",
      "cmp.r3.f": "Unified GTK4 utilities (Installer, Guardian, Updater, Cleaner, Notes, VDM)",
      "cmp.r3.v": "9 VolyaSoft native apps",
      "cmp.r3.fed": "Basic GNOME utilities only",
      "cmp.r3.ubu": "No Btrfs/Cleaner/Notes/VDM suite",
      "cmp.r4.f": "Forced telemetry, ads, or proprietary Snap Store",
      "cmp.r4.v": "None (DNF5 + Flathub)",
      "cmp.r4.fed": "None",
      "cmp.r4.ubu": "Snap ecosystem by default",
      "cmp.r5.f": "Multimedia codecs, RPM Fusion, Flathub & GSConnect",
      "cmp.r5.v": "Preconfigured out of the box",
      "cmp.r5.fed": "Manual repo setup needed after install",
      "cmp.r5.ubu": "Manual Flathub & GSConnect setup",
      "cmp.r6.f": "Ukrainian locale, Plus Jakarta Sans & clean browser start page",
      "cmp.r6.v": "Native locale + VolyaOS Start",
      "cmp.r6.fed": "Partial defaults + start.fedoraproject.org",
      "cmp.r6.ubu": "Basic locale defaults",
      "feat.next.title": "Next: VolyaSoft Applications & Extensions",
      "feat.next.sub": "All first-party utilities are built with Python 3, PyGObject (GTK4 / libadwaita), and the volyad D-Bus service.",
      "feat.next.btn": "Explore ecosystem →",

      "eco.hero.kicker": "VolyaSoft · GTK4 / libadwaita · GNOME Shell 51.1",
      "eco.hero.title": "Native VolyaSoft Utilities & Shell Extensions",
      "eco.hero.lead": "Nine purpose-built utilities free of Electron bloat, coordinated through the asynchronous volyad D-Bus daemon (org.volyaos.System1) and Polkit.",
      "eco.hero.cta": "Go to downloads →",
      "eco.grid.title": "Desktop Applications & Workspace Extensions",
      "eco.grid.sub": "Each tool owns a focused administrative or productivity scope.",
      "app.control.title": "Volya Control Center",
      "app.control.desc": "System health overview, Volya Prism appearance studio, drive SMART diagnostics, power and gaming profiles, and quick update status.",
      "app.qpanel.title": "Volya Quick Panel",
      "app.qpanel.desc": "Glass GNOME 51.1 top-bar popover featuring VolyaSoft tool tiles, instant Light/Dark toggle, Volya Connect status, and live update badge.",
      "app.updater.title": "Volya Updater",
      "app.updater.desc": "Atomic updates across VolyaOS packages, Fedora DNF5, and Flatpak via volyad, enforcing a volya-pre-upgrade snapshot and GRUB update before changes.",
      "app.cleaner.title": "Volya Cleaner",
      "app.cleaner.desc": "Asynchronous Btrfs subvolume analyzer (@, @home, @snapshots) showing exact reclaimable space, Snapper pruning, and systemd --batch execution.",
      "app.notes.title": "Volya Notes (Super+N)",
      "app.notes.desc": "Instant Markdown scratchpad registered as the default handler for .md files (text/markdown), featuring live search, autosave, and 1-click code block copy.",
      "app.vdm.title": "VDM (Download Manager)",
      "app.vdm.desc": "Multi-threaded HTTP Range download accelerator with live throughput graphs and built-in SHA256/SHA512 checksum verification.",
      "app.guardian.title": "Volya Guardian",
      "app.guardian.desc": "Standalone GTK4 security posture frontend managing SELinux Enforcing checks, firewalld zones, listening sockets, autostart entries, RPM verification (rpm -Va), and Btrfs snapshots.",
      "app.installer.title": "Volya Installer",
      "app.installer.desc": "Step-by-step GPT + EFI + Btrfs (@, @home, @snapshots) installer with live 8-language switching, real evdev.xml XKB layout manager, protected-drive locks, and confirmed PIN support.",
      "app.connect.title": "Volya Connect",
      "app.connect.desc": "Wireless Android and desktop synchronization powered by GSConnect, styled in Volya Prism glass with preconfigured firewalld rules.",
      "eco.bus.title": "D-Bus Architecture & Recovery Tooling",
      "eco.bus.sub": "Supporting system services and recovery utilities sharing the same backend.",
      "eco.bus.c1.title": "volyad Daemon (org.volyaos.System1)",
      "eco.bus.c1.desc": "Privileged system daemon exposing CheckSystemUpdates, RunSystemUpgrade, AnalyzeStorage, and RunCleanup over D-Bus without blocking GTK4 main loops.",
      "eco.bus.c2.title": "Volya Snapshots (Super+Ctrl+S)",
      "eco.bus.c2.desc": "Dedicated GTK4 window (ua.volyaos.Snapshots) for manual Btrfs Snapper restore points, file change diffs, and GRUB boot entry synchronization.",
      "eco.bus.c3.title": "Volya Store & Volya Welcome",
      "eco.bus.c3.desc": "First-boot onboarding assistant (ua.volyaos.Welcome) and curated native + Flatpak software catalog (ua.volyaos.Store) with full UK/EN parity.",
      "eco.next.title": "Ready to install or test in Live mode?",
      "eco.next.sub": "Head to the Download page for the Hugging Face ISO link, SHA256 verification commands, and signed RPM repository.",
      "eco.next.btn": "Open download page →",

      "dl.hero.kicker": "VolyaOS 1.4 Release · x86_64 · UEFI + Legacy BIOS",
      "dl.hero.title": "ISO Download, SHA256 Verification & Signed RPM Repository",
      "dl.hero.lead": "Reproducible hybrid Live ISO built inside clean mock chroots with host SELinux Enforcing. Supports Live evaluation and clean GPT + EFI + Btrfs (@, @home, @snapshots) installation via Volya Installer.",
      "dl.iso.heading": "VolyaOS-1.4-GNOME-x86_64.iso",
      "dl.iso.desc": "Clean install and Live boot image (UEFI / Legacy BIOS, GPT + EFI + Btrfs @, @home, @snapshots in Volya Installer).",
      "dl.iso.size_label": "Size:",
      "dl.sha.label": "SHA256 Checksum:",
      "dl.direct_btn": "Download ISO (2.98 GiB)",
      "dl.hf_file_btn": "ISO File Page (HF)",
      "dl.hf_repo_btn": "Hugging Face Dataset",
      "dl.releases_btn": "GitHub Release v1.4",
      "dl.copy_sha": "Copy SHA256 Check Command",
      "dl.copied": "Copied to clipboard",
      "dl.sha_file_btn": ".sha256 File",
      "dl.repo_btn": "RPM Mirror",
      "dl.support_btn": "Support: @bartonmiller",
      "dl.guide.heading": "Checksum Verification & Live USB Flash Guide",
      "dl.step1.pre": "1. Verify image integrity before flashing your USB drive (or verify inside",
      "dl.step1.post": "):",
      "dl.step2.pre": "2. Write to USB using Fedora Media Writer, GNOME Disks, or",
      "dl.reqs.note": "Minimum requirements: x86_64 CPU, 4 GB RAM (8 GB+ recommended), 25 GB disk space, UEFI or Legacy BIOS.",
      "dl.repo.heading": "Signed VolyaOS RPM Repository (repo/)",
      "dl.repo.desc": "All volyaos-release, volyaos-apps, volyaos-theme-prism, and volyaos-gnome-extensions packages are GPG-signed.",
      "dl.repo.key_btn": "Download RPM-GPG-KEY-VolyaOS",
      "dl.repo.browse_btn": "Browse repo/ Index",
      "dl.repo.copy_btn": "Copy .repo Snippet",
      "dl.docs.heading": "Documentation & Release Notes",
      "dl.docs.desc": "Technical documentation hosted in the GitHub repository and static docs/ mirror.",
      "dl.docs.readme": "Repository overview, architecture summary, and install steps",
      "dl.docs.why": "Architectural rationale and comparisons",
      "dl.docs.features": "Full technical reference for VolyaSoft and system stacks",
      "dl.docs.relnotes": "Changelog from VolyaOS 1.0 through 1.4",
      "dl.docs.announce": "Concise release summary for VolyaOS 1.4",

      "footer.license": "VolyaOS 1.4 • Free Software (GPL-3.0) • Author & Developer: Nanko Taras (Barton Miller)"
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

  var pgState = {
    wifi: true,
    night: false,
    dnd: false,
    guardian: true,
    power: "balanced",
    snapshots: 42,
    updateSnapshotId: 42,
    snapshotItems: [
      { id: 42, kind: "pre", time: "08:10", badge: "active" },
      { id: 41, kind: "timeline", time: "06:00", badge: "grub" },
      { id: 40, kind: "base", time: "01.12", badge: "grub" }
    ],
    updatesApplied: false,
    cacheCleaned: false,
    activeNav: "overview",
    statusKey: "pg.log.ready",
    statusVars: { snap: 42 }
  };

  function currentHHMM() {
    var now = new Date();
    var h = String(now.getHours()).padStart(2, "0");
    var m = String(now.getMinutes()).padStart(2, "0");
    return h + ":" + m;
  }

  function switchPgTab(tab) {
    if (tab !== "overview" && tab !== "snapshots" && tab !== "maintenance") return;
    pgState.activeNav = tab;
    pgState.statusKey = "pg.log.nav_" + tab;
    pgState.statusVars = null;
    renderPlayground();
  }

  function tr(key, vars) {
    var dict = I18N[state.lang] || I18N.en;
    var text = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (I18N.en[key] || key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        text = text.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return text;
  }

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

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function renderSnapshotList() {
    var list = document.getElementById("pg-snapshot-list");
    if (!list) return;
    while (list.firstChild) {
      list.removeChild(list.firstChild);
    }
    var visible = pgState.snapshotItems.slice(0, 5);
    visible.forEach(function (item) {
      var row = document.createElement("div");
      row.className = "pg-row";

      var main = document.createElement("div");
      main.className = "pg-row-main";

      var title = document.createElement("strong");
      title.className = "pg-row-title";
      title.textContent = tr("pg.snap.kind." + item.kind, { id: item.id });

      var sub = document.createElement("span");
      sub.className = "pg-row-sub";
      sub.textContent = tr("pg.snap.meta", { time: item.time });

      main.appendChild(title);
      main.appendChild(sub);

      var badge = document.createElement("span");
      badge.className = "pg-badge " + (item.badge === "new" ? "is-ok" : item.badge === "active" ? "is-accent" : "");
      badge.textContent = tr("pg.snap.badge." + item.badge);

      row.appendChild(main);
      row.appendChild(badge);
      list.appendChild(row);
    });
  }

  function renderPlayground() {
    var mockup = document.getElementById("prism-playground-mockup");
    if (!mockup) return;

    mockup.setAttribute("data-night-light", pgState.night ? "true" : "false");

    mockup.querySelectorAll("[data-pg-nav]").forEach(function (btn) {
      var active = btn.getAttribute("data-pg-nav") === pgState.activeNav;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    mockup.querySelectorAll("[data-pg-pane]").forEach(function (pane) {
      var isCurrent = pane.getAttribute("data-pg-pane") === pgState.activeNav;
      pane.hidden = !isCurrent;
      pane.classList.toggle("is-active", isCurrent);
    });

    setText("pg-win-heading", tr("pg.head." + pgState.activeNav));
    setText("pg-win-badge", tr("pg.badge." + pgState.activeNav));

    var toggles = {
      wifi: { on: pgState.wifi, subOn: "pg.toggle.wifi_on", subOff: "pg.toggle.wifi_off" },
      night: { on: pgState.night, subOn: "pg.toggle.night_on", subOff: "pg.toggle.night_off" },
      dnd: { on: pgState.dnd, subOn: "pg.toggle.dnd_on", subOff: "pg.toggle.dnd_off" },
      guardian: { on: pgState.guardian, subOn: "pg.toggle.guardian_on", subOff: "pg.toggle.guardian_off" }
    };

    Object.keys(toggles).forEach(function (name) {
      var spec = toggles[name];
      var btn = mockup.querySelector('[data-pg-toggle="' + name + '"]');
      if (!btn) return;
      btn.classList.toggle("is-on", spec.on);
      btn.setAttribute("aria-checked", String(spec.on));
      var badge = btn.querySelector("[data-pg-toggle-state]");
      if (badge) badge.textContent = tr(spec.on ? "pg.state.on" : "pg.state.off");
      var sub = btn.querySelector("[data-pg-toggle-sub]");
      if (sub) sub.textContent = tr(spec.on ? spec.subOn : spec.subOff);
    });

    var topWifi = document.getElementById("pg-top-wifi");
    if (topWifi) {
      topWifi.textContent = tr(pgState.wifi ? "pg.top.wifi_on" : "pg.top.wifi_off");
      topWifi.classList.toggle("is-on", pgState.wifi);
      topWifi.classList.toggle("is-warn", !pgState.wifi);
    }

    var topDnd = document.getElementById("pg-top-dnd");
    if (topDnd) {
      topDnd.textContent = tr(pgState.dnd ? "pg.top.dnd_on" : "pg.top.dnd_off");
      topDnd.classList.toggle("is-warn", pgState.dnd);
    }

    var topGuard = document.getElementById("pg-top-guardian");
    if (topGuard) {
      topGuard.textContent = tr(pgState.guardian ? "pg.top.guard_on" : "pg.top.guard_off");
      topGuard.classList.toggle("is-on", pgState.guardian);
      topGuard.classList.toggle("is-warn", !pgState.guardian);
    }

    var prof = POWER_PROFILES[pgState.power] || POWER_PROFILES.balanced;
    var gov = tr("pg.power.gov." + pgState.power);
    var modeLabel = tr("pg.power." + pgState.power);

    setText("pg-power-readout", "CPU " + prof.cpu + " · " + prof.watts + " · " + gov);
    setText("pg-top-power", modeLabel);

    var cpuMeter = document.getElementById("pg-cpu-meter");
    if (cpuMeter) {
      cpuMeter.style.setProperty("--meter", prof.meter);
    }

    mockup.querySelectorAll("[data-pg-power]").forEach(function (btn) {
      var active = btn.getAttribute("data-pg-power") === pgState.power;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    setText("pg-snap-summary", tr("pg.snap.summary", { snap: pgState.snapshots }));
    renderSnapshotList();

    setText(
      "pg-maint-upd-sub",
      tr(pgState.updatesApplied ? "pg.maint.upd.sub_done" : "pg.maint.upd.sub_pending", {
        snap: pgState.updateSnapshotId
      })
    );
    var updBadge = document.getElementById("pg-maint-upd-badge");
    if (updBadge) {
      updBadge.textContent = tr(pgState.updatesApplied ? "pg.maint.upd.badge_done" : "pg.maint.upd.badge_pending");
      updBadge.className = "pg-badge " + (pgState.updatesApplied ? "is-ok" : "is-accent");
    }

    setText("pg-maint-cln-sub", tr(pgState.cacheCleaned ? "pg.maint.cln.sub_clean" : "pg.maint.cln.sub_dirty"));
    var clnBadge = document.getElementById("pg-maint-cln-badge");
    if (clnBadge) {
      clnBadge.textContent = tr(pgState.cacheCleaned ? "pg.maint.cln.badge_clean" : "pg.maint.cln.badge_dirty");
      clnBadge.className = "pg-badge " + (pgState.cacheCleaned ? "is-ok" : "is-warn");
    }
    var storageMeter = document.getElementById("pg-storage-meter");
    if (storageMeter) {
      storageMeter.style.setProperty("--meter", pgState.cacheCleaned ? "0.48" : "0.64");
    }

    setText("pg-maint-grd-sub", tr(pgState.guardian ? "pg.maint.grd.sub_on" : "pg.maint.grd.sub_off"));
    var grdBadge = document.getElementById("pg-maint-grd-badge");
    if (grdBadge) {
      grdBadge.textContent = tr(pgState.guardian ? "pg.maint.grd.badge_on" : "pg.maint.grd.badge_off");
      grdBadge.className = "pg-badge " + (pgState.guardian ? "is-ok" : "is-warn");
    }

    setText("pg-btn-updater", tr(pgState.updatesApplied ? "pg.btn.updater_done" : "pg.btn.updater"));
    setText("pg-btn-cleaner", tr(pgState.cacheCleaned ? "pg.btn.cleaner_done" : "pg.btn.cleaner"));

    setText("pg-status-line", tr(pgState.statusKey, pgState.statusVars));
  }

  function applyLang(lang, persist) {
    state.lang = lang === "en" ? "en" : "uk";
    document.documentElement.setAttribute("lang", state.lang);
    if (persist) {
      safeSet(LANG_KEY, state.lang);
    }
    var dict = I18N[state.lang];
    var titleEl = document.querySelector("title[data-i18n]");
    if (titleEl) {
      var titleKey = titleEl.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, titleKey)) {
        document.title = dict[titleKey];
      }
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

    if (pgState.statusKey === "pg.log.ready" || pgState.statusKey === "pg.log.snapshot_created") {
      pgState.statusVars = { snap: pgState.snapshots };
    } else if (pgState.statusKey === "pg.log.updater_done") {
      pgState.statusVars = { snap: pgState.updateSnapshotId };
    }
    renderPlayground();
    updateClock();
  }

  function updateClock() {
    var timeEl = document.getElementById("live-clock-time");
    var dateEl = document.getElementById("live-clock-date");
    var pgClock = document.getElementById("pg-clock");
    if (!timeEl && !dateEl && !pgClock) return;

    var now = new Date();
    var locale = state.lang === "en" ? "en-US" : "uk-UA";
    var timeStr;
    var dateStr;
    try {
      timeStr = now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
      dateStr = now.toLocaleDateString(locale, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch (_e) {
      timeStr = now.toTimeString().slice(0, 5);
      dateStr = now.toDateString();
    }
    if (timeEl) timeEl.textContent = timeStr;
    if (dateEl) dateEl.textContent = dateStr;
    if (pgClock) pgClock.textContent = timeStr + " · uk / us";
  }

  function initPlayground() {
    var mockup = document.getElementById("prism-playground-mockup");
    if (!mockup) return;

    mockup.querySelectorAll("[data-pg-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-pg-toggle");
        if (!Object.prototype.hasOwnProperty.call(pgState, name)) return;
        pgState[name] = !pgState[name];
        pgState.statusKey = "pg.log." + name + (pgState[name] ? "_on" : "_off");
        pgState.statusVars = null;
        renderPlayground();
      });
    });

    mockup.querySelectorAll("[data-pg-power]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.getAttribute("data-pg-power");
        if (!Object.prototype.hasOwnProperty.call(POWER_PROFILES, mode)) return;
        pgState.power = mode;
        pgState.statusKey = "pg.log.power_" + mode;
        pgState.statusVars = null;
        renderPlayground();
      });
    });

    mockup.querySelectorAll("[data-pg-nav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchPgTab(btn.getAttribute("data-pg-nav"));
      });
    });

    mockup.querySelectorAll("[data-pg-dock]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchPgTab(btn.getAttribute("data-pg-dock"));
      });
    });

    var snapBtn = document.getElementById("pg-btn-snapshot");
    if (snapBtn) {
      snapBtn.addEventListener("click", function () {
        pgState.snapshots += 1;
        pgState.snapshotItems.unshift({
          id: pgState.snapshots,
          kind: "manual",
          time: currentHHMM(),
          badge: "new"
        });
        pgState.statusKey = "pg.log.snapshot_created";
        pgState.statusVars = { snap: pgState.snapshots };
        renderPlayground();
      });
    }

    var updaterBtn = document.getElementById("pg-btn-updater");
    if (updaterBtn) {
      updaterBtn.addEventListener("click", function () {
        if (!pgState.updatesApplied) {
          pgState.updatesApplied = true;
          pgState.snapshots += 1;
          pgState.updateSnapshotId = pgState.snapshots;
          pgState.snapshotItems.unshift({
            id: pgState.snapshots,
            kind: "pre",
            time: currentHHMM(),
            badge: "new"
          });
          pgState.statusKey = "pg.log.updater_done";
          pgState.statusVars = { snap: pgState.updateSnapshotId };
        } else {
          pgState.statusKey = "pg.log.updater_clean";
          pgState.statusVars = null;
        }
        renderPlayground();
      });
    }

    var cleanerBtn = document.getElementById("pg-btn-cleaner");
    if (cleanerBtn) {
      cleanerBtn.addEventListener("click", function () {
        if (!pgState.cacheCleaned) {
          pgState.cacheCleaned = true;
          pgState.statusKey = "pg.log.cleaner_done";
        } else {
          pgState.statusKey = "pg.log.cleaner_already_clean";
        }
        pgState.statusVars = null;
        renderPlayground();
      });
    }
  }

  function bindCopyButton(btnId, targetId, labelKey) {
    var btn = document.getElementById(btnId);
    var target = document.getElementById(targetId);
    if (!btn || !target) return;
    btn.addEventListener("click", function () {
      var txt = target.textContent.trim();
      var onDone = function () {
        btn.textContent = tr("dl.copied");
        setTimeout(function () {
          btn.textContent = tr(labelKey);
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(onDone, function () {});
      }
    });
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

    bindCopyButton("copy-sha-btn", "sha-verify-cmd", "dl.copy_sha");
    bindCopyButton("copy-repo-btn", "repo-config-snippet", "dl.repo.copy_btn");
  }

  initPlayground();
  applyTheme(state.theme);
  applyView(state.view);
  applyLang(state.lang, false);
  bindControls();

  if (document.getElementById("live-clock-time") || document.getElementById("pg-clock")) {
    updateClock();
    setInterval(function () {
      if (!document.hidden) updateClock();
    }, 30000);
  }
})();
