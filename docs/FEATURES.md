# Каталог можливостей VolyaOS 1.3 (GNOME Edition) / Features Catalog

> **Реліз / Release:** VolyaOS 1.3 (GNOME Edition) · Fedora Workstation 45 · GNOME Shell 51.1 (Wayland)  
> **Автор і розробник / Author & Developer:** Нанко Тарас (Barton Miller) · Telegram: `@bartonmiller`  
> **Ліцензія / License:** GNU GPL-3.0

---

## 1. Оптична система дизайну Volya Prism / Volya Prism Optical Glass System

- **Тришарова фізика скла (Live Refraction + Layered Density + Fresnel Specular):**
  - **Живе заломлення фону (`Blur my Shell`):** подвійний Dual Kawase blur (`sigma=28`, `brightness=0.88`, `dynamic-opacity=false`, `enable-all=true`, `blur-menus=true`, `corner-radius=16`) для вікон і контекстних меню з винятком лише для повноекранного відео та ігор (`mpv`, `vlc`, `totem`, `showtime`, `celluloid`, `steam`, `gamescope`).
  - **Розділена оптична прозорість:** напівпрозорі бічні панелі (`.sidebar-pane` ~`0.46` Dark / `0.50` Light) у поєднанні з насиченішою матовою робочою областю (`.content-pane` ~`0.76` Dark / `0.80` Light) та прозорим безшовним `headerbar`.
  - **Діагональне френелівське підсвічування граней (`135deg`):** `border-box` і `padding-box` градієнти для карток, сповіщень, меню, діалогів і кнопок-капсул (`.pill`) у світлій та темній темах (`volya-theme`).
  - **Заокруглення кутів (`Rounded Window Corners Reborn`):** апаратне обтинання кутів вікон `16px` (`smoothing: 0.6`) із тонким світловим контуром.
  - **Плавучий скляний док (`Dash to Dock`) і верхня панель:** параболічне збільшення іконок (`WhiteSur` / `Colloid-Light` / `Colloid-Dark`, курсори `Bibata-Modern-Ice`) та дзеркальний контур панелі.
  - **Брендований завантажувач Plymouth та інсталятор Anaconda WebUI:** узгоджені стилі Volya Prism від запуску Live ISO до першого входу.

---

## 2. Нативна екосистема VolyaSoft (GTK4 / libadwaita + `org.volyaos.System1`)

| Застосунок / App | ID / CLI | Призначення / Capabilities |
|---|---|---|
| **Volya Updater** *(NEW 1.3)* | `ua.volyaos.Updater`<br>`/usr/local/bin/volya-updater` | Єдиний центр оновлень `VolyaOS` (`volyaos-local`/remote), `Fedora DNF5` та `Flatpak`. Показує перелік новинок («Що нового в VolyaOS») і автоматично створює обовʼязковий знімок Btrfs `volya-pre-upgrade` + оновлює GRUB перед застосуванням оновлень. |
| **Volya Cleaner & Btrfs Analyzer** *(NEW 1.3)* | `ua.volyaos.Cleaner`<br>`/usr/local/bin/volya-cleaner` | Асинхронний аналізатор простору Btrfs (`btrfs filesystem usage`, `subvolume list`, `du`) для `@`, `@home`, `@snapshots`, кешу `DNF5`, невикористаних Flatpak runtime, журналу `systemd` і кешу браузерів/мініатюр. Прозорий підрахунок вивільнених МБ/ГБ до запуску, розумна обрізка старих знімків і режим `--batch` для фонової служби. |
| **Volya Notes** *(NEW 1.3)* | `ua.volyaos.Notes`<br>`/usr/local/bin/volya-notes` (`Super+N`) | Скляний нотатник у Markdown та бібліотека фрагментів коду (`~/.local/share/volya-notes/`). Миттєвий пошук, автозбереження при наборі, живий перегляд Markdown, підсвічені блоки коду `.volya-code-block` із кнопкою копіювання в один клік. |
| **Volya Control Center** | `ua.volyaos.Control`<br>`/usr/local/bin/volya-control` | Єдиний центр керування системою: паспорт пристрою, швидка кнопка «Перевірити оновлення», апаратна діагностика та SMART-моніторинг дисків, профілі живлення, модуль гігієни й безпеки **Volya Guardian**, швидкі посилання на всі утиліти VolyaSoft. |
| **Volya Snapshots** | `ua.volyaos.Snapshots`<br>`/usr/local/bin/volya-snapshots` | Нативний менеджер Btrfs Snapper: створення/видалення точок відновлення, перегляд змін файлів, відкат системи та синхронізація завантажувальних записів GRUB. |
| **Volya Store** | `ua.volyaos.Store`<br>`/usr/local/bin/volya-store` | Крамниця програм із виокремленим каталогом **VolyaSoft** (включно з `Volya Updater`, `Volya Cleaner`, `Volya Notes`), Flathub та RPM-додатками. |
| **Volya Download Manager** | `ua.volyaos.DownloadManager`<br>`/usr/local/bin/volya-download-manager` | Багатопотоковий HTTP Range прискорювач завантажень із перевіркою SHA256/SHA512. |
| **Volya Welcome** | `ua.volyaos.Welcome`<br>`/usr/local/bin/volya-welcome` | Майстер першого запуску: вибір теми Prism, розкладки клавіатури, налаштування знімків, запуск програм екосистеми та читач документації. |

---

## 3. Швидка панель, мобільна інтеграція та навігація (GNOME 51.1)

- **Volya Quick Panel (`volya-quick-panel@volyaos`):** оновлена панель швидкого доступу VolyaOS 1.3 шириною `392px` з 8 плитками застосунків (у тому числі `Updater`, `Cleaner`, `Notes`), перемикачем теми, швидкою кнопкою **«Перевірити оновлення»** та індикатором **Volya Connect**.
- **Volya Connect (`GSConnect` + Volya Prism):** стилізоване у склі Volya Prism розширення `gnome-shell-extension-gsconnect` з відкритим сервісом брандмауера `gsconnect`, відстеженням підключеного телефона через D-Bus/GSettings та миттєвим переходом до налаштувань/сполучення з Quick Panel.
- **Глобальні комбінації клавіш (`dconf`):**
  - `Super+N` — миттєво відкрити **Volya Notes**;
  - `Super+Ctrl+S` — швидкий Btrfs знімок;
  - `Super+V` — менеджер буфера обміну / швидкі дії;
  - стабільні налаштування `focus-active-notification=@as []` без навʼязливих перехоплень фокуса.

---

## 4. Інженерна база та безпека системи

- **Файлова система Btrfs + Snapper + `grub-btrfs`:** окремі підтоми `@` (`/`), `@home` (`/home`), `@snapshots` (`/.snapshots`) і `@var_log` (`/var/log`), автоматичні `pre`/`post` знімки при транзакціях `DNF5` та оновленнях **Volya Updater**, оновлення меню GRUB через `/etc/grub.d/42_volya_snapshots`.
- **Продуктивність і мультимедіа:** `zram-generator` (`zstd`, 100% RAM, `vm.swappiness=180`), аудіопідсистема низької затримки **PipeWire + WirePlumber**, підключені **RPM Fusion Free / Nonfree** і **Flathub**.
- **Безпека:** **SELinux у режимі `Enforcing`** за замовчуванням, права доступу через `Polkit` (`org.volyaos.updater`, `org.volyaos.cleaner`, `org.volyaos.snapshots`, `org.volyaos.guardian`) без постійного парольного хаосу, ізольована D-Bus служба `volyad` (`org.volyaos.System1`) та підписаний GPG локальний репозиторій `volyaos-local`.
- **Локалізація та типографіка:** українська за замовчуванням (`uk_UA.UTF-8`), гарнітури **Plus Jakarta Sans** (`11pt`) і **JetBrains Mono** (`10.5pt`), згладжування `rgba`, та інтерфейс на 8 мовах (`uk, en, pl, de, fr, es, it, cs`) із переадресацією `ru* → uk`.
