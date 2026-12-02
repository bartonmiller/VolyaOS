# Примітки до релізу VolyaOS 1.3-4 (GNOME Edition) / Release Notes 1.0 → 1.3-4

> **Актуальна версія / Current Version:** `VolyaOS 1.3-4 (GNOME Edition)` · Fedora Workstation 45 · GNOME Shell 51.1 (Wayland)  
> **Автор і розробник / Author & Developer:** Нанко Тарас (Barton Miller) · Telegram: `@bartonmiller`  
> **Ліцензія / License:** GNU GPL-3.0

---

## Ревізія 1.3-4 (збірка 1.3-4.fc45)

- **Чесна багатомовна локалізація та відсутність змішаних інтерфейсів:** прибрано жорстко зашиті українські перевизначення `dconf` (`[system/locale]`), політик Firefox і базових полів `Name=`/`Comment=` у `.desktop`-файлах, щоб встановлення англійською (`en_US.UTF-8`) або іншою підтримуваною мовою давало повністю узгоджений інтерфейс без залишків іншої мови.
- **Пріоритет `langtable`:** українську (`uk`) зафіксовано на першій позиції у списку рекомендованих мов інсталятора Anaconda та `uk_UA.UTF-8` першою для регіону `UA`, при збереженні `ru_UA.UTF-8` із мінімальною вагою (`1`).
- **Live-визначення локалі через GeoIP (`volya-live-geolocale`):** у Live ISO додано `volya-live-geolocale.service` та диспетчерський хук NetworkManager `90-volya-live-geolocale` з 21 мовним пакунком `glibc-langpack-*` для автоматичного підбору мови Live-сесії без впливу на встановлену систему.
- **Перевірка відсутності порожніх рядків i18n (`EMPTY_STRINGS=0`):** оновлено словники `volya_i18n`, діалоги, `.desktop`-файли та розширення GNOME Shell і перевірено рендеринг у `GTK4`/`Adwaita` під `uk_UA.UTF-8` та `en_US.UTF-8`.
- **Оновлений пакетний випуск і стартова сторінка:** усі чотири пакунки (`volyaos-release`, `volyaos-apps`, `volyaos-theme-prism`, `volyaos-gnome-extensions`) зібрано та підписано GPG у ревізії `1.3-4.fc45`; стартова сторінка Firefox переведена на багатосторінковий інтерфейс Volya Prism з автовизначенням мови ОС.

---

## Компоненти серії VolyaOS 1.3 (GNOME Edition)

### 1. Volya Updater — атомарне оновлення системи із захистом Btrfs
- Нативний застосунок на GTK4 / libadwaita (`/opt/volya-apps/volya-updater/main.py`, CLI `volya-updater`, `ua.volyaos.Updater.desktop`).
- Перевіряє оновлення в репозиторії **VolyaOS** (`volyaos-release`, `volyaos-apps`, `volyaos-theme-prism`, `volyaos-gnome-extensions`), пакетному менеджері **Fedora DNF5** та **Flatpak**.
- Перед виконанням системного оновлення через `org.volyaos.System1` (`volyad`) і помічник `volya-updater-helper` створює Btrfs Snapper знімок (`volya-pre-upgrade`) та оновлює меню завантаження GRUB.
- Інтегрований із кнопкою **«Перевірити оновлення»** у **Volya Control Center** та **Volya Quick Panel**.

### 2. Volya Cleaner & Btrfs Disk Analyzer — аналітика диска та очищення
- Нативний аналізатор і засіб очищення (`/opt/volya-apps/volya-cleaner/main.py`, CLI `volya-cleaner`, `ua.volyaos.Cleaner.desktop`).
- Асинхронно аналізує розподіл місця Btrfs (`@`, `@home`, `@snapshots`) та оцінює обсяг кешів `DNF5`, невикористаних Flatpak runtime, журналів `systemd`, кешів браузерів і старих знімків Snapper до виконання операції.
- Підтримує режим `--batch` для регулярного супроводу через службу `volya-cleaner.service`.

### 3. Volya Notes (`Super+N`) — нотатник у Markdown та фрагменти коду
- Локальний нотатник (`/opt/volya-apps/volya-notes/main.py`, CLI `volya-notes`, `ua.volyaos.Notes.desktop`) із бічною панеллю в `~/.local/share/volya-notes/`, миттєвим пошуком, автозбереженням, переглядом Markdown і блоками коду `.volya-code-block` із кнопкою копіювання.
- Глобальна комбінація клавіш `Super+N` налаштована через `dconf`.

### 4. Volya Connect (`GSConnect`) та оновлення оболонки
- Стилізація `gnome-shell-extension-gsconnect` у темі Volya Prism (світла й темна версії) з правилом брандмауера `--service=gsconnect`.
- Індикатор стану підключеного смартфона та швидкий перехід інтегровані в **Volya Quick Panel** (`volya-quick-panel@volyaos`, GNOME Shell `51`/`51.1`).

---

## Історія версій: 1.0 → 1.1 → 1.2 → 1.3-4

- **VolyaOS 1.0:** база Fedora Workstation на GNOME Wayland, оформлення Volya Prism (WhiteSur + оптичні GTK4/GTK3 шари, Blur my Shell Dual Kawase, Dash to Dock, Rounded Window Corners Reborn `16px`), Btrfs (`@`, `@home`, `@snapshots`, `@var_log`) зі Snapper, ZRAM (`zstd`), PipeWire + WirePlumber, RPM Fusion і Flathub, базові утиліти (`Welcome`, `Control Center`, `Store`, `Snapshots`).
- **VolyaOS 1.1:** запуск системної шини D-Bus `volyad` (`org.volyaos.System1`), спільний модуль `shared/volya_adw.py` та багатомовний шар `shared/volya_i18n.py` (8 мов: `uk, en, pl, de, fr, es, it, cs`), брендинг Plymouth та Anaconda WebUI.
- **VolyaOS 1.2:** завантажувальні знімки Btrfs у GRUB (`/etc/grub.d/42_volya_snapshots`), SMART-моніторинг дисків у `Volya Control Center`, модуль `Volya Guardian`, завантажувач `VDM` з перевіркою SHA256/SHA512 та ізольований конвеєр збірки Live ISO (`--mock` + GPG-підписаний репозиторій).
- **VolyaOS 1.3 → 1.3-4 (GNOME Edition):** Fedora Workstation 45 / GNOME Shell 51.1 (Wayland), `Volya Updater`, `Volya Cleaner`, `Volya Notes` (`Super+N`), `Volya Connect` (`GSConnect`), `langtable` з `uk` на першій позиції (`ru_UA.UTF-8` збережено з вагою `1`), Live-сервіс `volya-live-geolocale` (21 `glibc-langpack-*`), чисті двомовні переклади (`EMPTY_STRINGS=0`), оновлена багатосторінкова стартова панель та підписаний комплект пакунків `1.3-4.fc45`.

---

## English Summary (`1.0 → 1.3-4`)

### Build 1.3-4 Changes (`1.3-4.fc45` RPM Set)
- **Clean Multi-Language Install Support:** Removed hardcoded Ukrainian overrides in `dconf`, Firefox policies, and `.desktop` base `Name=`/`Comment=` fields so non-Ukrainian installs (including `en_US.UTF-8`) render consistently without mixed-language UI.
- **`langtable` Ranking:** Placed `uk` first in Anaconda Primary/Recommended languages and `uk_UA.UTF-8` first for territory `UA`, while retaining `ru_UA.UTF-8` at low priority (`weight=1`).
- **Live-Only GeoIP Locale Selection (`volya-live-geolocale`):** Added `volya-live-geolocale.service`, NetworkManager dispatcher `90-volya-live-geolocale`, and 21 `glibc-langpack-*` packages to configure Live session language via GeoIP without overriding Anaconda-installed systems.
- **Zero Empty UI Strings (`EMPTY_STRINGS=0`):** Audited `volya_i18n` dictionaries, GTK4/Adwaita markup rendering, `.desktop` files, and GNOME Shell extensions under both `en_US.UTF-8` and `uk_UA.UTF-8`.
- **RPM Revision `1.3-4.fc45` & Multi-Page Start Hub:** Rebuilt and GPG-signed `volyaos-release`, `volyaos-apps`, `volyaos-theme-prism`, and `volyaos-gnome-extensions` at `1.3-4.fc45`, and updated the offline Volya Prism start page to match OS locale automatically.

### Series Summary (`1.0 → 1.3-4`)
- **VolyaOS 1.0:** Fedora Workstation GNOME Wayland base, three-layer Volya Prism styling (Dual Kawase blur, layered sidebar/content alpha, `135deg` Fresnel borders, `16px` rounded corners), Btrfs subvolumes (`@`, `@home`, `@snapshots`, `@var_log`) with Snapper, ZRAM `zstd`, PipeWire, and core GTK4 utilities (`Welcome`, `Control Center`, `Store`, `Snapshots`).
- **VolyaOS 1.1:** Added `org.volyaos.System1` (`volyad`), shared `volya_adw.py` styling helpers, 8-language `volya_i18n.py` (`uk, en, pl, de, fr, es, it, cs`), and Plymouth + Anaconda WebUI branding.
- **VolyaOS 1.2:** Added bootable Btrfs GRUB recovery entries (`42_volya_snapshots`), SMART drive diagnostics, **Volya Guardian**, **Volya Download Manager (VDM)**, and isolated `--mock` ISO build + GPG repo pipeline.
- **VolyaOS 1.3-4 (Current):** Built on **Fedora Workstation 45 / GNOME Shell 51.1 (Wayland)** with **Volya Updater**, **Volya Cleaner & Btrfs Disk Analyzer**, **Volya Notes** (`Super+N`), **Volya Connect** (`GSConnect`), `langtable` ranking, `volya-live-geolocale`, clean UK/EN parity, and `1.3-4.fc45` GPG-signed RPM packages.
