# VolyaOS 1.3 (GNOME Edition) — Release Announcement Kit

---

## 🇺🇦 Оголошення про реліз (Telegram / GitHub Releases / Спільноти)

🚀 **Вийшла VolyaOS 1.3 (GNOME Edition) — українська настільна ОС на базі Fedora Workstation 45!**

**VolyaOS 1.3** поєднує найсвіжішу платформу **Fedora 45 (GNOME Shell 51.1, Wayland)**, фізично достовірне тришарове оптичне скло **Volya Prism** (`Blur my Shell` Dual Kawase + френель `135°` + кути `16px`), захист оновлень на рівні **Btrfs + Snapper + GRUB** і власну екосистему нативних GTK4/libadwaita-застосунків **VolyaSoft**.

### ✨ Головні новинки версії 1.3:
- 🔄 **Volya Updater (`ua.volyaos.Updater`)** — атомарне оновлення репозиторіїв VolyaOS, Fedora DNF5 і Flatpak із превʼю змін та **обовʼязковим Btrfs-знімком (`volya-pre-upgrade`) + синхронізацією GRUB** перед кожним оновленням.
- 🧹 **Volya Cleaner & Btrfs Analyzer (`ua.volyaos.Cleaner`)** — візуальний аналізатор підтомів Btrfs (`@`, `@home`, `@snapshots`) із підрахунком простору до очищення (DNF5, Flatpak, systemd journal, браузери, старі знімки).
- 📝 **Volya Notes (`Super+N`)** — миттєвий скляний Markdown-нотатник із живим переглядом, пошуком і копіюванням блоків коду в 1 клік.
- 📱 **Volya Connect (`GSConnect`)** — стилізована у Volya Prism бездротова інтеграція зі смартфоном прямо з **Volya Quick Panel**.
- 🌐 **Стартова сторінка Volya Prism та брендинг Firefox** — миттєва офлайн стартова панель зі світлою/темною темою, вибором пошуковика та українськими закладками VolyaOS з коробки (без стандартних заглушок Fedora).
- 🛡 **SELinux Enforcing, ZRAM (`zstd`), PipeWire, RPM Fusion і Flathub** — усе налаштовано одразу після першого запуску.

📦 **Файл образу:** `VolyaOS-1.3-GNOME-x86_64.iso` (`3.00 GiB` / `3,220,867,072` байтів)  
⬇ **Пряме завантаження ISO (Hugging Face):** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso  
📄 **Сторінка файлу та датасет HF:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-GNOME-x86_64.iso · https://huggingface.co/datasets/bartonmiller/VolyaOS  
🔐 **SHA256:** `62265e1aa553dbc78996bedc3628b2ab20e64451f7edb7ebfcebc26fe1dff2d0`  
```bash
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-GNOME-x86_64.iso.sha256
```

🌐 **Сайт:** https://bartonmiller.github.io/VolyaOS/  
📦 **GitHub та реліз `v1.3`:** https://github.com/bartonmiller/VolyaOS · https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3  
📡 **RPM-дзеркало:** https://bartonmiller.github.io/VolyaOS/repo/  
📜 **Ліцензія:** GNU GPL-3.0 (100% вільне програмне забезпечення без прихованої телеметрії)  
👤 **Автор і розробник:** Нанко Тарас (Barton Miller) · Telegram: `@bartonmiller`

---

## 🇬🇧 Release Announcement (GitHub Releases / Linux Communities)

🚀 **VolyaOS 1.3 (GNOME Edition) is now available — built on Fedora Workstation 45 & GNOME Shell 51.1 (Wayland)!**

**VolyaOS 1.3** delivers cohesive three-layer **Volya Prism** optical Liquid Glass (`Dual Kawase` blur, layered sidebar/content translucency, `135deg` Fresnel specular rims, `16px` squircle corners), atomic **Btrfs + Snapper + GRUB** rollback safety, and the native GTK4 / libadwaita **VolyaSoft** suite powered by `org.volyaos.System1` (`volyad`).

### ✨ What's New in 1.3:
- 🔄 **Volya Updater:** Unified VolyaOS / DNF5 / Flatpak updater enforcing mandatory `volya-pre-upgrade` Btrfs Snapper snapshots and GRUB boot menu updates before upgrading.
- 🧹 **Volya Cleaner & Btrfs Disk Analyzer:** Non-blocking subvolume breakdown (`@`, `@home`, `@snapshots`) and reclaimable cache/snapshot cleanup (`DNF5`, `Flatpak`, journal, browser caches).
- 📝 **Volya Notes (`Super+N`):** Frosted-glass Markdown scratchpad with instant search, auto-save, live preview, and 1-click code block copy.
- 📱 **Volya Connect (`GSConnect`):** Pre-styled smartphone integration directly inside **Volya Quick Panel**.
- 🌐 **Volya Prism Browser Start Page & Policies:** Instant offline start page with Light/Dark glass toggle, search engine selector, and curated VolyaOS bookmarks replacing stock Fedora defaults.
- 🛡 **Hardened Workstation Base:** **SELinux Enforcing**, **ZRAM (`zstd`)**, **PipeWire + WirePlumber**, **RPM Fusion Free/Nonfree**, **Flathub**, and `Plus Jakarta Sans` + `JetBrains Mono` typography.

📦 **ISO Artifact:** `VolyaOS-1.3-GNOME-x86_64.iso` (`3.00 GiB` / `3,220,867,072` bytes)  
⬇ **Direct ISO Download (Hugging Face):** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso  
📄 **ISO File Page & HF Dataset:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-GNOME-x86_64.iso · https://huggingface.co/datasets/bartonmiller/VolyaOS  
🔐 **SHA256:** `62265e1aa553dbc78996bedc3628b2ab20e64451f7edb7ebfcebc26fe1dff2d0`  
```bash
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-GNOME-x86_64.iso.sha256
```

🌐 **Website:** https://bartonmiller.github.io/VolyaOS/  
📦 **Repository & Release `v1.3`:** https://github.com/bartonmiller/VolyaOS · https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3  
📡 **RPM Mirror:** https://bartonmiller.github.io/VolyaOS/repo/  
📜 **License:** GNU GPL-3.0 (100% FOSS, zero telemetry)  
👤 **Author & Developer:** Nanko Taras (Barton Miller) · Telegram: [`@bartonmiller`](https://t.me/bartonmiller)
