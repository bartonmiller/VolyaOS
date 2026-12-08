# Чому VolyaOS 1.4 (GNOME Edition)? / Why VolyaOS 1.4 (GNOME Edition)?

> **Автор і розробник / Author & Developer:** Нанко Тарас (Barton Miller) · Telegram: `@bartonmiller`  
> **Ліцензія / License:** GNU GPL-3.0 (GPL-3.0-or-later)  
> **Платформа / Base:** Fedora Workstation 45 · GNOME Shell 51.1 (Wayland) · Build `1.4-6` (`1.4-6.fc45`)

---

## Українська

**VolyaOS 1.4 (GNOME Edition)** — настільна операційна система на базі **Fedora Workstation 45**, орієнтована на щоденну роботу, розробку та передбачуване обслуговування системи. Дистрибутив поєднує пакетну базу Fedora, оформлення **Volya Prism** на нативному GNOME Wayland, відновлення через **Btrfs + Snapper + GRUB**, а також власні утиліти **VolyaSoft** на GTK4 / libadwaita (`1.4-6.fc45`).

### Основні технічні відмінності від базової Fedora Workstation та Ubuntu LTS

1. **Екосистема власних утиліт VolyaSoft (GTK4 / libadwaita):**
   - **Volya Installer** (`ua.volyaos.Installer`) — покроковий виробничий встановлювач замість Anaconda на GPT + EFI + Btrfs (`@`, `@home`, `@snapshots`) із миттєвим перемиканням 8 мов на льоту, менеджером XKB-розкладок з `evdev.xml`, захистом активних носіїв і підтвердженням коротких паролів/PIN.
   - **Volya Guardian** (`ua.volyaos.Guardian`) — окрема утиліта контролю SELinux (`Enforcing`), зон `firewalld`, відкритих сокетів, автозапуску сесії, перевірки цілісності RPM (`rpm -Va`) і захисних знімків Btrfs.
   - **Volya Control Center** (`ua.volyaos.Control`) — моніторинг стану системи, налаштування Volya Prism, SMART-стан накопичувачів, профілі живлення і швидка перевірка оновлень.
   - **Volya Updater** (`ua.volyaos.Updater`) — оновлення пакунків `VolyaOS`, `Fedora DNF5` і `Flatpak` із переглядом приміток до релізу та обовʼязковим знімком Btrfs (`volya-pre-upgrade`) і оновленням GRUB перед записом змін.
   - **Volya Cleaner & Btrfs Disk Analyzer** (`ua.volyaos.Cleaner`) — розрахунок простору підтомів Btrfs (`@`, `@home`, `@snapshots`), кешу `DNF5`, невикористаних Flatpak runtime, журналів `systemd` і кешів браузерів.
   - **Volya Snapshots** (`ua.volyaos.Snapshots`) — керування точками відновлення Snapper і завантажувальним меню GRUB (`42_volya_snapshots`).
   - **Volya Notes** (`ua.volyaos.Notes`, `Super+N`) — нотатник у Markdown із пошуком, автозбереженням, копіюванням блоків коду й асоціацією `.md`/`.markdown` (`text/markdown`) за замовчуванням.
   - **Volya Store** (`ua.volyaos.Store`), **VDM** (`ua.volyaos.DownloadManager`) і **Volya Welcome** (`ua.volyaos.Welcome`) — каталог застосунків, багатопотоковий завантажувач із перевіркою SHA256/SHA512 та помічник першого запуску.

2. **Оптичне скло Volya Prism на GNOME Wayland:**
   - Реалізовано через нативні розширення GNOME Shell та CSS-шари GTK4/GTK3:
     - розмиття фону через **Blur my Shell** (Dual Kawase, `sigma=28`, `brightness=0.88` для вікон і меню);
     - розділена прозорість бічних панелей (`0.46`/`0.50`) і контентної області (`0.76`/`0.80`) з прозорим `headerbar`;
     - діагональні межі Френеля (`135deg` `border-box`) і апаратні заокруглення кутів **`16px`** (Rounded Window Corners Reborn).

3. **Захист від збоїв оновлень (Btrfs + Snapper + GRUB):**
   - Розмітка підтомів Btrfs (`@`, `@home`, `@snapshots`, `@var_log`) із `libdnf5-plugin-actions`, обовʼязковим `volya-pre-upgrade` у **Volya Updater** та автоматичними пунктами відкату в меню GRUB.

4. **Інтеграція смартфона (`Volya Connect` / `GSConnect`):**
   - Попередньо налаштований **GSConnect** в оформленні Volya Prism з відкритим правилом `firewalld` і керуванням із **Volya Quick Panel**.

5. **Багатомовна локалізація, типографіка та відтворювана збірка:**
   - Українська локаль (`uk_UA.UTF-8`, шрифти **Plus Jakarta Sans** і **JetBrains Mono**) стоїть першою у `langtable` (`ru_UA.UTF-8` збережено з вагою `1`), а 21 мовний пакунок `glibc-langpack-*` і відсутність жорстких `dconf`/Firefox-перевизначень забезпечують чисте встановлення `en_US.UTF-8` чи інших мов.
   - У Live ISO працює служба `volya-live-geolocale`. Усі компоненти мають ліцензію **GNU GPL-3.0** та працюють із **SELinux `Enforcing`**.

---

## English

**VolyaOS 1.4 (GNOME Edition)** is a **Fedora Workstation 45** (`GNOME Shell 51.1`, Wayland) desktop distribution designed for daily development and predictable maintenance. Licensed under **GNU GPL-3.0**, it combines Fedora's upstream base with the **Volya Prism** Wayland glass theme, **Btrfs + Snapper + GRUB** rollback integration, and native GTK4 / libadwaita utilities (**VolyaSoft**, `1.4-6.fc45`).

### Key Differences vs. Stock Fedora Workstation and Ubuntu LTS

1. **Native GTK4 / libadwaita VolyaSoft Utilities (`org.volyaos.System1` + Polkit):**
   - **Volya Installer** (`ua.volyaos.Installer`): 6-step GPT + EFI + Btrfs (`@`, `@home`, `@snapshots`) standalone production installer replacing Anaconda, featuring instant 8-language UI switching, real `evdev.xml` XKB layout/variant management, active-disk protection locks, and confirmed short/PIN password support.
   - **Volya Guardian** (`ua.volyaos.Guardian`): standalone security utility for SELinux `Enforcing` monitoring, `firewalld` zones, open socket listing, session autostart inspection, RPM integrity verification (`rpm -Va`), and protective Btrfs snapshots.
   - **Volya Control Center** (`ua.volyaos.Control`): system status, Volya Prism theme controls, SMART drive diagnostics, power profiles, and update status.
   - **Volya Updater** (`ua.volyaos.Updater`): unified updater for VolyaOS RPMs (`1.4-6.fc45`), Fedora `DNF5`, and `Flatpak`, enforcing a `volya-pre-upgrade` Btrfs Snapper snapshot and GRUB update before changes are applied.
   - **Volya Cleaner & Btrfs Disk Analyzer** (`ua.volyaos.Cleaner`): non-blocking subvolume usage breakdown (`@`, `@home`, `@snapshots`) and reclaimable cache pruning.
   - **Volya Snapshots** (`ua.volyaos.Snapshots`): Snapper snapshot and GRUB boot menu (`42_volya_snapshots`) manager.
   - **Volya Notes** (`ua.volyaos.Notes`, `Super+N`): lightweight Markdown and snippet pad registered as the default handler for `.md`/`.markdown` (`text/markdown`, `text/x-markdown`).
   - **Volya Store** (`ua.volyaos.Store`), **VDM** (`ua.volyaos.DownloadManager`), and **Volya Welcome** (`ua.volyaos.Welcome`): software catalog, multi-connection HTTP Range downloader with SHA256/512 verification, and first-boot assistant.

2. **Three-Layer Volya Prism Glass on Wayland:**
   - Native Mutter Dual Kawase blur via `Blur my Shell` (`sigma=28`, `brightness=0.88`), layered sidebar/content translucency (`0.46`/`0.50` vs `0.76`/`0.80`), `135deg` Fresnel rim gradients, and `16px` rounded window corners via Rounded Window Corners Reborn.

3. **Transactional Rollback by Default (Btrfs + Snapper + GRUB):**
   - Separate `@`, `@home`, `@snapshots`, and `@var_log` subvolumes, `libdnf5` pre/post snapshot hooks, pre-upgrade safety snapshots, and automatic GRUB recovery menu entries.

4. **Phone Integration (`Volya Connect` / `GSConnect`):**
   - Pre-configured **GSConnect** styled in Volya Prism with firewall rules enabled and status integration inside **Volya Quick Panel**.

5. **Clean Multi-Language Support, Typography & SELinux Enforcing:**
   - Ukrainian (`uk_UA.UTF-8`) with `Plus Jakarta Sans` and `JetBrains Mono` ranks #1 in `langtable` (`ru_UA.UTF-8` retained at weight `1`). Removed hardcoded UI/Firefox locale overrides and audited all 832 `volya_i18n` keys (`EMPTY_STRINGS=0`), while Live sessions configure locale automatically via `volya-live-geolocale` and 21 `glibc-langpack-*` packages under **SELinux Enforcing**.
