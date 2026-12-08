# VolyaOS 1.4 (GNOME Edition)

Настільний дистрибутив Linux на базі **Fedora Workstation 45** та **GNOME Shell 51.1 (Wayland)** для `x86_64` (гібридний UEFI + Legacy BIOS Live ISO).

- **Сайт:** https://bartonmiller.github.io/VolyaOS/
- **Репозиторій GitHub:** https://github.com/bartonmiller/VolyaOS
- **Реліз v1.4:** https://github.com/bartonmiller/VolyaOS/releases/tag/v1.4
- **RPM-дзеркало:** https://bartonmiller.github.io/VolyaOS/repo/
- **Датасет Hugging Face:** https://huggingface.co/datasets/bartonmiller/VolyaOS
- **Сторінка файлу ISO:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.4-GNOME-x86_64.iso
- **Пряме завантаження ISO:** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.4-GNOME-x86_64.iso
- **Ліцензія:** [GNU GPL-3.0](LICENSE)
- **Автор і мейнтейнер:** Нанко Тарас (Barton Miller), Telegram: [`@bartonmiller`](https://t.me/bartonmiller)

---

## Огляд (Українська)

VolyaOS 1.4 (GNOME Edition) збирається з чистого середовища `mock` на базі пакунків Fedora Workstation 45 з українською локаллю за замовчуванням (`uk_UA.UTF-8`), оформленням Volya Prism, системою знімків Btrfs і набором власних утиліт на GTK4 / libadwaita (`1.4-6.fc45`).

### Що нового у VolyaOS 1.4 (`1.4-6.fc45`)

- **Volya Installer (`ua.volyaos.Installer`) замість Anaconda:** нативний 6-етапний виробничий встановлювач Btrfs на GTK4 / libadwaita (`@`, `@home`, `@snapshots` із `compress=zstd:1`, GPT + EFI; сумісність `/usr/bin/liveinst`), що миттєво перемикає мову власного інтерфейсу на льоту (8 локалей, `uk_UA.UTF-8` №1), керує розкладками та варіантами XKB із `/usr/share/X11/xkb/rules/evdev.xml` із негайним застосуванням через `org.gnome.desktop.input-sources`, блокує лише активні Live-носії, системні розділи ОС/swap, оптичні приводи, пристрої `ro` та `< 16 GiB` (залишаючи неактивні внутрішні/VM-диски з існуючими розділами доступними для вибору та автоматичного очищення `_prepare_erase_target_disk` після підтвердження), монтує FAT32 `/boot/efi` після `rsync -aHAX` і дозволяє короткі паролі або PIN (`< 8` символів) після підтвердження через `Adw.AlertDialog`.
- **Volya Guardian (`ua.volyaos.Guardian`):** окремий нативний застосунок безпеки GTK4 / libadwaita для моніторингу SELinux (`Enforcing`), керування зонами `firewalld`, огляду відкритих мережевих сокетів, аудиту автозапуску сесії, перевірки цілісності RPM (`verify-integrity` / `rpm -Va`) та захисних знімків Btrfs, із єдиним прокручуванням усієї сторінки «Огляд захисту» в одному `Gtk.ScrolledWindow`.
- **Миттєве перемикання теми Volya Prism без перезавантаження:** прибрано дублювальні розширення з `/etc/skel/.local/share/gnome-shell/extensions/` (що спричиняли збій `Main.loadTheme()` через `dash-to-dock`), оновлено `volya-quick-panel@volyaos` для GNOME Shell 51.1 (`Clutter.Orientation.VERTICAL`) і додано синхронізацію `~/.config/gtk-3.0/settings.ini` у `volya-theme`.
- **Volya Notes — асоціація Markdown за замовчуванням:** `volya-notes.desktop` (`ua.volyaos.Notes`, `Super+N`) призначено типовим обробником `text/markdown` і `text/x-markdown` (`.md`, `.markdown`) у `/etc/xdg/mimeapps.list`, `/etc/xdg/gnome-mimeapps.list` та `/etc/skel/.config/mimeapps.list`.
- **Локалізація та `langtable`:** українська (`uk`) утримує першу позицію у рекомендованих мовах (`ru_UA.UTF-8` збережено з вагою `1`), у Live ISO діє `volya-live-geolocale` (21 `glibc-langpack-*`), а всі 832 ключі `volya_i18n` перевірено під `en_US.UTF-8` і `uk_UA.UTF-8` (`EMPTY_STRINGS=0`).

### Основні компоненти

- **Оформлення Volya Prism:** налаштування GTK4/libadwaita, GTK3 і GNOME Shell (світлий і темний варіанти на базі WhiteSur, іконки Colloid, курсори Bibata-Modern-Ice, шрифти Plus Jakarta Sans і JetBrains Mono), розширення `Blur my Shell` (`sigma=28`, `brightness=0.88`), `Dash to Dock` та `Rounded Window Corners Reborn` (радіус кутів `16px`).
- **Схема Btrfs + Snapper + GRUB:** окремі підтоми `@`, `@home`, `@snapshots` та `@var_log` (`compress=zstd:1`), автоматичні pre/post-знімки під час транзакцій `dnf5`, примусовий знімок `volya-pre-upgrade` перед оновленнями та пункти відкату в меню GRUB (`42_volya_snapshots`).
- **Набір утиліт VolyaSoft (GTK4 / libadwaita, служба `volyad` на D-Bus `org.volyaos.System1`):**
  - `Volya Installer` (`ua.volyaos.Installer`) — виробничий встановлювач Btrfs (`@`, `@home`, `@snapshots`) замість Anaconda з миттєвим перемиканням мов і XKB `evdev.xml`.
  - `Volya Guardian` (`ua.volyaos.Guardian`) — зони `firewalld`, відкриті сокети, автозапуск сесії, аудит RPM (`rpm -Va`), статус SELinux `Enforcing` і захисні знімки.
  - `Volya Control Center` (`ua.volyaos.Control`) — стан системи, налаштування Volya Prism, SMART-стан накопичувачів, профілі живлення та ігрових параметрів.
  - `Volya Quick Panel` (`volya-quick-panel@volyaos`) — розширення верхньої панелі GNOME Shell з ярликами утиліт, перемикачем теми, індикатором оновлень і статусом Volya Connect.
  - `Volya Updater` (`ua.volyaos.Updater`) — інтерфейс оновлення для репозиторію VolyaOS, Fedora `dnf5` і Flatpak зі знімком `volya-pre-upgrade` та оновленням GRUB.
  - `Volya Cleaner & Btrfs Analyzer` (`ua.volyaos.Cleaner`) — аналіз місця на `@`, `@home`, `@snapshots` і очищення кешів `dnf5`, Flatpak, `systemd-journald`, браузерів та старих знімків (GUI та `--batch`).
  - `Volya Notes` (`ua.volyaos.Notes`, `Super+N`) — локальний нотатник Markdown із типовою асоціацією `.md`, попереднім переглядом і копіюванням блоків коду.
  - `VDM` (`ua.volyaos.DownloadManager`) — багатопотоковий менеджер завантажень HTTP Range із перевіркою SHA256/SHA512.
  - Додаткові програми: `Volya Snapshots` (`ua.volyaos.Snapshots`), `Volya Store` (`ua.volyaos.Store`), `Volya Welcome` (`ua.volyaos.Welcome`) та `Volya Connect` (`GSConnect`).
- **Налаштування браузера та системи:** стартова сторінка Firefox замінена на `/usr/share/volyaos/startpage/index.html`, політики у `/etc/firefox/policies/policies.json` прибирають `start.fedoraproject.org` і `fedora-bookmarks`; активовані SELinux (`Enforcing`), ZRAM (`zram-generator`, `zstd`, 100% RAM, `vm.swappiness=180`), `PipeWire + WirePlumber`, RPM Fusion Free/Nonfree та Flathub.

### Завантаження та перевірка контрольної суми SHA256

- **Файл:** `VolyaOS-1.4-GNOME-x86_64.iso`
- **Розмір:** `3,199,135,744` байтів (`2.98 GiB`)
- **SHA256:** `3036a4bff210b57c6c83b7a8f701d129371e6bcac0b36b79e6087e4a3d2ad543`

```bash
mkdir -p ~/Downloads && cd ~/Downloads
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.4-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.4-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.4-GNOME-x86_64.iso.sha256
```

### Запис на USB-накопичувач

1. Через графічний інтерфейс: у **Fedora Media Writer** або **GNOME Disks** виберіть *«Відновити образ диска»* і вкажіть цільовий USB-диск.
2. Через консоль (після перевірки імені пристрою через `lsblk`):

```bash
sudo dd if=VolyaOS-1.4-GNOME-x86_64.iso of=/dev/sdX bs=4M status=progress oflag=sync
```

---

## Overview (English)

VolyaOS 1.4 (GNOME Edition) is a Fedora Workstation 45 derivative running GNOME Shell 51.1 on Wayland (`x86_64`, hybrid UEFI + Legacy BIOS Live ISO), configured with Ukrainian (`uk_UA.UTF-8`) ranked first by default alongside clean multi-language support, the Volya Prism theme, Btrfs rollback integration, and native GTK4 / libadwaita management utilities (`1.4-6.fc45`).

### New in VolyaOS 1.4 (`1.4-6.fc45`)

- **Volya Installer (`ua.volyaos.Installer`) Replacing Anaconda:** Standalone production 6-step GTK4 / libadwaita Btrfs installer (`@`, `@home`, `@snapshots` with `compress=zstd:1`, GPT + EFI; `/usr/bin/liveinst` compatibility wrapper) featuring instant on-the-fly 8-language UI switching (`uk_UA.UTF-8` #1), real `/usr/share/X11/xkb/rules/evdev.xml` layout/variant management with immediate `org.gnome.desktop.input-sources` application, targeted device locking (`detect_block_topology()` locks only active Live media, active OS mounts/swap, optical drives, read-only devices, and drives `< 16 GiB`, leaving non-active internal/VM disks with existing partitions selectable and cleanly wiped via `_prepare_erase_target_disk` on confirmation), post-`rsync` FAT32 `/boot/efi` mount ordering, and confirmed short/PIN password support (`< 8` chars) via `Adw.AlertDialog`.
- **Volya Guardian (`ua.volyaos.Guardian`):** Standalone GTK4 / libadwaita security application for SELinux `Enforcing` verification, `firewalld` zone management, listening socket inspection, autostart review, RPM package integrity checks (`verify-integrity` / `rpm -Va`), and protective Btrfs snapshots, with unified Security Overview scrolling inside a single `Gtk.ScrolledWindow`.
- **Immediate Light/Dark Theme Switching Without Reboot:** Removed shadowed extension copies under `/etc/skel/.local/share/gnome-shell/extensions/` that triggered duplicate `dash-to-dock` initialization and broke `Main.loadTheme()`, updated `volya-quick-panel@volyaos` to `Clutter.Orientation.VERTICAL` for GNOME Shell 51.1, and synchronized `~/.config/gtk-3.0/settings.ini` in `volya-theme`.
- **Volya Notes Default Markdown Binding:** Registered `volya-notes.desktop` (`ua.volyaos.Notes`, `Super+N`) as the default application for `.md` / `.markdown` files (`text/markdown`, `text/x-markdown`) across `/etc/xdg/mimeapps.list`, `/etc/xdg/gnome-mimeapps.list`, and `/etc/skel/.config/mimeapps.list`.
- **Localization & `langtable` Ordering:** Ukrainian (`uk`) ranks #1 in Primary/Recommended languages (`ru_UA.UTF-8` retained at weight `1`), Live sessions include `volya-live-geolocale` and 21 `glibc-langpack-*` packages, and all 832 `volya_i18n` keys pass under `en_US.UTF-8` and `uk_UA.UTF-8` (`EMPTY_STRINGS=0`).

### Included Components

- **Volya Prism Theme:** Custom GTK4/libadwaita, GTK3, and GNOME Shell CSS (WhiteSur Dark/Light variants, Colloid icon theme, Bibata-Modern-Ice cursors, Plus Jakarta Sans and JetBrains Mono fonts), `Blur my Shell` (`sigma=28`, `brightness=0.88`), `Dash to Dock`, and `Rounded Window Corners Reborn` (`16px` radius).
- **Btrfs + Snapper + GRUB Setup:** Subvolumes `@`, `@home`, `@snapshots`, and `@var_log` (`compress=zstd:1`), automatic `libdnf5` pre/post transaction snapshots, mandatory `volya-pre-upgrade` snapshot creation prior to upgrades, and GRUB recovery menu entries (`42_volya_snapshots`).
- **VolyaSoft Utilities (GTK4 / libadwaita + `volyad` D-Bus service `org.volyaos.System1`):**
  - `Volya Installer` (`ua.volyaos.Installer`) — standalone production GPT + EFI + Btrfs installer replacing Anaconda, with live language/XKB switching and PIN confirmation.
  - `Volya Guardian` (`ua.volyaos.Guardian`) — SELinux `Enforcing` monitoring, `firewalld` zones, open listening ports, autostart audit, RPM integrity (`rpm -Va`), and Btrfs snapshots.
  - `Volya Control Center` (`ua.volyaos.Control`) — system metrics, Volya Prism configuration, drive SMART status, power profiles, and gaming options.
  - `Volya Quick Panel` (`volya-quick-panel@volyaos`) — GNOME Shell panel extension providing VolyaSoft shortcuts, Light/Dark mode toggle, update status, and Volya Connect controls.
  - `Volya Updater` (`ua.volyaos.Updater`) — update manager for the VolyaOS RPM repo, Fedora `dnf5`, and Flatpak with `volya-pre-upgrade` snapshots and GRUB updates.
  - `Volya Cleaner & Btrfs Analyzer` (`ua.volyaos.Cleaner`) — subvolume disk usage inspection (`@`, `@home`, `@snapshots`) and cache/snapshot cleanup (GUI and `--batch`).
  - `Volya Notes` (`ua.volyaos.Notes`, `Super+N`) — Markdown scratchpad registered by default for `.md` files, with preview, search, and code block copy.
  - `VDM` (`ua.volyaos.DownloadManager`) — multi-connection HTTP Range download manager with SHA256/SHA512 checksum verification.
  - Additional desktop tools: `Volya Snapshots` (`ua.volyaos.Snapshots`), `Volya Store` (`ua.volyaos.Store`), `Volya Welcome` (`ua.volyaos.Welcome`), and `Volya Connect` (`GSConnect`).
- **Browser and Base Defaults:** Firefox defaults to `/usr/share/volyaos/startpage/index.html` with managed bookmarks in `/etc/firefox/policies/policies.json`, removing `start.fedoraproject.org` and `fedora-bookmarks`; system configuration includes SELinux `Enforcing`, ZRAM (`zram-generator`, `zstd`, 100% RAM, `vm.swappiness=180`), `PipeWire + WirePlumber`, RPM Fusion Free/Nonfree, Flathub, and `volya_i18n` translations for 8 locales (`uk, en, pl, de, fr, es, it, cs`).

### Download and SHA256 Verification

- **ISO Filename:** `VolyaOS-1.4-GNOME-x86_64.iso`
- **Size:** `3,199,135,744` bytes (`2.98 GiB`)
- **SHA256:** `3036a4bff210b57c6c83b7a8f701d129371e6bcac0b36b79e6087e4a3d2ad543`

```bash
mkdir -p ~/Downloads && cd ~/Downloads
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.4-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.4-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.4-GNOME-x86_64.iso.sha256
```

### Build Pipeline (Fedora 45 Host)

```bash
# Run syntax, CSS, UI layout, Firefox policy, and live D-Bus checks
sudo /usr/local/sbin/volya-release-pipeline --verify-only --version 1.4

# Rebuild GPG-signed RPM packages, stage overlay, and build mock Live ISO
sudo /usr/local/sbin/volya-release-pipeline --build-iso --version 1.4
```

### License and Maintainer

- **License:** [GNU General Public License v3.0 (GPL-3.0)](LICENSE)
- **Maintainer:** Nanko Taras (Barton Miller) — Telegram [`@bartonmiller`](https://t.me/bartonmiller)
