# VolyaOS 1.4 (GNOME Edition) — Release Notes

## Українська

Вийшов реліз VolyaOS 1.4 (GNOME Edition) на базі Fedora Workstation 45 і GNOME Shell 51.1 (Wayland) для архітектури `x86_64` із підписаним комплектом пакунків `1.4-3.fc45`.

### Зміни у випуску 1.4 та основні компоненти

- **Volya Installer (`ua.volyaos.Installer`, `1.4-3.fc45`):** нативний 6-етапний встановлювач на GTK4 / libadwaita (`/opt/volya-apps/volya-installer/main.py`, `/usr/local/libexec/volya-installer-helper`, політика Polkit `org.volyaos.installer.policy`) із розміткою GPT, EFI (`512 MiB`, FAT32) та Btrfs (`@`, `@home`, `@snapshots`, `compress=zstd:1`), блокуванням Live-носія й активного кореневого диска (`ERR_PROTECTED_DEVICE`, код повернення `3`), режимом симуляції `--dry-run`, миттєвим перемиканням 8 мов інтерфейсу без перезапуску (`uk_UA.UTF-8` на 1-й позиції), менеджером розкладок і варіантів XKB на базі `/usr/share/X11/xkb/rules/evdev.xml` із негайним застосуванням `org.gnome.desktop.input-sources` у живій сесії, а також підтвердженням коротких паролів/PIN (`< 8` символів) через `Adw.AlertDialog`.
- **Volya Guardian (`ua.volyaos.Guardian`):** виділений нативний застосунок безпеки GTK4 / libadwaita (`/opt/volya-apps/volya-guardian/main.py`, `/usr/local/libexec/volya-guardian-helper`, `org.volyaos.guardian.policy`) для контролю статусу SELinux (`Enforcing`), керування зонами `firewalld`, перегляду відкритих мережевих сокетів, аудиту автозапуску сесії, перевірки цілісності RPM (`verify-integrity` / `rpm -Va`) та створення захисних знімків Btrfs.
- **Volya Notes (`ua.volyaos.Notes`, `Super+N`):** нотатник у форматі Markdown зареєстровано як програму за замовчуванням для `.md` і `.markdown` (`text/markdown`, `text/x-markdown`) у `/etc/xdg/mimeapps.list`, `/etc/xdg/gnome-mimeapps.list` та `/etc/skel/.config/mimeapps.list`.
- **Багатомовна локалізація та `langtable`:** українську (`uk`) збережено на 1-й позиції у рекомендованих мовах і `uk_UA.UTF-8` першою для регіону `UA` (`ru_UA.UTF-8` збережено з вагою `1`); у Live ISO працює `volya-live-geolocale.service`, диспетчер `90-volya-live-geolocale` та 21 пакунок `glibc-langpack-*`; перевірено 831 ключ `volya_i18n` під `en_US.UTF-8` і `uk_UA.UTF-8` (`EMPTY_STRINGS=0`).
- **Системна база й утиліти VolyaSoft:** оформлення Volya Prism на GNOME Wayland (`Blur my Shell` `sigma=28`/`brightness=0.88`, `Dash to Dock`, `Rounded Window Corners Reborn` `16px`), `Volya Control Center`, `Volya Quick Panel`, `Volya Updater` (`volya-pre-upgrade` + GRUB), `Volya Cleaner`, `VDM` (`ua.volyaos.DownloadManager`), `Volya Snapshots`, `Volya Store`, `Volya Welcome`, `Volya Connect` (`GSConnect`), SELinux `Enforcing`, ZRAM (`zstd`, 100% RAM), `PipeWire + WirePlumber`, RPM Fusion Free/Nonfree та Flathub.

### Образ ISO та перевірка цілісності

- **Файл:** `VolyaOS-1.4-GNOME-x86_64.iso`
- **Розмір:** `3,224,854,528` байтів (`3.00 GiB`)
- **SHA256:** `b682419850f765b6a99c06c246d1e0b50f7009f19a7eeb2427b91e6e75cee54f`
- **Пряме завантаження (Hugging Face):** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.4-GNOME-x86_64.iso
- **Сторінка файлу ISO:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.4-GNOME-x86_64.iso
- **Датасет Hugging Face:** https://huggingface.co/datasets/bartonmiller/VolyaOS

```bash
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.4-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.4-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.4-GNOME-x86_64.iso.sha256
```

- **Сайт:** https://bartonmiller.github.io/VolyaOS/
- **Репозиторій та реліз v1.4:** https://github.com/bartonmiller/VolyaOS · https://github.com/bartonmiller/VolyaOS/releases/tag/v1.4
- **RPM-дзеркало:** https://bartonmiller.github.io/VolyaOS/repo/
- **Ліцензія:** GNU GPL-3.0
- **Мейнтейнер:** Нанко Тарас (Barton Miller), Telegram: `@bartonmiller`

---

## English

VolyaOS 1.4 (GNOME Edition) is built on Fedora Workstation 45 and GNOME Shell 51.1 (Wayland) for `x86_64` (hybrid UEFI + Legacy BIOS Live ISO), packaging the signed `1.4-3.fc45` RPM set.

### Release 1.4 Highlights and Core Components

- **Volya Installer (`ua.volyaos.Installer`, `1.4-3.fc45`):** Native GTK4 / libadwaita 6-step system installer (`/opt/volya-apps/volya-installer/main.py`, `/usr/local/libexec/volya-installer-helper`, Polkit `org.volyaos.installer.policy`) creating GPT + 512 MiB FAT32 EFI + Btrfs (`@`, `@home`, `@snapshots` with `compress=zstd:1`) layouts, locking live media and active root drives (`ERR_PROTECTED_DEVICE` exit `3`), supporting `--dry-run` simulation, on-the-fly 8-language UI switching without restarting (`uk_UA.UTF-8` ranked #1), real `/usr/share/X11/xkb/rules/evdev.xml` layout/variant management with immediate live `org.gnome.desktop.input-sources` application, and short/PIN password confirmation (`< 8` chars) via `Adw.AlertDialog`.
- **Volya Guardian (`ua.volyaos.Guardian`):** Standalone GTK4 / libadwaita security application (`/opt/volya-apps/volya-guardian/main.py`, `/usr/local/libexec/volya-guardian-helper`, `org.volyaos.guardian.policy`) for SELinux `Enforcing` inspection, `firewalld` zone management, listening port inspection, session autostart review, RPM package integrity checks (`verify-integrity` / `rpm -Va`), and protective Btrfs snapshots.
- **Volya Notes Default Markdown Binding (`ua.volyaos.Notes`, `Super+N`):** Registered as the default handler for `.md` and `.markdown` files (`text/markdown`, `text/x-markdown`) across `/etc/xdg/mimeapps.list`, `/etc/xdg/gnome-mimeapps.list`, and `/etc/skel/.config/mimeapps.list`.
- **Localization & `langtable` Ordering:** Ukrainian (`uk`) ranks #1 in Primary/Recommended languages and `uk_UA.UTF-8` ranks first for `UA` while retaining `ru_UA.UTF-8` at weight `1`. Live sessions run `volya-live-geolocale.service`, NetworkManager dispatcher `90-volya-live-geolocale`, and 21 `glibc-langpack-*` packages. All 831 `volya_i18n` keys pass under `en_US.UTF-8` and `uk_UA.UTF-8` (`EMPTY_STRINGS=0`).
- **Base Platform & VolyaSoft Utilities:** Three-layer Volya Prism styling on GNOME Wayland (`Blur my Shell` `sigma=28`/`brightness=0.88`, `Dash to Dock`, `Rounded Window Corners Reborn` `16px`), `Volya Control Center`, `Volya Quick Panel`, `Volya Updater` (`volya-pre-upgrade` + GRUB), `Volya Cleaner`, `VDM` (`ua.volyaos.DownloadManager`), `Volya Snapshots`, `Volya Store`, `Volya Welcome`, `Volya Connect` (`GSConnect`), SELinux `Enforcing`, ZRAM `zstd` (100% RAM), `PipeWire + WirePlumber`, RPM Fusion Free/Nonfree, and Flathub.

### ISO Artifact and Verification

- **File:** `VolyaOS-1.4-GNOME-x86_64.iso`
- **Size:** `3,224,854,528` bytes (`3.00 GiB`)
- **SHA256:** `b682419850f765b6a99c06c246d1e0b50f7009f19a7eeb2427b91e6e75cee54f`
- **Direct ISO Download (Hugging Face):** https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.4-GNOME-x86_64.iso
- **ISO File Page:** https://huggingface.co/datasets/bartonmiller/VolyaOS/blob/main/VolyaOS-1.4-GNOME-x86_64.iso
- **Hugging Face Dataset:** https://huggingface.co/datasets/bartonmiller/VolyaOS

```bash
curl -fLO https://huggingface.co/datasets/bartonmiller/VolyaOS/resolve/main/VolyaOS-1.4-GNOME-x86_64.iso
curl -fLO https://bartonmiller.github.io/VolyaOS/VolyaOS-1.4-GNOME-x86_64.iso.sha256
sha256sum -c VolyaOS-1.4-GNOME-x86_64.iso.sha256
```

- **Website:** https://bartonmiller.github.io/VolyaOS/
- **Repository & Release v1.4:** https://github.com/bartonmiller/VolyaOS · https://github.com/bartonmiller/VolyaOS/releases/tag/v1.4
- **RPM Mirror:** https://bartonmiller.github.io/VolyaOS/repo/
- **License:** GNU GPL-3.0
- **Maintainer:** Nanko Taras (Barton Miller), Telegram: `@bartonmiller`
