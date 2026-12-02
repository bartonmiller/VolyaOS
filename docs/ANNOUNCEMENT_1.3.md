# VolyaOS 1.3-4 (GNOME Edition) — Release Notes

## Українська

Вийшла ревізія VolyaOS 1.3-4 (GNOME Edition) на базі Fedora Workstation 45 і GNOME Shell 51.1 (Wayland) для архітектури `x86_64` з оновленим комплектом пакунків `1.3-4.fc45`.

### Зміни у ревізії 1.3-4 та основні компоненти

- **Локалізація без змішаних мов і `langtable`:** прибрано фіксовані українські перевизначення в `dconf` (`[system/locale]`), політиках Firefox і базових полях `Name=`/`Comment=` у `.desktop`-файлах, щоб встановлення англійською (`en_US.UTF-8`) або іншою мовою працювало цілісно; у `langtable` українську (`uk`) поставлено на першу позицію серед рекомендованих мов інсталятора Anaconda, а `ru_UA.UTF-8` збережено з вагою `1`.
- **Live-вибір локалі через GeoIP (`volya-live-geolocale`):** додано `volya-live-geolocale.service`, скрипт NetworkManager `90-volya-live-geolocale` та 21 пакунок `glibc-langpack-*` для автоматичного налаштування локалі в Live-сесії без впливу на встановлену систему.
- **Перевірка порожніх рядків i18n (`EMPTY_STRINGS=0`):** проведено аудит 590 ключів перекладу, рендерингу рядків у `GTK4`/`Adwaita`, `.desktop`-файлів та розширень GNOME Shell під `en_US.UTF-8` та `uk_UA.UTF-8`.
- **Оформлення Volya Prism і оновлений інтерфейс стартпейджу:** CSS-шари GTK4/libadwaita, GTK3 і GNOME Shell (світлий і темний режими), `Blur my Shell` (`sigma=28`, `brightness=0.88`), `Dash to Dock`, `Rounded Window Corners Reborn` (`16px`), а також багатосторінкова стартова панель `/usr/share/volyaos/startpage/index.html` з автовизначенням мови ОС.
- **Volya Control Center і Volya Quick Panel:** синхронізація параметрів теми, SMART-моніторинг дисків, перемикач режимів живлення та ігрових параметрів, панель швидких дій у GNOME Shell.
- **Volya Guardian (`org.volyaos.guardian`):** контроль зон `firewalld`, мережевих портів, автозапуску сесії та стану SELinux (`Enforcing`).
- **Volya Updater (`ua.volyaos.Updater`):** оновлення пакунків VolyaOS (`1.3-4.fc45`), Fedora `dnf5` і Flatpak через службу `volyad` (`org.volyaos.System1`) зі створенням знімка `volya-pre-upgrade` у Btrfs Snapper та оновленням меню GRUB (`42_volya_snapshots`).
- **Volya Cleaner & Btrfs Analyzer (`ua.volyaos.Cleaner`):** розрахунок зайнятого місця у підтомах `@`, `@home`, `@snapshots` та очищення кешів `dnf5`, Flatpak, `systemd-journald`, браузерів і старих знімків (GUI та `--batch`).
- **Volya Notes (`Super+N`), VDM і Volya Connect:** нотатник Markdown з пошуком, багатопотоковий завантажувач HTTP Range з перевіркою SHA256/SHA512 та інтеграція смартфонів через `GSConnect`.
- **Базова конфігурація системи:** керовані закладки Firefox через `/etc/firefox/policies/policies.json` без переходу на `start.fedoraproject.org` і без пакунка `fedora-bookmarks`, SELinux `Enforcing`, ZRAM (`zram-generator`, `zstd`, 100% RAM), `PipeWire + WirePlumber`, репозиторії RPM Fusion Free/Nonfree та Flathub.

### Образ ISO та перевірка цілісності

- **Файл:** `VolyaOS-1.3-4-GNOME-x86_64.iso`
- **Розмір:** `3,224,379,392` байтів (`3.00 GiB`)
- **SHA256:** `3aea47c540595897b83baa99102c157a87723b94a547156c0ba12ca582ddd8d4`
- **Пряме завантаження (Hugging Face):** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-4-GNOME-x86_64.iso
- **Сторінка файлу ISO:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-4-GNOME-x86_64.iso
- **Датасет Hugging Face:** https://huggingface.co/datasets/bartonmiller/VolyaOS

```bash
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-4-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-4-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-4-GNOME-x86_64.iso.sha256
```

- **Сайт:** https://bartonmiller.github.io/VolyaOS/
- **Репозиторій та реліз v1.3-4:** https://github.com/bartonmiller/VolyaOS · https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3-4
- **RPM-дзеркало:** https://bartonmiller.github.io/VolyaOS/repo/
- **Ліцензія:** GNU GPL-3.0
- **Мейнтейнер:** Нанко Тарас (Barton Miller), Telegram: `@bartonmiller`

---

## English

VolyaOS 1.3-4 (GNOME Edition) is built on Fedora Workstation 45 and GNOME Shell 51.1 (Wayland) for `x86_64` (hybrid UEFI + Legacy BIOS Live ISO), packaging the updated `1.3-4.fc45` RPM set.

### Revision 1.3-4 Changes and Core Components

- **Clean Multi-Language Installs & `langtable` Ordering:** Removed hardcoded Ukrainian overrides from `dconf`, Firefox policies, and `.desktop` base `Name=`/`Comment=` entries so English (`en_US.UTF-8`) and other Anaconda installs avoid mixed locales. Configured `langtable` with `uk` #1 in Primary/Recommended languages and `uk_UA.UTF-8` first for territory `UA`, while retaining `ru_UA.UTF-8` at weight `1`.
- **Live-Only GeoIP Locale Selection (`volya-live-geolocale`):** Added `volya-live-geolocale.service`, NetworkManager dispatcher `90-volya-live-geolocale`, and 21 `glibc-langpack-*` packages to select Live session locale automatically without affecting installed systems.
- **Zero Empty UI Strings (`EMPTY_STRINGS=0`):** Audited all 590 translation keys, GTK4/Adwaita markup widgets, `.desktop` files, and GNOME Shell extensions under both `en_US.UTF-8` and `uk_UA.UTF-8`.
- **Volya Prism Theme & Multi-Page Start Hub:** GTK4/libadwaita, GTK3, and GNOME Shell styling (Light and Dark modes), `Blur my Shell` (`sigma=28`, `brightness=0.88`), `Dash to Dock`, `Rounded Window Corners Reborn` (`16px` corner radius), and the multi-page local Firefox start page (`/usr/share/volyaos/startpage/index.html`) with OS-locale auto-detection.
- **Volya Control Center & Volya Quick Panel:** Theme switching, SMART drive diagnostics, power/gaming profile selection, and quick GNOME Shell panel toggles.
- **Volya Guardian (`org.volyaos.guardian`):** Controls for `firewalld` zones, listening sockets, session autostart entries, and SELinux (`Enforcing`) verification.
- **Volya Updater (`ua.volyaos.Updater`):** Unified update manager for VolyaOS RPM packages (`1.3-4.fc45`), Fedora `dnf5`, and Flatpak via the `volyad` D-Bus service (`org.volyaos.System1`), creating a `volya-pre-upgrade` Btrfs Snapper snapshot and refreshing GRUB entries (`42_volya_snapshots`) before applying updates.
- **Volya Cleaner & Btrfs Analyzer (`ua.volyaos.Cleaner`):** Subvolume space usage inspection (`@`, `@home`, `@snapshots`) and cleanup across `dnf5`, Flatpak, `systemd-journald`, browser caches, and old snapshots (GUI and `--batch`).
- **Volya Notes (`Super+N`), VDM, and Volya Connect:** Markdown notes with search and code block copy, multi-connection HTTP Range downloader with SHA256/SHA512 verification, and `GSConnect` desktop-to-phone sync.
- **System Base & Browser Policies:** Managed Firefox bookmarks via `/etc/firefox/policies/policies.json` removing `start.fedoraproject.org` and `fedora-bookmarks`, SELinux `Enforcing`, ZRAM (`zram-generator`, `zstd`, 100% RAM), `PipeWire + WirePlumber`, RPM Fusion Free/Nonfree, and Flathub.

### ISO Artifact and Verification

- **File:** `VolyaOS-1.3-4-GNOME-x86_64.iso`
- **Size:** `3,224,379,392` bytes (`3.00 GiB`)
- **SHA256:** `3aea47c540595897b83baa99102c157a87723b94a547156c0ba12ca582ddd8d4`
- **Direct ISO Download (Hugging Face):** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-4-GNOME-x86_64.iso
- **ISO File Page:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-4-GNOME-x86_64.iso
- **Hugging Face Dataset:** https://huggingface.co/datasets/bartonmiller/VolyaOS

```bash
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-4-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-4-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-4-GNOME-x86_64.iso.sha256
```

- **Website:** https://bartonmiller.github.io/VolyaOS/
- **Repository & Release v1.3-4:** https://github.com/bartonmiller/VolyaOS · https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3-4
- **RPM Mirror:** https://bartonmiller.github.io/VolyaOS/repo/
- **License:** GNU GPL-3.0
- **Maintainer:** Nanko Taras (Barton Miller), Telegram: `@bartonmiller`
