# VolyaOS 1.3 (GNOME Edition) — Volya Prism

![Platform](https://img.shields.io/badge/Base-Fedora%20Workstation%2045-2563eb?style=flat-square)
![Desktop](https://img.shields.io/badge/Desktop-GNOME%2051.1%20Wayland-38bdf8?style=flat-square)
![Design](https://img.shields.io/badge/Design-Volya%20Prism%20Liquid%20Glass-6366f1?style=flat-square)
![Security](https://img.shields.io/badge/SELinux-Enforcing-16a34a?style=flat-square)
![License](https://img.shields.io/badge/License-GNU%20GPL--3.0-0ea5e9?style=flat-square)

> **Автор і розробник / Author & Developer:** Нанко Тарас (Barton Miller) · Telegram: [`@bartonmiller`](https://t.me/bartonmiller)  
> **Сайт проєкту / Website:** [bartonmiller.github.io/VolyaOS](https://bartonmiller.github.io/VolyaOS/) · **Реліз / Release `v1.3`:** [GitHub Release v1.3](https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3)  
> **Завантажити ISO / Download ISO (3.00 GiB):** [Direct ISO Download (Hugging Face)](https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso) · [ISO File Page](https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-GNOME-x86_64.iso) · [HF Dataset](https://huggingface.co/datasets/bartonmiller/VolyaOS)  
> **Репозиторій / Source & RPM Mirror:** [github.com/bartonmiller/VolyaOS](https://github.com/bartonmiller/VolyaOS) · [`repo/`](https://bartonmiller.github.io/VolyaOS/repo/)  
> **Ліцензія / License:** [GNU General Public License v3.0](LICENSE)  
> **Цільова архітектура / Architecture:** `x86_64` (Hybrid UEFI + BIOS Live ISO)

---

## 🇺🇦 Українська

**VolyaOS 1.3 (GNOME Edition)** — українська настільна операційна система на базі **Fedora Workstation 45** та **GNOME Shell 51.1 (Wayland)** із фізично достовірним оптичним склом **Volya Prism**, надійною системою відновлення **Btrfs + Snapper + GRUB**, власною нативною GTK4 / libadwaita екосистемою **VolyaSoft** та готовою українською локалізацією (`uk_UA.UTF-8`, шрифти **Plus Jakarta Sans** і **JetBrains Mono**).

### Ключові архітектурні переваги
- **Тришарове оптичне скло Volya Prism:** живе Dual Kawase розмиття (`Blur my Shell`, `sigma=28`, `brightness=0.88`), розділена щільність бічних панелей (`~0.46`/`0.50`) та робочого простору (`~0.76`/`0.80`), діагональне френелівське підсвічування (`135deg`) та апаратно заокруглені кути `16px` (`Rounded Window Corners Reborn`).
- **Захист оновлень Btrfs + Snapper + GRUB:** окремі підтоми `@`, `@home`, `@snapshots`, `@var_log` із прозорим стисненням `zstd:1`, автоматичні pre/post знімки при транзакціях `DNF5` та примусовий знімок `volya-pre-upgrade` у **Volya Updater** із появою пунктів відкоту в меню **GRUB**.
- **Екосистема VolyaSoft (GTK4 / libadwaita + `org.volyaos.System1`):**
  - **Volya Control Center** (`ua.volyaos.Control`) — телеметрія, студія Volya Prism, SMART-моніторинг, ігровий режим, **Volya Guardian** та швидка перевірка оновлень.
  - **Volya Updater** (`ua.volyaos.Updater`) — атомарний центр оновлень VolyaOS / Fedora DNF5 / Flatpak із обовʼязковим Btrfs-знімком перед оновленням.
  - **Volya Cleaner & Btrfs Analyzer** (`ua.volyaos.Cleaner`) — візуалізація простору `@`, `@home`, `@snapshots` і безпечне очищення кешів/знімків.
  - **Volya Notes** (`ua.volyaos.Notes`, `Super+N`) — скляний Markdown-нотатник із живим переглядом та копіюванням коду.
  - **Volya Snapshots**, **Volya Store**, **Volya Download Manager (VDM)**, **Volya Welcome**, **Volya Quick Panel** та **Volya Connect (GSConnect)**.
- **Оптимізована під щоденну роботу база:** `zram-generator` (`zstd`, 100% RAM, `vm.swappiness=180`), **PipeWire + WirePlumber**, **RPM Fusion Free/Nonfree**, **Flathub**, **SELinux Enforcing** і вбудована стартова сторінка Firefox у стилі **Volya Prism** без сторонніх стартових заглушок.

### Знімки екрана / Screenshots
<!-- Замініть плейсхолдери актуальними скріншотами після фінального тестування у Wayland-сесії -->
| Світла тема (Volya Prism Light) | Темна тема (Volya Prism Dark) |
|---|---|
| `![VolyaOS 1.3 Light Desktop](docs/screenshots/volyaos-1.3-light.png)` | `![VolyaOS 1.3 Dark Desktop](docs/screenshots/volyaos-1.3-dark.png)` |

| Volya Control Center & Quick Panel | Volya Updater & Cleaner |
|---|---|
| `![Volya Control Center](docs/screenshots/volya-control-1.3.png)` | `![Volya Updater & Cleaner](docs/screenshots/volya-updater-cleaner-1.3.png)` |

### Завантаження та перевірка контрольної суми SHA256
- **Пряме завантаження ISO (Hugging Face):** [VolyaOS-1.3-GNOME-x86_64.iso](https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso)
- **Сторінка файлу ISO (Hugging Face):** [VolyaOS-1.3-GNOME-x86_64.iso на Hugging Face](https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-GNOME-x86_64.iso)
- **Датасет Hugging Face та реліз GitHub:** [bartonmiller/VolyaOS (HF)](https://huggingface.co/datasets/bartonmiller/VolyaOS) · [GitHub Release v1.3](https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3)
- **Файл образу:** `VolyaOS-1.3-GNOME-x86_64.iso`
- **Розмір:** `3.00 GiB` (`3,220,867,072` байтів)
- **SHA256:** `62265e1aa553dbc78996bedc3628b2ab20e64451f7edb7ebfcebc26fe1dff2d0`

```bash
mkdir -p ~/Downloads && cd ~/Downloads
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-GNOME-x86_64.iso.sha256
```

### Запис завантажувального Live USB
1. **Графічний спосіб:** відкрийте **Fedora Media Writer** або **Диски (GNOME Disks)** → *«Відновити образ диска»* → оберіть USB-накопичувач.
2. **Через термінал (`dd`):**
```bash
sudo dd if=VolyaOS-1.3-GNOME-x86_64.iso of=/dev/sdX bs=4M status=progress oflag=sync
```
*(Замініть `/dev/sdX` на фактичний пристрій USB-накопичувача з `lsblk`.)*

---

## 🇬🇧 English

**VolyaOS 1.3 (GNOME Edition)** is a Ukrainian-first, 100% Free & Open-Source desktop operating system built on **Fedora Workstation 45** and **GNOME Shell 51.1 (Wayland)**. It brings true three-layer **Volya Prism** optical Liquid Glass, resilient **Btrfs + Snapper + GRUB** rollback protection, and the native GTK4 / libadwaita **VolyaSoft** application suite under **GNU GPL-3.0**.

### Architecture Highlights
- **Volya Prism Optical Liquid Glass:** Dual Kawase background blur (`sigma=28`, `brightness=0.88`), layered sidebar/content translucency (`~0.46`/`0.50` vs `~0.76`/`0.80`), `135deg` Fresnel specular rim borders, and `16px` rounded window corners on native Mutter/Wayland.
- **Btrfs + Snapper + GRUB Resilience:** Subvolumes `@`, `@home`, `@snapshots`, and `@var_log` (`compress=zstd:1`), automatic `DNF5` transaction hooks, mandatory `volya-pre-upgrade` snapshots in **Volya Updater**, and bootable GRUB rollback entries (`42_volya_snapshots`).
- **VolyaSoft Native Suite (powered by `volyad` / `org.volyaos.System1`):** `Volya Control Center`, `Volya Updater`, `Volya Cleaner`, `Volya Notes` (`Super+N`), `Volya Snapshots`, `Volya Store`, `Volya Download Manager (VDM)`, `Volya Welcome`, `Volya Quick Panel`, and `Volya Connect` (`GSConnect`).
- **Turnkey Desktop Stack:** ZRAM (`zstd`, 100% RAM), low-latency **PipeWire + WirePlumber**, **RPM Fusion Free/Nonfree**, **Flathub**, **SELinux Enforcing**, `Plus Jakarta Sans` + `JetBrains Mono` typography, 8-language `volya_i18n` (`uk, en, pl, de, fr, es, it, cs`), and a built-in offline **Volya Prism** Firefox startpage & managed bookmarks.

### Download & SHA256 Verification
- **Direct ISO Download (Hugging Face):** [VolyaOS-1.3-GNOME-x86_64.iso](https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso)
- **ISO File Page (Hugging Face):** [VolyaOS-1.3-GNOME-x86_64.iso on Hugging Face](https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-GNOME-x86_64.iso)
- **Hugging Face Dataset & GitHub Release:** [bartonmiller/VolyaOS (HF)](https://huggingface.co/datasets/bartonmiller/VolyaOS) · [GitHub Release v1.3](https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3)
- **Size:** `3.00 GiB` (`3,220,867,072` bytes)
- **SHA256:** `62265e1aa553dbc78996bedc3628b2ab20e64451f7edb7ebfcebc26fe1dff2d0`

```bash
mkdir -p ~/Downloads && cd ~/Downloads
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-GNOME-x86_64.iso.sha256
```

### Reproducible Build Instructions (On Fedora 45 Host)
VolyaOS 1.3 ships a reproducible release engineering CLI that validates Python/GTK4 CSS/JS/Kickstart, rebuilds & GPG-signs the 4 VolyaOS RPM packages, stages a clean privacy-audited overlay, and builds the hybrid UEFI + BIOS Live ISO inside an isolated `mock` chroot while keeping host SELinux `Enforcing`:

```bash
# 1. Verify syntax, GTK4 CSS, responsive 1366x768 UI, Firefox policies & live D-Bus
sudo /usr/local/sbin/volya-release-pipeline --verify-only --version 1.3

# 2. Rebuild GPG-signed RPMs, build isolated mock ISO, verify SquashFS & export
sudo /usr/local/sbin/volya-release-pipeline --build-iso --version 1.3
```

### Licensing & Credits
- **License:** [GNU General Public License v3.0 (GPL-3.0)](LICENSE)
- **Author & Maintainer:** Nanko Taras (Barton Miller) — [Telegram `@bartonmiller`](https://t.me/bartonmiller) · [Website](https://bartonmiller.github.io/VolyaOS/) · [Hugging Face](https://huggingface.co/datasets/bartonmiller/VolyaOS) · [GitHub](https://github.com/bartonmiller/VolyaOS) · [RPM Mirror](https://bartonmiller.github.io/VolyaOS/repo/)
