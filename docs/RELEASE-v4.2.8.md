# Glass v4.2.8

Linux support with document sharing between Linux and Windows, plus an expanded math symbol library.

- Math Symbols now includes 269 searchable symbols and editable templates, organized from Algebra 1 through multivariable/vector calculus, differential equations and linear algebra. Greek letters and variants remain available from the Greek-letter picker.
- Native Linux x86-64 `.deb` installer for Ubuntu 22.04+, Linux Mint 21+, and Debian 12+, plus a portable Linux archive. See [Linux setup](LINUX.md).
- Linux uses Python 3, GNU Octave, gnuplot and Ghostscript installed by the package manager; Windows retains its verified bundled runtimes. Notes, graphs, JavaScript coding, Python/MATLAB-compatible notes and PDF export use the same application source.
- Linux and Windows share the same encrypted collaboration protocol, accounts, invitation format, permissions and CRDT document model. The protocol remains compatible with existing Windows v4.2.7 invitations. Concurrent and offline edits merge without converting the document format.
- Linux account sessions and saved invitations use the desktop keyring. Windows uses Windows-protected storage. Plaintext keyring fallback is rejected; unlock GNOME Keyring or KWallet before saving sessions.
- Linux AI helper discovers the Codex CLI on PATH or standard user install locations. Sign in using your own account.
- Updates select a platform-specific verified installer. Downloading streams to disk, checks size and SHA-256, and cleans incomplete downloads. The updater accepts the existing larger Windows installer sizes.

Validation gates publication on Windows and Linux unit tests, installed Linux startup/Python/Octave 3D plotting/PDF checks, live sharing UI checks on both operating systems, and a Windows → Linux → Windows encrypted document round trip preserving math, graphs, concurrent edits and view-only permissions. Cross-platform test fixtures contain synthetic CI documents only.

Linux data stays in the desktop configuration directory, normally `~/.config/Glass`; Windows notes remain under `%APPDATA%\Glass`. Application packages do not include personal notes, accounts or credentials. Copy invitation links or use portable note backups when changing computers; OS-protected credential files are not portable.
