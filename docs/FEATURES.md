# Каталог можливостей VolyaOS 1.4 (GNOME Edition) / Features Catalog

> **Реліз / Release:** VolyaOS 1.4 (GNOME Edition) · Build `1.4-5` (`1.4-5.fc45`) · Fedora Workstation 45 · GNOME Shell 51.1 (Wayland)  
> **Автор і розробник / Author & Developer:** Нанко Тарас (Barton Miller) · Telegram: `@bartonmiller`  
> **Ліцензія / License:** GNU GPL-3.0

---

## 1. Оптична система дизайну Volya Prism / Volya Prism Optical Glass System

- **Тришарова фізика скла (Live Refraction + Layered Density + Fresnel Specular):**
  - **Живе заломлення фону (`Blur my Shell`):** подвійний Dual Kawase blur (`sigma=28`, `brightness=0.88`, `dynamic-opacity=false`, `enable-all=true`, `blur-menus=true`, `corner-radius=16`) для вікон і контекстних меню з винятком для повноекранного відео та ігор (`mpv`, `vlc`, `totem`, `showtime`, `celluloid`, `steam`, `gamescope`).
  - **Розділена оптична щільність:** напівпрозорі бічні панелі (`.sidebar-pane` ~`0.46` Dark / `0.50` Light) у поєднанні з насиченішою матовою робочою областю (`.content-pane` ~`0.76` Dark / `0.80` Light) та прозорим `headerbar`.
  - **Діагональне френелівське підсвічування граней (`135deg`):** `border-box` і `padding-box` градієнти для карток, сповіщень, меню, діалогів і кнопок-капсул (`.pill`) у світлій та темній темах (`volya-theme`).
  - **Заокруглення кутів (`Rounded Window Corners Reborn`):** апаратне обтинання кутів вікон `16px` (`smoothing: 0.6`) зі світловим контуром.
  - **Плавучий скляний док (`Dash to Dock`) і верхня панель:** параболічне збільшення іконок (`WhiteSur` / `Colloid-Light` / `Colloid-Dark`, курсори `Bibata-Modern-Ice`) та дзеркальний контур панелі.
  - **Брендований завантажувач Plymouth та діалог привітання Live ISO:** узгоджені стилі Volya Prism від запуску Live ISO та встановлювача `Volya Installer` до першого входу.

---

## 2. Нативна екосистема VolyaSoft (GTK4 / libadwaita + `org.volyaos.System1`)

| Застосунок / App | ID / CLI | Призначення / Capabilities |
|---|---|---|
| **Volya Installer** | `ua.volyaos.Installer`<br>`/usr/bin/volya-installer` | Повноцінний покроковий встановлювач Btrfs (`@`, `@home`, `@snapshots`, GPT + EFI) замість Anaconda із миттєвою зміною 8 мов інтерфейсу на льоту, реальним менеджером XKB-розкладок (`evdev.xml`), жорстким блокуванням активних системних дисків і підтвердженням коротких паролів/PIN. |
| **Volya Guardian** | `ua.volyaos.Guardian`<br>`/usr/bin/volya-guardian` | Окремий центр безпеки: контроль SELinux `Enforcing`, профілі `firewalld`, відкриті сокети, аудит автозапуску, перевірка цілісності RPM (`verify-integrity`) та захисні знімки Btrfs. |
| **Volya Updater** | `ua.volyaos.Updater`<br>`/usr/local/bin/volya-updater` | Центр оновлень `VolyaOS`, `Fedora DNF5` та `Flatpak`. Показує примітки до релізу й обовʼязково створює знімок Btrfs `volya-pre-upgrade` + оновлює GRUB перед застосуванням оновлень. |
| **Volya Cleaner & Btrfs Analyzer** | `ua.volyaos.Cleaner`<br>`/usr/local/bin/volya-cleaner` | Асинхронний аналізатор простору Btrfs (`@`, `@home`, `@snapshots`), кешу `DNF5`, невикористаних Flatpak runtime, журналу `systemd` і кешу браузерів/мініатюр із режимом `--batch`. |
| **Volya Notes** | `ua.volyaos.Notes`<br>`/usr/bin/volya-notes` (`Super+N`) | Нотатник у Markdown та бібліотека фрагментів коду (`~/.local/share/volya-notes/`). Зареєстрований програмою за замовчуванням для `.md`/`.markdown` (`text/markdown`, `text/x-markdown`). |
| **Volya Control Center** | `ua.volyaos.Control`<br>`/usr/local/bin/volya-control` | Центр керування системою: паспорт пристрою, швидка перевірка оновлень, апаратна діагностика та SMART-моніторинг дисків, профілі живлення, інтеграція з іншими утилітами VolyaSoft. |
| **Volya Snapshots** | `ua.volyaos.Snapshots`<br>`/usr/local/bin/volya-snapshots` | Нативний менеджер Btrfs Snapper: створення/видалення точок відновлення, перегляд змін файлів, відкат системи та синхронізація завантажувальних записів GRUB. |
| **Volya Store** | `ua.volyaos.Store`<br>`/usr/local/bin/volya-store` | Крамниця програм із розділом **VolyaSoft**, каталогом Flathub та RPM-додатками. |
| **Volya Download Manager** | `ua.volyaos.DownloadManager`<br>`/usr/local/bin/volya-download-manager` | Багатопотоковий HTTP Range завантажувач із перевіркою контрольних сум SHA256/SHA512. |
| **Volya Welcome** | `ua.volyaos.Welcome`<br>`/usr/local/bin/volya-welcome` | Помічник першого запуску: вибір теми Prism, розкладки клавіатури, налаштування знімків, запуск програм екосистеми та перегляд документації. |

---

## 3. Швидка панель, інтеграція смартфона та навігація (GNOME 51.1)

- **Volya Quick Panel (`volya-quick-panel@volyaos`):** панель швидкого доступу шириною `392px` з плитками застосунків (`Control Center`, `Updater`, `Cleaner`, `Notes`, `Guardian`, `Snapshots`, `Store`, `VDM`), перемикачем теми, швидкою кнопкою **«Перевірити оновлення»** та індикатором **Volya Connect**.
- **Volya Connect (`GSConnect` + Volya Prism):** стилізоване у склі Volya Prism розширення `gnome-shell-extension-gsconnect` з відкритим сервісом брандмауера `gsconnect`, відстеженням підключеного телефона через D-Bus/GSettings та переходом до сполучення з Quick Panel.
- **Глобальні комбінації клавіш (`dconf`):**
  - `Super+N` — відкрити **Volya Notes**;
  - `Super+Ctrl+S` — швидкий Btrfs знімок;
  - `Super+V` — менеджер буфера обміну;
  - `focus-active-notification=@as []` без примусового перехоплення фокуса.

---

## 4. Інженерна база, локалізація та безпека системи (`1.4-5`)

- **Файлова система Btrfs + Snapper + GRUB:** окремі підтоми `@` (`/`), `@home` (`/home`), `@snapshots` (`/.snapshots`) і `@var_log` (`/var/log`), автоматичні `pre`/`post` знімки при транзакціях `DNF5` та оновленнях **Volya Updater**, оновлення меню GRUB через `/etc/grub.d/42_volya_snapshots`.
- **Продуктивність і мультимедіа:** `zram-generator` (`zstd`, 100% RAM, `vm.swappiness=180`), аудіопідсистема **PipeWire + WirePlumber**, підключені **RPM Fusion Free / Nonfree** та **Flathub**.
- **Безпека:** **SELinux `Enforcing`**, розмежування прав через `Polkit` (`org.volyaos.updater`, `org.volyaos.cleaner`, `org.volyaos.snapshots`, `org.volyaos.guardian`, `org.volyaos.installer`), D-Bus служба `volyad` (`org.volyaos.System1`) та підписаний GPG репозиторій `volyaos-local` (`1.4-5.fc45`).
- **Локалізація та типографіка:** українська за замовчуванням (`uk_UA.UTF-8`) першою у `langtable` (`ru_UA.UTF-8` збережено з низькою вагою `1`), гарнітури **Plus Jakarta Sans** (`11pt`) і **JetBrains Mono** (`10.5pt`), згладжування `rgba`, 21 мовний пакунок `glibc-langpack-*`, Live-визначення локалі через `volya-live-geolocale`, чисте встановлення `en_US.UTF-8` без змішаних перекладів та інтерфейс `volya_i18n` на 8 мовах (`uk, en, pl, de, fr, es, it, cs`, 828 ключів, `EMPTY_STRINGS=0`).
