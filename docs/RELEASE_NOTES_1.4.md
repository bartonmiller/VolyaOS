# Примітки до релізу VolyaOS 1.4 (GNOME Edition) / Release Notes 1.0 → 1.4

> **Актуальна версія / Current Version:** `VolyaOS 1.4 (GNOME Edition)` · Build `1.4-5` (`1.4-5.fc45`) · Fedora Workstation 45 · GNOME Shell 51.1 (Wayland)  
> **Автор і розробник / Author & Developer:** Нанко Тарас (Barton Miller) · Telegram: `@bartonmiller`  
> **Ліцензія / License:** GNU GPL-3.0

---

## Ревізія VolyaOS 1.4 (збірка 1.4-5.fc45)

### 1. Volya Installer (`ua.volyaos.Installer`) — єдиний системний встановлювач та виправлення `/boot/efi`
- Нативний 6-етапний графічний встановлювач на GTK4 / libadwaita (`/opt/volya-apps/volya-installer/main.py`, CLI `/usr/bin/volya-installer`, сумісність `/usr/bin/liveinst`, привілейований помічник `/usr/local/libexec/volya-installer-helper`, політика Polkit `org.volyaos.installer.policy`), що повністю замінює Anaconda у Live ISO та викликається напряму з `Volya Welcome` і діалогу першого запуску Live-сесії.
- **Виправлення порядку монтування FAT32 `/boot/efi` у `volya-installer-helper` (`1.4-5.fc45`):** під час `deploying_system` `rsync -aHAX --numeric-ids` розгортає образ на чисту файлову систему Btrfs (`@`, `@home`, `@snapshots`) із виключеннями `--exclude=/boot/efi` та `--exclude=/boot/efi/*`, і лише **після завершення `rsync`** розділ ESP (FAT32) монтується в `/boot/efi`. Це усуває помилку `fsetxattr(".../target/boot/efi", "security.selinux"): Operation not supported (95)` на FAT32; `restorecon -RF -e /boot/efi ...` так само пропускає FAT32 ESP після конфігурації `/etc/fstab`, `kernel-install` / `dracut` та `GRUB2`.
- **Миттєва зміна мови інтерфейсу на льоту:** вибір будь-якої з 8 підтримуваних локалей (`uk_UA.UTF-8` на 1-й позиції, `en_US.UTF-8`, `pl_PL.UTF-8`, `de_DE.UTF-8`, `fr_FR.UTF-8`, `es_ES.UTF-8`, `it_IT.UTF-8`, `cs_CZ.UTF-8`) одразу перекладає всі 6 кроків без перезапуску та оновлює типовий набір розкладок клавіатури.
- **Керування розкладками та варіантами XKB:** каталог `/usr/share/X11/xkb/rules/evdev.xml` із підтримкою регіональних варіантів (`ua+winkeys`, `ca+eng`, `us+intl` тощо), додаванням/перевпорядкуванням/видаленням розкладок, вибором комбінації перемикання (`Alt + Shift`, `Super + Space`, `Ctrl + Shift`, `Caps Lock`) і негайним застосуванням через `org.gnome.desktop.input-sources` у живій сесії, а також записом у `/etc/X11/xorg.conf.d/00-keyboard.conf`, `/etc/vconsole.conf` та `/etc/dconf/db/local.d/03-volyaos-installer-input`.
- **Повноцінна виробнича розмітка Btrfs і захист носіїв:** створює таблицю розділів GPT, розділ EFI (`512 MiB`, FAT32) та корінь Btrfs із підтомами `@`, `@home`, `@snapshots` (`compress=zstd:1`), розгортає образ SquashFS, очищує артефакти Live-сесії (`liveuser`, `livesys`), генерує `/etc/fstab`, initramfs (`kernel-install` / `dracut`) і завантажувач GRUB2 (UEFI та BIOS), блокуючи активні кореневі/EFI диски й Live-носій (код повернення `3`, `ERR_PROTECTED_DEVICE`).
- **Гнучкий ввід пароля/PIN:** дозволяє непусті паролі або PIN-коди коротші за 8 символів із попереднім діалогом підтвердження `Adw.AlertDialog` і явним прапором `weak_password_confirmed`.

### 2. Volya Guardian (`ua.volyaos.Guardian`)
- Виділений нативний застосунок безпеки GTK4 / libadwaita (`/opt/volya-apps/volya-guardian/main.py`, CLI `/usr/bin/volya-guardian`, помічник `/usr/local/libexec/volya-guardian-helper`, політика Polkit `org.volyaos.guardian.policy`).
- Контроль стану SELinux (`Enforcing`), керування зонами `firewalld`, перегляд відкритих мережевих сокетів і портів, аудит автозапуску користувача та системи, перевірка цілісності системних RPM-пакунків (`verify-integrity` / `rpm -Va`) і створення захисних Btrfs-знімків.

### 3. Volya Notes (`ua.volyaos.Notes`, `Super+N`) — асоціація Markdown за замовчуванням
- Реєстрація `volya-notes.desktop` (`ua.volyaos.Notes`) як типової програми для відкриття файлів `text/markdown` і `text/x-markdown` (`.md`, `.markdown`) у файлових менеджерах і CLI через `/etc/xdg/mimeapps.list`, `/etc/xdg/gnome-mimeapps.list` та `/etc/skel/.config/mimeapps.list`.

### 4. Багатомовна інфраструктура та системна база
- **`langtable` та Live GeoIP:** українську (`uk`) зафіксовано №1 у рекомендованих мовах і `uk_UA.UTF-8` №1 для регіону `UA` (`ru_UA.UTF-8` збережено з вагою `1`); у Live-сесії працює `volya-live-geolocale.service`, диспетчер NetworkManager `90-volya-live-geolocale` та 21 пакунок `glibc-langpack-*`.
- **Повний аудит перекладів:** 828 ключів `volya_i18n` перевірено під `en_US.UTF-8` та `uk_UA.UTF-8` (`EMPTY_STRINGS=0`).

---

## Історія версій: 1.0 → 1.3-4 → 1.4

- **VolyaOS 1.0:** база Fedora Workstation на GNOME Wayland, оформлення Volya Prism (WhiteSur Dark/Light, Blur my Shell Dual Kawase `sigma=28`, Dash to Dock, Rounded Window Corners Reborn `16px`), Btrfs (`@`, `@home`, `@snapshots`, `@var_log`) зі Snapper, ZRAM (`zstd`), PipeWire + WirePlumber, RPM Fusion і Flathub, базові утиліти (`Welcome`, `Control Center`, `Store`, `Snapshots`).
- **VolyaOS 1.1:** системна служба D-Bus `volyad` (`org.volyaos.System1`), спільний модуль `shared/volya_adw.py`, 8-мовний `shared/volya_i18n.py`, брендинг Plymouth та інтерфейсу встановлення.
- **VolyaOS 1.2:** завантажувальні знімки Btrfs у GRUB (`/etc/grub.d/42_volya_snapshots`), SMART-моніторинг дисків, `VDM` (`ua.volyaos.DownloadManager`) із перевіркою SHA256/SHA512, ізольований конвеєр збірки Live ISO (`--mock`) та GPG-підписаний репозиторій.
- **VolyaOS 1.3 → 1.3-4 (GNOME Edition):** Fedora Workstation 45 / GNOME Shell 51.1 (Wayland), `Volya Updater`, `Volya Cleaner`, `Volya Notes` (`Super+N`), `Volya Connect` (`GSConnect`), пріоритет `langtable`, `volya-live-geolocale` (21 `glibc-langpack-*`), багатосторінкова стартова сторінка Firefox з автовизначенням мови ОС.
- **VolyaOS 1.4 (1.4-5.fc45):** виробничий `Volya Installer` замість Anaconda (з миттєвим перемиканням 8 мов, `evdev.xml` XKB-менеджером та виправленим після-`rsync` монтуванням FAT32 `/boot/efi`), окремий застосунок `Volya Guardian`, типова асоціація `.md` для `Volya Notes` і випуск GPG-підписаного репозиторію `1.4-5.fc45`.

---

## English Summary (`1.0 → 1.4`)

### VolyaOS 1.4 Changes (`1.4-5.fc45` RPM Set)
- **Volya Installer (`ua.volyaos.Installer`) Replacing Anaconda & `/boot/efi` FAT32 Mount Fix:** Standalone production GTK4 / libadwaita 6-step Btrfs installer (`/opt/volya-apps/volya-installer/main.py`, `/usr/local/libexec/volya-installer-helper`, `/usr/bin/liveinst` compatibility wrapper, `org.volyaos.installer.policy`) launched directly from Live Welcome, desktop shortcuts, Dash to Dock, and `Volya Welcome`. Deploys GPT + 512 MiB FAT32 EFI + `@`/`@home`/`@snapshots` (`compress=zstd:1`) Btrfs layouts, extracts Live SquashFS with `--exclude=/boot/efi` and `--exclude=/boot/efi/*`, mounts the FAT32 ESP **after** `rsync -aHAX` finishes (preventing `fsetxattr(..., "security.selinux")` `EOPNOTSUPP (95)` on vfat and excluding `/boot/efi` during `restorecon -RF -e /boot/efi`), cleans live-session artifacts, configures `/etc/fstab` + `kernel-install` BLS + GRUB2 (UEFI & BIOS), enforces active/live-media protection (`ERR_PROTECTED_DEVICE` exit `3`), supports on-the-fly 8-language UI switching (`uk_UA.UTF-8` ranked #1), real `/usr/share/X11/xkb/rules/evdev.xml` XKB layout/variant management with immediate `org.gnome.desktop.input-sources` application, and confirmed short/PIN passwords (`< 8` chars) via `Adw.AlertDialog`.
- **Volya Guardian (`ua.volyaos.Guardian`):** Standalone GTK4 / libadwaita security posture application (`/opt/volya-apps/volya-guardian/main.py`, `/usr/local/libexec/volya-guardian-helper`, `org.volyaos.guardian.policy`) for SELinux `Enforcing` status, `firewalld` zone switching, listening socket inspection, autostart audit, RPM verification (`verify-integrity` / `rpm -Va`), and protective Btrfs snapshots.
- **Volya Notes Default Markdown Association:** Registered `volya-notes.desktop` (`ua.volyaos.Notes`) as default handler for `text/markdown` and `text/x-markdown` in `/etc/xdg/mimeapps.list`, `/etc/xdg/gnome-mimeapps.list`, and `/etc/skel/.config/mimeapps.list`.
- **Localization & Base Continuity:** Preserves `langtable` ordering (`uk` #1, `ru_UA.UTF-8` weight `1`), Live GeoIP locale detection (`volya-live-geolocale` + 21 `glibc-langpack-*`), audited 828-key `volya_i18n` coverage (`EMPTY_STRINGS=0`), Btrfs + Snapper + GRUB rollback, ZRAM `zstd`, PipeWire, RPM Fusion, and Flathub.

### Series Summary (`1.0 → 1.4`)
- **VolyaOS 1.0:** Fedora Workstation GNOME Wayland base, three-layer Volya Prism styling, Btrfs subvolumes (`@`, `@home`, `@snapshots`, `@var_log`) with Snapper, ZRAM `zstd`, PipeWire, and core GTK4 utilities (`Welcome`, `Control Center`, `Store`, `Snapshots`).
- **VolyaOS 1.1:** Added `org.volyaos.System1` (`volyad`), shared `volya_adw.py` styling helpers, 8-language `volya_i18n.py`, and Plymouth branding.
- **VolyaOS 1.2:** Added bootable Btrfs GRUB entries (`42_volya_snapshots`), SMART drive diagnostics, **Volya Download Manager (VDM)**, and isolated `--mock` ISO build + GPG repo pipeline.
- **VolyaOS 1.3-4:** Fedora Workstation 45 / GNOME Shell 51.1 (Wayland), **Volya Updater**, **Volya Cleaner**, **Volya Notes**, **Volya Connect** (`GSConnect`), `langtable` ranking, and `volya-live-geolocale`.
- **VolyaOS 1.4 (`1.4-5.fc45`):** Added standalone production **Volya Installer** replacing Anaconda (live 8-language UI switch, XKB `evdev.xml` manager, PIN dialog, post-`rsync` FAT32 `/boot/efi` mount order), **Volya Guardian**, default `.md` MIME binding for **Volya Notes**, and `1.4-5.fc45` GPG-signed RPM packages.
