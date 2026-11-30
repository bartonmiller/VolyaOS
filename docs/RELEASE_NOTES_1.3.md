# Примітки до релізу VolyaOS 1.3 (GNOME Edition) / Release Notes 1.0 → 1.3

> **Актуальна версія / Current Version:** `VolyaOS 1.3 (GNOME Edition)` · Fedora Workstation 45 · GNOME Shell 51.1 (Wayland)  
> **Автор і розробник / Author & Developer:** Нанко Тарас (Barton Miller) · Telegram: `@bartonmiller`  
> **Ліцензія / License:** GNU GPL-3.0

---

## 🚀 Що нового у VolyaOS 1.3 (GNOME Edition)

### 1. **Volya Updater** — атомарне оновлення системи з автоматичним захистом Btrfs
- Новий нативний GTK4 / libadwaita застосунок (`/opt/volya-apps/volya-updater/main.py`, CLI `volya-updater`, `ua.volyaos.Updater.desktop`).
- Перевіряє оновлення в репозиторії **VolyaOS** (`volyaos-release`, `volyaos-apps`, `volyaos-theme-prism`, `volyaos-gnome-extensions`), пакетному менеджері **Fedora DNF5** та **Flatpak**.
- Відображає зручний попередній перегляд новинок («Що нового в VolyaOS»).
- Перед виконанням системного оновлення через `org.volyaos.System1` (`volyad`) і привілейований помічник `volya-updater-helper` **обовʼязково створює Btrfs Snapper знімок (`volya-pre-upgrade`)** та оновлює меню завантаження GRUB.
- Інтегрований із кнопкою **«Перевірити оновлення»** у **Volya Control Center** та **Volya Quick Panel**.

### 2. **Volya Cleaner & Btrfs Disk Analyzer** — прозора аналітика диска та 1-клікове очищення
- Новий нативний GTK4 / libadwaita аналізатор і засіб очищення (`/opt/volya-apps/volya-cleaner/main.py`, CLI `volya-cleaner`, `ua.volyaos.Cleaner.desktop`).
- Асинхронно аналізує розподіл місця Btrfs (`@` Система, `@home` Дані користувача, `@snapshots` Точки відновлення Snapper) та візуалізує сегменти на Cairo-діаграмі.
- Перед кожною операцією показує точний потенційний виграш місця (кеш `DNF5`, невикористані Flatpak runtime, журнали `systemd`, кеші браузерів і мініатюр, очищення старих знімків Snapper за правилами збереження).
- Підтримує режим `--batch` для регулярного автоматичного супроводу через службу `volya-cleaner.service`.

### 3. **Volya Notes** (`Super+N`) — скляний нотатник у Markdown та палітра фрагментів коду
- Легкий та швидкий GTK4 / libadwaita нотатник (`/opt/volya-apps/volya-notes/main.py`, CLI `volya-notes`, `ua.volyaos.Notes.desktop`).
- Оптичне оформлення **Volya Prism** із напівпрозорою бічною панеллю нотаток (`~/.local/share/volya-notes/`), миттєвим пошуком, автозбереженням під час набору тексту, живим переглядом Markdown та блоками коду `.volya-code-block` із кнопкою миттєвого копіювання.
- Глобальна комбінація клавіш **`Super+N`** налаштована з коробки через `dconf`.
- `Volya Updater`, `Volya Cleaner` і `Volya Notes` зареєстровано у вибраному каталозі **VolyaSoft** у **Volya Store** та додано до **Volya Quick Panel**.

### 4. **Volya Connect** (інтеграція смартфона через `GSConnect`) та оновлення оболонки
- Повна стилізація **`gnome-shell-extension-gsconnect`** у фірмовому оптичному склі **Volya Prism** (світла й темна теми).
- Відкритий профіль брандмауера `--service=gsconnect` на рівні образу.
- Додано швидкий перехід і відображення стану підключеного смартфона безпосередньо в **Volya Quick Panel** (`volya-quick-panel@volyaos`, GNOME Shell `50`/`51`/`51.1`).

---

## 📜 Еволюція платформи: `1.0 → 1.1 → 1.2 → 1.3`

### **VolyaOS 1.0** — Народження нативного оптичного скла на Fedora Wayland
- Перший випуск на базі Fedora Workstation з дизайном **Volya Prism** (WhiteSur + оптичні GTK4/GTK3 шари, Dual Kawase Blur my Shell, Dash to Dock, Rounded Window Corners Reborn `16px`).
- Розмітка файлової системи Btrfs (`@`, `@home`, `@snapshots`, `@var_log`) зі Snapper, ZRAM (`zstd`), PipeWire + WirePlumber, RPM Fusion і Flathub.
- Українська мова за замовчуванням (`uk_UA.UTF-8`), гарнітури `Plus Jakarta Sans` і `JetBrains Mono`.
- Базовий набір перших нативних GTK4-застосунків: `Volya Welcome`, `Volya Control Center`, `Volya Store`, `Volya Snapshots`.

### **VolyaOS 1.1** — Інтеграція системної шини `volyad` і багатомовності
- Запуск фонової D-Bus служби **`volyad`** (`org.volyaos.System1`) для асинхронної взаємодії між GUI та привілейованими системними сценаріями через Polkit.
- Уніфікована бібліотека **`shared/volya_adw.py`** (єдині діагональні френелівські межі `135deg`, розділені шари прозорості) та **`shared/volya_i18n.py`** (8 мов: `uk, en, pl, de, fr, es, it, cs` з автоматичною переадресацією `ru* → uk`).
- Поліпшення брендингу Live-сесії, Plymouth та інсталятора Anaconda WebUI.

### **VolyaOS 1.2** — Стійкість завантаження, діагностика та прискорення завантажень
- Завантажувальні Btrfs-знімки безпосередньо у меню **GRUB** (`/etc/grub.d/42_volya_snapshots` та `volya-update-grub-snapshots`) із переглядом стану в **Volya Snapshots 1.2**.
- Розширення `volyad` адаптивною апаратною діагностикою та SMART-моніторингом накопичувачів у **Volya Control Center**.
- Поява модуля системної гігієни й безпеки **Volya Guardian** (`volya-guardian-helper`).
- Запуск нативного багатопотокового завантажувача **Volya Download Manager (VDM)** з перевіркою контрольних сум SHA256/SHA512.
- Підготовка системної документації та відтворюваного пайплайну збірки Live ISO (`--mock` + підписаний GPG локальний репозиторій RPM).

### **VolyaOS 1.3** *(поточний реліз)* — Повний життєвий цикл системи та щоденна продуктивність
- Додано **`Volya Updater`** із примусовими Btrfs pre-upgrade знімками та контролем репозиторіїв VolyaOS/Fedora/Flatpak.
- Додано **`Volya Cleaner & Btrfs Disk Analyzer`** для точного аудиту Btrfs-підтомів та безпечного очищення кешів.
- Додано **`Volya Notes`** (`Super+N`) — скляний нотатник у Markdown із живим переглядом і копіюванням фрагментів коду.
- Додано **`Volya Connect`** (`GSConnect` + **Volya Quick Panel**) для бездротової інтеграції зі смартфоном та оновлено документацію (`WHY_VOLYAOS.md`, `FEATURES.md`, `RELEASE_NOTES_1.3.md`).

---

## 🇬🇧 English Summary (`1.0 → 1.1 → 1.2 → 1.3`)

- **VolyaOS 1.0:** Fedora Workstation GNOME Wayland foundation, **Volya Prism** three-layer optical glass (Dual Kawase blur, layered sidebar/content density, `135deg` Fresnel borders, `16px` squircle corners), Btrfs subvolumes (`@`, `@home`, `@snapshots`, `@var_log`) + Snapper, ZRAM `zstd`, PipeWire, Ukrainian (`uk_UA.UTF-8`, `Plus Jakarta Sans`), and core GTK4/libadwaita apps (`Welcome`, `Control Center`, `Store`, `Snapshots`).
- **VolyaOS 1.1:** Introduced `org.volyaos.System1` (`volyad`), shared `volya_adw.py` optical glass toolkit, 8-language `volya_i18n.py` (`uk, en, pl, de, fr, es, it, cs` with `ru* → uk` redirect), and cohesive Plymouth + Anaconda WebUI branding.
- **VolyaOS 1.2:** Added bootable Btrfs GRUB recovery entries (`42_volya_snapshots`), adaptive hardware & SMART diagnostics in Control Center, **Volya Guardian**, **Volya Download Manager (VDM)** with SHA256/512 verification, and reproducible GPG-signed RPM + Mock Live ISO pipeline.
- **VolyaOS 1.3 (Current):** Fed by **Fedora Workstation 45 / GNOME Shell 51.1 (Wayland)**, adding **Volya Updater** (mandatory `volya-pre-upgrade` Btrfs snapshots + GRUB sync), **Volya Cleaner & Btrfs Disk Analyzer** (non-blocking subvolume/cache breakdown + `--batch`), **Volya Notes** (`Super+N` Markdown & snippet pad with live preview and code copy), **Volya Connect** (`GSConnect` styled in Volya Prism + Quick Panel phone status/pair shortcut), and full `1.3-1.fc45` RPM packaging.
