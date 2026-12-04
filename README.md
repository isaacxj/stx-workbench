<p align="center">
  <img src="docs/img/logo.svg" width="96" height="96" alt="">
</p>

<h1 align="center">STX Workbench</h1>

<p align="center">
  An open-source workbench for Claude Code.<br>
  Keep your skills, run sessions side by side, review every diff.
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-5cc8ff"></a>
  <img alt="Windows with WSL first; macOS and Linux too" src="https://img.shields.io/badge/platform-Windows%20%2B%20WSL%20%7C%20macOS%20%7C%20Linux-5cc8ff">
  <a href="https://github.com/isaacxj/stx-workbench/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/isaacxj/stx-workbench/actions/workflows/ci.yml/badge.svg"></a>
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#skills">Skills</a> ·
  <a href="docs/keys.md">Keys</a> ·
  <a href="docs/configuration.md">Configuration</a> ·
  <a href="docs/remote.md">Remote</a> ·
  <a href="docs/harness.md">What it reads</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

![Four sessions side by side: two Claude Code sessions in different projects, an Ubuntu shell and PowerShell](docs/img/console.png)

STX Workbench is a fork of [Maestro](https://github.com/Nils-Kelley/maestro) by Nils Kelley, set up for a Windows laptop whose
agents run inside WSL, and built around a growing library of skills.

A native app (Rust, Tauri 2). Press `Ctrl+Shift+Space` anywhere and it is there. No telemetry, and nothing listens on the
network unless you turn remote access on. Nothing in a project changes until you save an edit.

## Skills

A skill is a standard operating procedure the agent can follow: a `SKILL.md` that says when to use it and what to do, step by
step. STX Workbench keeps them in one place you can search and edit:

- **Your skills**, for every project: `~/.claude/skills/<name>/SKILL.md` (inside WSL for WSL projects).
- **A project's skills**: `.claude/skills/<name>/SKILL.md` in that repo, kept in git with the code.
- **New skill**: `Ctrl+N` on the Skills tab, for one project or for all of yours. The description is required, because it is
  how the agent decides when to use the skill.
- **One search** across skills, rules, memory, audits and the work log: start typing anywhere.

![The Skills tab: each skill with when to use it, and the selected one open beside the list](docs/img/skills.png)

Claude Code loads skills by itself; STX Workbench has no format of its own. It reads the files Claude Code and `AGENTS.md`
projects already use, from `.claude/` or `.agents/` ([what it reads](docs/harness.md)).

Starting from nothing? STX Workbench offers a [starter harness](starter): an instructions file, one rules file and four skills.
You read every file before it is written, and existing files are never replaced.

| Skill | Does |
| --- | --- |
| `/sop` | Writes a procedure down as a new skill, in the project or for every project: its trigger words, steps, how to tell it worked, and the traps met before |
| `/log` | Records a finished piece of work as one dated entry, with a headline in the instructions file |
| `/rule` | Adds one rule, in one line with its reason, to the rules file that covers that code |
| `/recall` | Answers "why is this like this" from the log before anything is worked out again |

The starter's rules say that a procedure done twice becomes a skill, and that an existing skill is followed before a
procedure is worked out from scratch.

## Rules, memory and the rest of the harness

Search and edit what the agent is given: instructions, rules, memory, hooks and the work log, beside the skills.

The home screen adds up how many characters of rules an edit to each of your busiest files loads, so you find the rules that
no longer fit before they are silently skipped.

![Searching the rules for "station": each rule is one result, with its file and section](docs/img/rules.png)

## Sessions

Type a task, pick a project, and Claude Code starts there. It is the real program in a real terminal, next to your shells.

Each session has a card showing what it is doing and whether it is working, done or waiting for you. When it asks a
question, the answers are buttons on the card. Tile 1, 2, 4 or 6 sessions, or give one a window of its own.

Sessions inside WSL run in `tmux`: they keep running when STX Workbench closes and come back with their scroll-back.
PowerShell and native Windows sessions end with the app.

![The home screen: a line to give a task, a card per session with its last lines, the answers it is waiting for and a reply box](docs/img/home.png)

## Remote access

Your running sessions on your phone or another computer, over your own [Tailscale](https://tailscale.com) network. Off
until you turn it on.

- Every session as a card: working, waiting for you or idle. Answer a question with one tap, or reply without opening it.
- Open a session as its conversation or in detail (every step and its output), see what it has changed in git, and run
  things in a terminal beside it.
- Watch the browser a session drives, live.
- The computer's own screens: every display, or one of them filling the phone. If you allow it, its pointer and keys as
  well.
- Projects: each repo's branch, changed files and commits, with diffs you can read on a phone.
- Notifications when a session finishes or needs you.

To set it up:

1. Install Tailscale on the laptop and the phone, signed in to the same account.
2. On STX Workbench's home screen, under **On your phone**, press **Turn it on**, then **Pair a phone**.
3. Open the address it shows on the phone and type the six digits (or scan the picture), then add the page to the home
   screen.

Only your own Tailscale devices are answered, and only after pairing. A paired device can type into your sessions, so pair
only devices that are yours. What else a device may do is given at the computer, device by device. The details are in
[docs/remote.md](docs/remote.md).

## Git

Branch, changed files with diffs, history, tree. Read only: it never stages, commits or pushes.

![The Git tab: changed files on the left, a diff with old and new line numbers on the right](docs/img/git.png)

## Install

### Windows with WSL (the main setup)

1. **WSL with Ubuntu**, if you do not have it: in PowerShell, `wsl --install -d Ubuntu`, then restart and create your user.
2. **Inside Ubuntu**: `sudo apt install git tmux`, then install [Claude Code](https://docs.claude.com/en/docs/claude-code)
   there and sign in once by running `claude`.
3. **STX Workbench**: download `stx-workbench-windows-x64.zip` from the
   [releases page](https://github.com/isaacxj/stx-workbench/releases), unzip it anywhere, and run `stx-workbench.exe`. Windows 11
   has WebView2 built in; on Windows 10 it comes with Edge.
4. **First run**: give it a project folder, either a Windows path (`D:\projects\my-site`) or one inside WSL
   (`\\wsl.localhost\Ubuntu\home\you\my-site`). It works out that the agent runs in WSL, where Claude Code keeps that
   project's memory, and where your skills are, and shows you before adding anything.

The build is not signed, so Windows may warn about an unknown publisher the first time.

### macOS and Linux

| System | File | Then | Also needs |
| --- | --- | --- | --- |
| macOS, Apple silicon | `stx-workbench-macos-arm64.tar.gz` | `./install.sh`, then `stx-workbench` | `tmux` |
| macOS, Intel | `stx-workbench-macos-x64.tar.gz` | `./install.sh`, then `stx-workbench` | `tmux` |
| Linux, x64 | `stx-workbench-linux-x64.tar.gz` | `./install.sh`, then `stx-workbench` | WebKitGTK 4.1, `tmux` |

To update, type `>` and choose **Check for updates**. STX Workbench never checks on its own unless you turn that on, and it only
takes builds from this repository's releases.

<details>
<summary>Build from source</summary>

With [Rust](https://rustup.rs) installed (on Linux also the libraries in [CONTRIBUTING.md](CONTRIBUTING.md)):

```sh
git clone https://github.com/isaacxj/stx-workbench
cd stx-workbench/src-tauri
cargo build --release
..\tools\install.ps1          # Windows
../tools/install.sh           # macOS, Linux
```

Installing is optional: `target/release/stx-workbench` runs where it is. From inside WSL, `tools/build.sh` builds the Windows
program through the Windows toolchain.

</details>

## Develop

The interface is one file, [`ui/index.html`](ui/index.html), embedded at build time. The Rust side is
[`src-tauri/src/main.rs`](src-tauri/src/main.rs).

```sh
node tools/preview/serve.mjs        # the interface in a browser on invented data: http://localhost:4173/?scene=full
cd src-tauri && cargo test
cd src-tauri && cargo build --release
```

The preview needs neither a build nor a real project. See [CONTRIBUTING.md](CONTRIBUTING.md), including how to bring in
upstream Maestro changes.

## Limits

STX Workbench is at 0.1.

- Windows with WSL is the setup it is built and tried on. macOS and Linux build and pass the tests but have had far less use.
  The macOS build is an unsigned program, not an `.app`. On Linux the global key works under X11, not Wayland.
- Builds and updates are not signed.
- The Console starts Claude Code and shells, not other agents.
- Claude Code does not load `.agents/rules` or `.agents/skills` by itself. The instructions file has to point to them (the
  starter's does).
- Hooks are shown, not edited.
- Seeing and using the computer's screens from a phone is Windows only, and its clicks, typing and touch gestures have not yet
  been tried on a real phone.
- Ship and Checks stay hidden without a [kit script](docs/kit.md).

[Open an issue](https://github.com/isaacxj/stx-workbench/issues) for bugs and ideas. Security reports go through
[SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE). STX Workbench is a fork of [Maestro](https://github.com/Nils-Kelley/maestro) (MIT, © Nils Kelley). The terminal
is [xterm.js](https://xtermjs.org) (MIT, in [`ui/vendor`](ui/vendor)).
