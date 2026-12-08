# Примітки до релізу VolyaOS 1.4 (GNOME Edition) / Release Notes 1.0 → 1.4

> **Актуальна версія / Current Version:** `VolyaOS 1.4 (GNOME Edition)` · Build `1.4-6` (`1.4-6.fc45`) · Fedora Workstation 45 · GNOME Shell 51.1 (Wayland)  
> **Автор і розробник / Author & Developer:** Нанко Тарас (Barton Miller) · Telegram: `@bartonmiller`  
> **Ліцензія / License:** GNU GPL-3.0

---

## Ревізія VolyaOS 1.4 (збірка 1.4-6.fc45)

### 1. Volya Installer (`ua.volyaos.Installer`) — єдиний системний встановлювач та виправлення `/boot/efi` і блокування дисків
- Нативний 6-етапний графічний встановлювач на GTK4 / libadwaita (`/opt/volya-apps/volya-installer/main.py`, CLI `/usr/bin/volya-installer`, сумісність `/usr/bin/liveinst`, привілейований помічник `/usr/local/libexec/volya-installer-helper`, політика Polkit `org.volyaos.installer.policy`), що повністю замінює Anaconda у Live ISO та викликається напряму з `Volya Welcome` і діалогу першого запуску Live-сесії.
- **Виправлення надмірного блокування цільових дисків (`1.4-6.fc45`):** `detect_block_topology()` блокує лише активний носій Live ISO (`/run/initramfs/live`, `/run/rootfsbase`, `/LiveOS`, backing-файли loop/dm), активні пристрої завантаженої ОС (`/`, `/boot`, `/boot/efi`, активний swap у `/proc/swaps`), оптичні приводи (`/dev/sr*`, `rom`), пристрої лише для читання (`ro`) і накопичувачі `< 16 GiB`. Неактивні внутрішні/VM-диски з існуючими розділами або попередніми ОС (включно з `volyaos` / `VOLYA-EFI`) доступні для вибору та автоматично відмонтовуються й очищуються (`_prepare_erase_target_disk`) після явного підтвердження.
- **Виправлення порядку монтування FAT32 `/boot/efi` у `volya-installer-helper` (`1.4-5.fc45`):** під час `deploying_system` `rsync -aHAX --numeric-ids` розгортає образ на чисту файлову систему Btrfs (`@`, `@home`, `@snapshots`) із виключеннями `--exclude=/boot/efi` та `--exclude=/boot/efi/*`, і лише **після завершення `rsync`** розділ ESP (FAT32) монтується в `/boot/efi`. Це усуває помилку `fsetxattr(".../target/boot/efi", "security.selinux"): Operation not supported (95)` на FAT32; `restorecon -RF -e /boot/efi ...` так само пропускає FAT32 ESP після конфігурації `/etc/fstab`, `kernel-install` / `dracut` та `GRUB2`.
- **Миттєва зміна мови інтерфейсу на льоту:** вибір будь-якої з 8 підтримуваних локалей (`uk_UA.UTF-8` на 1-й позиції, `en_US.UTF-8`, `pl_PL.UTF-8`, `de_DE.UTF-8`, `fr_FR.UTF-8`, `es_ES.UTF-8`, `it_IT.UTF-8`, `cs_CZ.UTF-8`) одразу перекладає всі 6 кроків без перезапуску та оновлює типовий набір розкладок клавіатури.
- **Керування розкладками та варіантами XKB:** каталог `/usr/share/X11/xkb/rules/evdev.xml` із підтримкою регіональних варіантів (`ua+winkeys`, `ca+eng`, `us+intl` тощо), додаванням/перевпорядкуванням/видаленням розкладок, вибором комбінації перемикання (`Alt + Shift`, `Super + Space`, `Ctrl + Shift`, `Caps Lock`) і негайним застосуванням через `org.gnome.desktop.input-sources` у живій сесії, а також записом у `/etc/X11/xorg.conf.d/00-keyboard.conf`, `/etc/vconsole.conf` та `/etc/dconf/db/local.d/03-volyaos-installer-input`.
- **Повноцінна виробнича розмітка Btrfs і захист носіїв:** створює таблицю розділів GPT, розділ EFI (`512 MiB`, FAT32) та корінь Btrfs із підтомами `@`, `@home`, `@snapshots` (`compress=zstd:1`), розгортає образ SquashFS, очищує артефакти Live-сесії (`liveuser`, `livesys`), генерує `/etc/fstab`, initramfs (`kernel-install` / `dracut`) і завантажувач GRUB2 (UEFI та BIOS), блокуючи активні кореневі/EFI диски й Live-носій (код повернення `3`, `ERR_PROTECTED_DEVICE`).
- **Гнучкий ввід пароля/PIN:** дозволяє непусті паролі або PIN-коди коротші за 8 символів із попереднім діалогом підтвердження `Adw.AlertDialog` і явним прапором `weak_password_confirmed`.

### 2. Volya Guardian (`ua.volyaos.Guardian`)
- Виділений нативний застосунок безпеки GTK4 / libadwaita (`/opt/volya-apps/volya-guardian/main.py`, CLI `/usr/bin/volya-guardian`, помічник `/usr/local/libexec/volya-guardian-helper`, політика Polkit `org.volyaos.guardian.policy`).
- Контроль стану SELinux (`Enforcing`), керування зонами `firewalld`, перегляд відкритих мережевих сокетів і портів, аудит автозапуску користувача та системи, перевірка цілісності системних RPM-пакунків (`verify-integrity` / `rpm -Va`) і створення захисних Btrfs-знімків.
- **Єдине прокручування сторінки «Огляд захисту» (`1.4-6.fc45`):** прибрано вкладений `Adw.PreferencesPage` на сторінці огляду — верхній банер, 4 картки статусу, швидкі дії та підвал прокручуються разом у єдиному `Gtk.ScrolledWindow`.

### 3. Миттєве перемикання світлої/темної теми Volya Prism без перезавантаження (`1.4-6.fc45`)
- Прибрано дублювальні копії системних розширень з `/etc/skel/.local/share/gnome-shell/extensions/`, через які `dash-to-dock` викликав збій `Main.loadTheme()` (`Argument file may not be null`) і блокував живий перезапуск таблиць стилів панелей у `user-theme` до перезавантаження.
- У `volya-quick-panel@volyaos` замінено застарілу властивість `vertical: true` на `orientation: Clutter.Orientation.VERTICAL` для сумісності з GNOME Shell 51.1, а `volya-theme` тепер синхронізує також `~/.config/gtk-3.0/settings.ini`.

### 4. Volya Notes (`ua.volyaos.Notes`, `Super+N`) — асоціація Markdown за замовчуванням
- Реєстрація `volya-notes.desktop` (`ua.volyaos.Notes`) як типової програми для відкриття файлів `text/markdown` і `text/x-markdown` (`.md`, `.markdown`) у файлових менеджерах і CLI через `/etc/xdg/mimeapps.list`, `/etc/xdg/gnome-mimeapps.list` та `/etc/skel/.config/mimeapps.list`.

### 4. Багатомовна інфраструктура та системна база
- **`langtable` та Live GeoIP:** українську (`uk`) зафіксовано №1 у рекомендованих мовах і `uk_UA.UTF-8` №1 для регіону `UA` (`ru_UA.UTF-8` збережено з вагою `1`); у Live-сесії працює `volya-live-geolocale.service`, диспетчер NetworkManager `90-volya-live-geolocale` та 21 пакунок `glibc-langpack-*`.
- **Повний аудит перекладів:** 832 ключів `volya_i18n` перевірено під `en_US.UTF-8` та `uk_UA.UTF-8` (`EMPTY_STRINGS=0`).

---

## Історія версій: 1.0 → 1.3-4 → 1.4

- **VolyaOS 1.0:** база Fedora Workstation на GNOME Wayland, оформлення Volya Prism (WhiteSur Dark/Light, Blur my Shell Dual Kawase `sigma=28`, Dash to Dock, Rounded Window Corners Reborn `16px`), Btrfs (`@`, `@home`, `@snapshots`, `@var_log`) зі Snapper, ZRAM (`zstd`), PipeWire + WirePlumber, RPM Fusion і Flathub, базові утиліти (`Welcome`, `Control Center`, `Store`, `Snapshots`).
- **VolyaOS 1.1:** системна служба D-Bus `volyad` (`org.volyaos.System1`), спільний модуль `shared/volya_adw.py`, 8-мовний `shared/volya_i18n.py`, брендинг Plymouth та інтерфейсу встановлення.
- **VolyaOS 1.2:** завантажувальні знімки Btrfs у GRUB (`/etc/grub.d/42_volya_snapshots`), SMART-моніторинг дисків, `VDM` (`ua.volyaos.DownloadManager`) із перевіркою SHA256/SHA512, ізольований конвеєр збірки Live ISO (`--mock`) та GPG-підписаний репозиторій.
- **VolyaOS 1.3 → 1.3-4 (GNOME Edition):** Fedora Workstation 45 / GNOME Shell 51.1 (Wayland), `Volya Updater`, `Volya Cleaner`, `Volya Notes` (`Super+N`), `Volya Connect` (`GSConnect`), пріоритет `langtable`, `volya-live-geolocale` (21 `glibc-langpack-*`), багатосторінкова стартова сторінка Firefox з автовизначенням мови ОС.
- **VolyaOS 1.4 (`1.4-6.fc45`):** виробничий `Volya Installer` замість Anaconda (з миттєвим перемиканням 8 мов, `evdev.xml` XKB-менеджером, виправленим після-`rsync` монтуванням FAT32 `/boot/efi` та розблокуванням неактивних дисків із попередніми розділами), окремий застосунок `Volya Guardian` із єдиним прокручуванням огляду, виправлення живого перемикання Light/Dark у GNOME Shell 51.1, типова асоціація `.md` для `Volya Notes` і випуск GPG-підписаного репозиторію `1.4-6.fc45`.

---

## English Summary (`1.0 → 1.4`)

### VolyaOS 1.4 Changes (`1.4-6.fc45` RPM Set)
- **Volya Installer (`ua.volyaos.Installer`) Disk Locking, `/boot/efi` Mount Order & Anaconda Replacement:** Standalone production GTK4 / libadwaita 6-step Btrfs installer (`/opt/volya-apps/volya-installer/main.py`, `/usr/local/libexec/volya-installer-helper`, `/usr/bin/liveinst` compatibility wrapper, `org.volyaos.installer.policy`) launched directly from Live Welcome, desktop shortcuts, Dash to Dock, and `Volya Welcome`. Target protection (`detect_block_topology()`) now locks strictly the active Live medium backing device(s), active OS mount/swap backing devices, optical drives (`/dev/sr*`, `rom`), read-only devices, and drives `< 16 GiB`, leaving non-active internal/VM disks with existing partitions or previous OS installs (including `volyaos` / `VOLYA-EFI`) selectable and cleanly unmounted/wiped (`_prepare_erase_target_disk`) upon confirmation. Deploys GPT + 512 MiB FAT32 EFI + `@`/`@home`/`@snapshots` (`compress=zstd:1`) Btrfs layouts, extracts Live SquashFS with `--exclude=/boot/efi` and `--exclude=/boot/efi/*`, mounts FAT32 ESP **after** `rsync -aHAX` finishes (preventing `EOPNOTSUPP (95)` on vfat and passing `-e /boot/efi` to `restorecon`), configures `/etc/fstab` + `kernel-install` + GRUB2, supports on-the-fly 8-language UI switching, `evdev.xml` XKB layout management, and confirmed short/PIN passwords.
- **Immediate Light/Dark Theme Switching Without Reboot:** Removed duplicate per-user extension copies under `/etc/skel/.local/share/gnome-shell/extensions/` that caused duplicate `dash-to-dock` initialization and broke GNOME Shell `Main.loadTheme()` (`Argument file may not be null`) on live theme changes, replaced removed `vertical: true` properties in `volya-quick-panel@volyaos` with `Clutter.Orientation.VERTICAL`, added `~/.config/gtk-3.0/settings.ini` sync to `volya-theme`, and packaged the `volya-theme-sync.service` wants symlink cleanly.
- **Volya Guardian (`ua.volyaos.Guardian`) Unified Overview Scroll:** Standalone GTK4 / libadwaita security posture application (`/opt/volya-apps/volya-guardian/main.py`, `/usr/local/libexec/volya-guardian-helper`, `org.volyaos.guardian.policy`) for SELinux `Enforcing` status, `firewalld` zone switching, listening socket inspection, autostart audit, RPM integrity verification (`verify-integrity` / `rpm -Va`), and protective Btrfs snapshots. Removed nested `Adw.PreferencesPage` from the Security Overview view so the hero banner, metric tiles, quick actions, and footer scroll together inside one `Gtk.ScrolledWindow`.
- **Volya Notes Default Markdown Association:** Registered `volya-notes.desktop` (`ua.volyaos.Notes`) as default handler for `text/markdown` and `text/x-markdown` in `/etc/xdg/mimeapps.list`, `/etc/xdg/gnome-mimeapps.list`, and `/etc/skel/.config/mimeapps.list`.
- **Localization & Base Continuity:** Preserves `langtable` ordering (`uk` #1, `ru_UA.UTF-8` weight `1`), Live GeoIP locale detection (`volya-live-geolocale` + 21 `glibc-langpack-*`), audited `volya_i18n` coverage (`EMPTY_STRINGS=0`), Btrfs + Snapper + GRUB rollback, ZRAM `zstd`, PipeWire, RPM Fusion, and Flathub.

### Series Summary (`1.0 → 1.4`)
- **VolyaOS 1.0:** Fedora Workstation GNOME Wayland base, three-layer Volya Prism styling, Btrfs subvolumes (`@`, `@home`, `@snapshots`, `@var_log`) with Snapper, ZRAM `zstd`, PipeWire, and core GTK4 utilities (`Welcome`, `Control Center`, `Store`, `Snapshots`).
- **VolyaOS 1.1:** Added `org.volyaos.System1` (`volyad`), shared `volya_adw.py` styling helpers, 8-language `volya_i18n.py`, and Plymouth branding.
- **VolyaOS 1.2:** Added bootable Btrfs GRUB entries (`42_volya_snapshots`), SMART drive diagnostics, **Volya Download Manager (VDM)**, and isolated `--mock` ISO build + GPG repo pipeline.
- **VolyaOS 1.3-4:** Fedora Workstation 45 / GNOME Shell 51.1 (Wayland), **Volya Updater**, **Volya Cleaner**, **Volya Notes**, **Volya Connect** (`GSConnect`), `langtable` ranking, and `volya-live-geolocale`.
- **VolyaOS 1.4 (`1.4-6.fc45`):** Standalone production **Volya Installer** replacing Anaconda (live 8-language UI switch, XKB `evdev.xml` manager, PIN dialog, post-`rsync` FAT32 `/boot/efi` mount order, selectable pre-partitioned internal/VM disks), **Volya Guardian** (with unified Overview scrolling), immediate Light/Dark panel switching without reboot, default `.md` MIME binding for **Volya Notes**, and `1.4-6.fc45` GPG-signed RPM packages.
