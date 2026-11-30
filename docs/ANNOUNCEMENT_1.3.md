# VolyaOS 1.3 (GNOME Edition) — Release Notes

## Українська

Вийшов реліз VolyaOS 1.3 (GNOME Edition) на базі Fedora Workstation 45 і GNOME Shell 51.1 (Wayland) для архітектури `x86_64`.

### Зміни та компоненти у версії 1.3

- **Оформлення Volya Prism:** оновлено CSS-шари GTK4/libadwaita, GTK3 і GNOME Shell (світлий і темний режими), `Blur my Shell` (`sigma=28`, `brightness=0.88`), `Dash to Dock` та `Rounded Window Corners Reborn` (`16px`).
- **Volya Control Center і Volya Quick Panel:** синхронізація параметрів теми, SMART-моніторинг дисків, перемикач режимів живлення та ігрових параметрів, панель швидких дій у GNOME Shell.
- **Volya Guardian (`org.volyaos.guardian`):** контроль зон `firewalld`, мережевих портів, автозапуску сесії та стану SELinux (`Enforcing`).
- **Volya Updater (`ua.volyaos.Updater`):** оновлення пакунків VolyaOS, Fedora `dnf5` і Flatpak через службу `volyad` (`org.volyaos.System1`) зі створенням знімка `volya-pre-upgrade` у Btrfs Snapper та оновленням меню GRUB (`42_volya_snapshots`).
- **Volya Cleaner & Btrfs Analyzer (`ua.volyaos.Cleaner`):** розрахунок зайнятого місця у підтомах `@`, `@home`, `@snapshots` та очищення кешів `dnf5`, Flatpak, `systemd-journald`, браузерів і старих знімків (GUI та `--batch`).
- **Volya Notes (`Super+N`), VDM і Volya Connect:** нотатник Markdown з пошуком, багатопотоковий завантажувач HTTP Range з перевіркою SHA256/SHA512 та інтеграція смартфонів через `GSConnect`.
- **Налаштування Firefox за замовчуванням:** локальна стартова сторінка `/usr/share/volyaos/startpage/index.html` і керовані закладки через `/etc/firefox/policies/policies.json` без переходу на `start.fedoraproject.org` і без пакунка `fedora-bookmarks`.
- **Базова конфігурація системи:** SELinux `Enforcing`, ZRAM (`zram-generator`, `zstd`, 100% RAM), `PipeWire + WirePlumber`, репозиторії RPM Fusion Free/Nonfree та Flathub.

### Образ ISO та перевірка цілісності

- **Файл:** `VolyaOS-1.3-GNOME-x86_64.iso`
- **Розмір:** `3,220,867,072` байтів (`3.00 GiB`)
- **SHA256:** `62265e1aa553dbc78996bedc3628b2ab20e64451f7edb7ebfcebc26fe1dff2d0`
- **Пряме завантаження (Hugging Face):** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
- **Сторінка файлу ISO:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-GNOME-x86_64.iso
- **Датасет Hugging Face:** https://huggingface.co/datasets/bartonmiller/VolyaOS

```bash
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-GNOME-x86_64.iso.sha256
```

- **Сайт:** https://bartonmiller.github.io/VolyaOS/
- **Репозиторій та реліз v1.3:** https://github.com/bartonmiller/VolyaOS · https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3
- **RPM-дзеркало:** https://bartonmiller.github.io/VolyaOS/repo/
- **Ліцензія:** GNU GPL-3.0
- **Мейнтейнер:** Нанко Тарас (Barton Miller), Telegram: `@bartonmiller`

---

## English

VolyaOS 1.3 (GNOME Edition) is built on Fedora Workstation 45 and GNOME Shell 51.1 (Wayland) for `x86_64` (hybrid UEFI + Legacy BIOS Live ISO).

### Changes and Included Components

- **Volya Prism Theme:** Updated GTK4/libadwaita, GTK3, and GNOME Shell styling (Light and Dark modes), configured with `Blur my Shell` (`sigma=28`, `brightness=0.88`), `Dash to Dock`, and `Rounded Window Corners Reborn` (`16px` corner radius).
- **Volya Control Center & Volya Quick Panel:** Theme switching, SMART drive diagnostics, power/gaming profile selection, and quick GNOME Shell panel toggles.
- **Volya Guardian (`org.volyaos.guardian`):** Controls for `firewalld` zones, listening sockets, session autostart entries, and SELinux (`Enforcing`) verification.
- **Volya Updater (`ua.volyaos.Updater`):** Unified update manager for VolyaOS RPM packages, Fedora `dnf5`, and Flatpak via the `volyad` D-Bus service (`org.volyaos.System1`), creating a `volya-pre-upgrade` Btrfs Snapper snapshot and refreshing GRUB entries (`42_volya_snapshots`) before applying updates.
- **Volya Cleaner & Btrfs Analyzer (`ua.volyaos.Cleaner`):** Subvolume space usage inspection (`@`, `@home`, `@snapshots`) and cleanup across `dnf5`, Flatpak, `systemd-journald`, browser caches, and old snapshots (GUI and `--batch`).
- **Volya Notes (`Super+N`), VDM, and Volya Connect:** Markdown notes with search and code block copy, multi-connection HTTP Range downloader with SHA256/SHA512 verification, and `GSConnect` desktop-to-phone sync.
- **Firefox Defaults:** Custom local start page at `/usr/share/volyaos/startpage/index.html` and managed bookmarks via `/etc/firefox/policies/policies.json`, removing `start.fedoraproject.org` and `fedora-bookmarks`.
- **Base Configuration:** SELinux `Enforcing`, ZRAM (`zram-generator`, `zstd`, 100% RAM), `PipeWire + WirePlumber`, RPM Fusion Free/Nonfree, and Flathub.

### ISO Artifact and Verification

- **File:** `VolyaOS-1.3-GNOME-x86_64.iso`
- **Size:** `3,220,867,072` bytes (`3.00 GiB`)
- **SHA256:** `62265e1aa553dbc78996bedc3628b2ab20e64451f7edb7ebfcebc26fe1dff2d0`
- **Direct ISO Download (Hugging Face):** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
- **ISO File Page:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.3-GNOME-x86_64.iso
- **Hugging Face Dataset:** https://huggingface.co/datasets/bartonmiller/VolyaOS

```bash
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.3-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.3-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.3-GNOME-x86_64.iso.sha256
```

- **Website:** https://bartonmiller.github.io/VolyaOS/
- **Repository & Release v1.3:** https://github.com/bartonmiller/VolyaOS · https://github.com/bartonmiller/VolyaOS/releases/tag/v1.3
- **RPM Mirror:** https://bartonmiller.github.io/VolyaOS/repo/
- **License:** GNU GPL-3.0
- **Maintainer:** Nanko Taras (Barton Miller), Telegram: [`@bartonmiller`](https://t.me/bartonmiller)
