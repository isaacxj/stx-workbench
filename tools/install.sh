#!/bin/sh
# Put STX Workbench where a program belongs on macOS or Linux: ~/.local/bin/stx-workbench, and on Linux an entry in the applications menu.
# Run it from an unpacked release (the program is beside this file) or from the repository after `cargo build --release`.
set -e
here="$(cd "$(dirname "$0")" && pwd)"
src="$here/stx-workbench"; [ -f "$src" ] || src="$here/../src-tauri/target/release/stx-workbench"
[ -f "$src" ] || { echo "no build found: run cargo build --release in src-tauri first" >&2; exit 1; }
bin="$HOME/.local/bin"; mkdir -p "$bin"
pkill -x stx-workbench 2>/dev/null || true
cp "$src" "$bin/stx-workbench.new" && chmod +x "$bin/stx-workbench.new" && mv -f "$bin/stx-workbench.new" "$bin/stx-workbench"
case "$(uname -s)" in
  Darwin)
    # a program downloaded by a browser is held back until this mark is taken off
    xattr -d com.apple.quarantine "$bin/stx-workbench" 2>/dev/null || true ;;
  *)
    apps="${XDG_DATA_HOME:-$HOME/.local/share}/applications"; mkdir -p "$apps"
    printf '[Desktop Entry]\nType=Application\nName=STX Workbench\nComment=Your agents and their harness, in one place\nExec=%s/stx-workbench\nTerminal=false\nCategories=Development;\n' "$bin" > "$apps/stx-workbench.desktop" ;;
esac
echo "installed to $bin/stx-workbench"
case ":$PATH:" in *":$bin:"*) ;; *) echo "note: $bin is not on your PATH; start it as $bin/stx-workbench" ;; esac
