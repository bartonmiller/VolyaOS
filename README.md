# VolyaOS 1.3 (GNOME Edition)

Настільний дистрибутив Linux на базі **Fedora Workstation 45** та **GNOME Shell 51.1 (Wayland)** для `x86_64` (гібридний UEFI + Legacy BIOS Live ISO).

- **Сайт:** https://bartonmiller.github.io/VolyaOS/
- **Репозиторій GitHub:** https://github.com/bartonmiller/VolyaOS
- **Реліз v1.3:** https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3
- **RPM-дзеркало:** https://bartonmiller.github.io/VolyaOS/repo/
- **Датасет Hugging Face:** https://huggingface.co/datasets/bartonmiller/VolyaOS
- **Сторінка файлу ISO:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-GNOME-x86_64.iso
- **Пряме завантаження ISO:** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
- **Ліцензія:** [GNU GPL-3.0](LICENSE)
- **Автор і мейнтейнер:** Нанко Тарас (Barton Miller), Telegram: [`@bartonmiller`](https://t.me/bartonmiller)

---

## Огляд (Українська)

VolyaOS 1.3 (GNOME Edition) збирається з чистого середовища `mock` на базі пакунків Fedora Workstation 45 з українською локаллю за замовчуванням (`uk_UA.UTF-8`), оформленням Volya Prism, системою знімків Btrfs і набором власних утиліт на GTK4 / libadwaita.

### Основні компоненти

- **Оформлення Volya Prism:** налаштування GTK4/libadwaita, GTK3 і GNOME Shell (світлий і темний варіанти на базі WhiteSur, іконки Colloid, курсори Bibata-Modern-Ice, шрифти Plus Jakarta Sans і JetBrains Mono), розширення `Blur my Shell` (`sigma=28`, `brightness=0.88`), `Dash to Dock` та `Rounded Window Corners Reborn` (радіус кутів `16px`).
- **Схема Btrfs + Snapper + GRUB:** окремі підтоми `@`, `@home`, `@snapshots` та `@var_log` (`compress=zstd:1`), автоматичні pre/post-знімки під час транзакцій `dnf5`, примусовий знімок `volya-pre-upgrade` перед оновленнями та пункти відкату в меню GRUB (`42_volya_snapshots`).
- **Набір утиліт VolyaSoft (GTK4 / libadwaita, фонова служба `volyad` на D-Bus `org.volyaos.System1`):**
  - `Volya Control Center` (`ua.volyaos.Control`) — стан системи, налаштування Volya Prism, SMART-стан накопичувачів, профілі живлення та ігрових параметрів.
  - `Volya Quick Panel` (`volya-quick-panel@volyaos`) — розширення верхньої панелі GNOME Shell з ярликами утиліт, перемикачем світлої/темної теми, індикатором оновлень і статусом Volya Connect.
  - `Volya Guardian` (`org.volyaos.guardian`) — перегляд зон `firewalld`, відкритих сокетів, автозапуску сесії та стану SELinux (`Enforcing`).
  - `Volya Updater` (`ua.volyaos.Updater`) — інтерфейс оновлення для репозиторію VolyaOS, Fedora `dnf5` і Flatpak зі створенням знімка `volya-pre-upgrade` та оновленням конфігурації GRUB перед застосуванням змін.
  - `Volya Cleaner & Btrfs Analyzer` (`ua.volyaos.Cleaner`) — аналіз зайнятого місця на підтомах `@`, `@home`, `@snapshots` і очищення кешів `dnf5`, Flatpak, `systemd-journald`, браузерів та старих знімків (інтерактивно або через `--batch`).
  - `Volya Notes` (`ua.volyaos.Notes`, `Super+N`) — локальний нотатник у форматі Markdown із попереднім переглядом, пошуком і копіюванням блоків коду.
  - `VDM` (`ua.volyaos.DownloadManager`) — багатопотоковий менеджер завантажень через HTTP Range із перевіркою хешів SHA256/SHA512.
  - Допоміжні програми та інтеграція: `Volya Snapshots` (`ua.volyaos.Snapshots`), `Volya Store` (`ua.volyaos.Store`), `Volya Welcome` (`ua.volyaos.Welcome`) та `Volya Connect` (`GSConnect`).
- **Налаштування браузера та системи:** стартова сторінка Firefox замінена на локальну `/usr/share/volyaos/startpage/index.html`, політики та закладки у `/etc/firefox/policies/policies.json` прибирають `start.fedoraproject.org` і пакунок `fedora-bookmarks`; активовані SELinux (`Enforcing`), ZRAM (`zram-generator`, `zstd`, 100% RAM, `vm.swappiness=180`), `PipeWire + WirePlumber`, репозиторії RPM Fusion Free/Nonfree та Flathub, а також переклад інтерфейсу утиліт `volya_i18n` для 8 мов (`uk, en, pl, de, fr, es, it, cs`).

### Завантаження та перевірка контрольної суми SHA256

- **Файл:** `VolyaOS-1.3-GNOME-x86_64.iso`
- **Розмір:** `3,220,867,072` байтів (`3.00 GiB`)
- **SHA256:** `62265e1aa553dbc78996bedc3628b2ab20e64451f7edb7ebfcebc26fe1dff2d0`

```bash
mkdir -p ~/Downloads && cd ~/Downloads
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-GNOME-x86_64.iso.sha256
```

### Запис на USB-накопичувач

1. Через графічний інтерфейс: у **Fedora Media Writer** або **GNOME Disks** виберіть *«Відновити образ диска»* і вкажіть цільовий USB-диск.
2. Через консоль (після перевірки імені пристрою через `lsblk`):

```bash
sudo dd if=VolyaOS-1.3-GNOME-x86_64.iso of=/dev/sdX bs=4M status=progress oflag=sync
```

---

## Overview (English)

VolyaOS 1.3 (GNOME Edition) is a Fedora Workstation 45 derivative running GNOME Shell 51.1 on Wayland (`x86_64`, hybrid UEFI + Legacy BIOS Live ISO), configured for Ukrainian (`uk_UA.UTF-8`) by default with the Volya Prism theme, Btrfs rollback integration, and native GTK4 / libadwaita management utilities.

### Included Components

- **Volya Prism Theme:** Custom GTK4/libadwaita, GTK3, and GNOME Shell CSS (WhiteSur Dark/Light variants, Colloid icon theme, Bibata-Modern-Ice cursors, Plus Jakarta Sans and JetBrains Mono fonts), `Blur my Shell` (`sigma=28`, `brightness=0.88`), `Dash to Dock`, and `Rounded Window Corners Reborn` (`16px` radius).
- **Btrfs + Snapper + GRUB Setup:** Subvolumes `@`, `@home`, `@snapshots`, and `@var_log` (`compress=zstd:1`), automatic `libdnf5` pre/post transaction snapshots, mandatory `volya-pre-upgrade` snapshot creation prior to upgrades, and GRUB recovery menu entries (`42_volya_snapshots`).
- **VolyaSoft Utilities (GTK4 / libadwaita + `volyad` D-Bus service `org.volyaos.System1`):**
  - `Volya Control Center` (`ua.volyaos.Control`) — system metrics, Volya Prism configuration, drive SMART status, power profiles, and gaming options.
  - `Volya Quick Panel` (`volya-quick-panel@volyaos`) — GNOME Shell panel extension providing VolyaSoft shortcuts, Light/Dark mode toggle, update status, and Volya Connect controls.
  - `Volya Guardian` (`org.volyaos.guardian`) — interface for `firewalld` zones, open listening ports, session autostart entries, and SELinux (`Enforcing`) state.
  - `Volya Updater` (`ua.volyaos.Updater`) — update manager for the VolyaOS RPM repo, Fedora `dnf5`, and Flatpak that creates a `volya-pre-upgrade` snapshot and refreshes GRUB entries before installing updates.
  - `Volya Cleaner & Btrfs Analyzer` (`ua.volyaos.Cleaner`) — subvolume disk usage breakdown (`@`, `@home`, `@snapshots`) and cache/snapshot cleanup (`dnf5`, Flatpak, `systemd-journald`, browser caches; GUI and `--batch`).
  - `Volya Notes` (`ua.volyaos.Notes`, `Super+N`) — Markdown scratchpad with preview, search, and code block copy.
  - `VDM` (`ua.volyaos.DownloadManager`) — multi-connection HTTP Range download manager with SHA256/SHA512 checksum verification.
  - Additional desktop tools: `Volya Snapshots` (`ua.volyaos.Snapshots`), `Volya Store` (`ua.volyaos.Store`), `Volya Welcome` (`ua.volyaos.Welcome`), and `Volya Connect` (`GSConnect`).
- **Browser and Base Defaults:** Firefox defaults to the local `/usr/share/volyaos/startpage/index.html` start page with managed bookmarks in `/etc/firefox/policies/policies.json`, removing `start.fedoraproject.org` and `fedora-bookmarks`; system configuration includes SELinux `Enforcing`, ZRAM (`zram-generator`, `zstd`, 100% RAM, `vm.swappiness=180`), `PipeWire + WirePlumber`, RPM Fusion Free/Nonfree, Flathub, and `volya_i18n` translations for 8 locales (`uk, en, pl, de, fr, es, it, cs`).

### Download and SHA256 Verification

- **ISO Filename:** `VolyaOS-1.3-GNOME-x86_64.iso`
- **Size:** `3,220,867,072` bytes (`3.00 GiB`)
- **SHA256:** `62265e1aa553dbc78996bedc3628b2ab20e64451f7edb7ebfcebc26fe1dff2d0`

```bash
mkdir -p ~/Downloads && cd ~/Downloads
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-GNOME-x86_64.iso.sha256
```

### Build Pipeline (Fedora 45 Host)

```bash
# Run syntax, CSS, UI layout, Firefox policy, and live D-Bus checks
sudo /usr/local/sbin/volya-release-pipeline --verify-only --version 1.3

# Rebuild GPG-signed RPM packages, stage overlay, and build mock Live ISO
sudo /usr/local/sbin/volya-release-pipeline --build-iso --version 1.3
```

### License and Maintainer

- **License:** [GNU General Public License v3.0 (GPL-3.0)](LICENSE)
- **Maintainer:** Nanko Taras (Barton Miller) — Telegram [`@bartonmiller`](https://t.me/bartonmiller)
