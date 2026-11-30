# Чому VolyaOS 1.3 (GNOME Edition)? / Why VolyaOS 1.3 (GNOME Edition)?

> **Автор і розробник / Author & Developer:** Нанко Тарас (Barton Miller) · Telegram: `@bartonmiller`  
> **Ліцензія / License:** GNU GPL-3.0 (100% вільне програмне забезпечення з відкритим вихідним кодом / 100% Free & Open-Source Software)  
> **Платформа / Base:** Fedora Workstation 45 · GNOME Shell 51.1 (Wayland)

---

## 🇺🇦 Українська

**VolyaOS 1.3 (GNOME Edition)** — це цілісна українська операційна система на базі **Fedora Workstation 45**, створена для щоденної роботи, розробки та творчості без прихованих компромісів. Система поєднує передову інженерну базу Fedora, фізично достовірне оптичне скло **Volya Prism** на нативному GNOME Wayland, надійну систему відновлення на **Btrfs + Snapper + GRUB**, а також власну екосистему застосунків **VolyaSoft** на GTK4 / libadwaita.

### Ключові відмінності від базової Fedora Workstation, Ubuntu та звичайних Spin-збірок

1. **Екосистема власних нативних інструментів VolyaSoft (GTK4 / libadwaita):**
   - Замість розрізнених скриптів у терміналі VolyaOS надає єдину графічну екосистему, керовану фоновою службою `volyad` (`org.volyaos.System1`):
     - **Volya Control Center** (`ua.volyaos.Control`) — єдиний центр стану, апаратної діагностики, SMART-моніторингу, безпеки **Volya Guardian** і швидкої перевірки оновлень.
     - **Volya Updater** (`ua.volyaos.Updater`) — атомарне оновлення пакетів `VolyaOS`, `Fedora DNF5` та `Flatpak` із переглядом змін («Що нового в VolyaOS») та обовʼязковим автоматичним знімком Btrfs (`volya-pre-upgrade`) перед початком оновлення.
     - **Volya Cleaner & Btrfs Disk Analyzer** (`ua.volyaos.Cleaner`) — візуалізація простору підтомів Btrfs (`@`, `@home`, `@snapshots`), кешу DNF5, невикористаних Flatpak runtime, журналів `systemd` та кешів браузерів і мініатюр із прозорим розрахунком місця до очищення.
     - **Volya Snapshots** (`ua.volyaos.Snapshots`) — керування точками відновлення Snapper і завантажувального меню GRUB (`42_volya_snapshots`).
     - **Volya Notes** (`ua.volyaos.Notes`, комбінація `Super+N`) — швидкий скляний нотатник у Markdown із живим переглядом, миттєвим пошуком, автозбереженням та копіюванням блоків коду в один клік.
     - **Volya Store** (`ua.volyaos.Store`) та **Volya Download Manager** (`ua.volyaos.DownloadManager`) — крамниця програм з акцентом на вільне ПЗ та багатопотоковий завантажувач із перевіркою контрольних сум SHA256/SHA512.
     - **Volya Welcome** (`ua.volyaos.Welcome`) — привітальний майстер першого запуску та довідник можливостей системи.

2. **Справжнє оптичне скло Volya Prism замість пласкої напівпрозорості:**
   - Кожне вікно, бічна панель, картка, верхня панель, док і Quick Settings побудовані за принципами тришарової оптики **Volya Prism**:
     - живе розмиття фону через **Blur my Shell** (Dual Kawase, `sigma=28`, `brightness=0.88` для вікон і меню);
     - розділена оптична щільність бічних панелей (`alpha ~0.46`/`0.50`) і контентної області (`alpha ~0.76`/`0.80`) із безшовним прозорим `headerbar`;
     - діагональне френелівське підсвічування граней (`135deg` `border-box` градієнт) та заокруглення кутів **`16px`** (Rounded Window Corners Reborn).

3. **Захист від збоїв оновлень на рівні файлової системи (Btrfs + Snapper + GRUB):**
   - Розмітка підтомів Btrfs (`@`, `@home`, `@snapshots`, `@var_log`) з автоматичними pre/post знімками `libdnf5-plugin-actions` і `volya-pre-upgrade` у **Volya Updater**, а також інтеграцією з меню завантаження GRUB для миттєвого відкоту системи.

4. **Бездротова синхронізація зі смартфоном — Volya Connect (`GSConnect`):**
   - Вбудована підтримка **GSConnect / KDE Connect**, стилізована в єдиному скляному інтерфейсі **Volya Prism**, із прямим індикатором статусу підключеного телефону та швидким сполученням у **Volya Quick Panel**.

5. **Жива українська локалізація та прозорий відкритий код:**
   - Природна сучасна українська мова (`uk_UA.UTF-8`, шрифти **Plus Jakarta Sans** і **JetBrains Mono**) як основна мова системи з повною 8-мовною підтримкою (`uk, en, pl, de, fr, es, it, cs`) та автоматичним перенаправленням `ru* → uk`.
   - Жодної телеметрії, привʼязки до хмарних облікових записів чи закритого пропрієтарного коду — усі компоненти VolyaOS ліцензовано під **GNU GPL-3.0**.

---

## 🇬🇧 English

**VolyaOS 1.3 (GNOME Edition)** is a cohesive, Ukrainian-first desktop operating system built upon **Fedora Workstation 45 (GNOME Shell 51.1, Wayland)**. Licensed 100% under **GNU GPL-3.0**, it combines Fedora's upstream engineering foundation with the **Volya Prism** optical Liquid Glass visual architecture, resilient **Btrfs + Snapper + GRUB** system recovery, and the native GTK4 / libadwaita **VolyaSoft** application suite.

### How VolyaOS 1.3 Stands Out from Vanilla Fedora Workstation, Ubuntu, and Typical Spins

1. **Native GTK4 / libadwaita VolyaSoft Application Suite (backed by `org.volyaos.System1`):**
   - **Volya Control Center** (`ua.volyaos.Control`): unified system status, adaptive hardware & SMART telemetry, **Volya Guardian** security/hygiene checks, and one-click update verification.
   - **Volya Updater** (`ua.volyaos.Updater`): atomic updater spanning `volyaos-local`/remote VolyaOS repos, Fedora `DNF5`, and `Flatpak`, featuring a changelog preview and a **mandatory `volya-pre-upgrade` Btrfs Snapper snapshot + GRUB sync** before applying upgrades.
   - **Volya Cleaner & Btrfs Disk Analyzer** (`ua.volyaos.Cleaner`): non-blocking Btrfs subvolume (`@`, `@home`, `@snapshots`) and cache analyzer (DNF5, unused Flatpak runtimes, systemd journal, browser/thumbnail caches) with upfront reclaimable size calculation and snapshot retention pruning.
   - **Volya Snapshots** (`ua.volyaos.Snapshots`): Snapper restoration point & GRUB boot entry manager (`42_volya_snapshots`).
   - **Volya Notes** (`ua.volyaos.Notes`, global `Super+N`): lightweight glass Markdown & snippet pad with live preview, instant search, auto-save on keystroke, and 1-click code block copy.
   - **Volya Store** & **Volya Download Manager (VDM)**: curated FOSS/native catalog and multi-segment Range accelerator with SHA256/512 verification.
   - **Volya Welcome**: first-run onboarding wizard and interactive feature guide.

2. **True Three-Layer Optical Liquid Glass (`Volya Prism`):**
   - Built natively on Wayland/Mutter shaders and GTK4/GTK3 CSS — never flat matte transparency: live Dual Kawase background refraction (`sigma=28`, `brightness=0.88`), layered sidebar/content optical density (`0.46`/`0.50` vs `0.76`/`0.80`), `135deg` Fresnel specular borders, and `16px` rounded window corners.

3. **Bulletproof Btrfs Recovery Out of the Box:**
   - Dedicated `@`, `@home`, `@snapshots`, and `@var_log` subvolumes, automatic `DNF5` and `Volya Updater` snapshots, and GRUB boot menu recovery entries out of the box.

4. **Built-in Phone Integration (`Volya Connect` / `GSConnect`):**
   - Pre-configured **GSConnect** styled in **Volya Prism** with paired device status and quick pairing shortcuts directly inside **Volya Quick Panel**.

5. **Authentic Localization, Zero Telemetry, Zero Lock-In:**
   - Warm, modern Ukrainian (`uk_UA.UTF-8`, `Plus Jakarta Sans` + `JetBrains Mono`) alongside an 8-language `volya_i18n` layer (`uk, en, pl, de, fr, es, it, cs` with `ru* → uk` redirect) and clean **SELinux Enforcing** security without proprietary telemetry.
