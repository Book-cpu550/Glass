# Glass on Linux

Glass supports x86-64 Ubuntu 22.04 or newer, Linux Mint 21 or newer, and Debian 12 or newer. The release is built and tested on Ubuntu 22.04; other compatible desktop distributions can use the portable build with the dependencies below. ARM Linux is not included in this release.

## Install

Download the Linux `.deb` and its SHA-256 checksum from the official Glass release. In the download folder, install it with:

```sh
sudo apt install ./Glass-4.2.8-linux-x64.deb
```

Start Glass from your application menu. The package manager installs Python 3, GNU Octave, gnuplot, Ghostscript, fonts and desktop libraries. Windows continues to include its own verified Python and Octave runtimes; Linux uses distribution-maintained packages. Licensed MATLAB/toolboxes are not included.

The portable `.tar.gz` contains the Electron app. It needs the same system dependencies and a working Chromium sandbox. Prefer the `.deb` on Ubuntu/Mint/Debian; do not run Glass as root or disable its sandbox to work around an installation problem.

## Sharing with Windows

Linux and Windows use the same encrypted sharing protocol, document model, accounts and `glass://share/` invitations. Copy an edit or view invitation from Share on either operating system, then paste it into Share → Join a shared document on the other. Concurrent edits, math, graphs, titles and permissions are preserved. A configured internet relay works across networks; local-network sharing requires the owner to stay online and both computers to reach the relay port through their normal firewall configuration.

Sharing invitations and account sessions are protected by your Linux Secret Service/KWallet keyring. Unlock your normal desktop keyring before opening Glass. GNOME Keyring is an installer dependency; existing KWallet desktops can use their normal secret store. Glass does not fall back to saving account secrets in plaintext. Do not copy Windows-protected credential files onto Linux: sign in or paste an invitation on Linux instead. Use portable Glass backups for your own local notes.

## Notes and AI

Linux notes are stored under the desktop configuration directory, normally `~/.config/Glass`. They are separate from application files and are not included in release builds. The AI helper uses an installed, signed-in Codex CLI (`codex login`) available on PATH or in `~/.local/bin`/`~/.npm-global/bin`. It does not include another person's account or credentials.

The updater selects the Linux `.deb` rather than a Windows executable, verifies its published SHA-256 digest, and opens the downloaded installer with the system package handler. If no GUI package handler is installed, use `apt install` on that verified file and restart Glass. Back up notes before changing computers.

## Validation

Release publication is gated on Linux and Windows unit tests, actual installed Linux startup/Python/Octave plotting/PDF checks, live sharing UI tests on both platforms, and a Windows → Linux → Windows encrypted sharing round trip. Cross-platform fixtures contain synthetic CI documents only.
