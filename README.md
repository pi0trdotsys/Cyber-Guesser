# Cyber Guesser

**Fast-paced coding quiz: read a snippet, predict the result · Szybki quiz programistyczny: przeczytaj kod, przewidź wynik**

[![License](https://img.shields.io/github/license/pi0trdotsys/Cyber-Guesser)](LICENSE)
[![CI](https://github.com/pi0trdotsys/Cyber-Guesser/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/Cyber-Guesser/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

A fast-paced coding quiz game for developers. Read a code snippet, predict what it does, beat the 30-second timer.

Built with React, TypeScript, and Capacitor - runs in the browser and as a native Android app.

## Screenshots

<img width="340" alt="Intro screen" src="https://github.com/user-attachments/assets/f9f53657-254c-4693-a21e-ba954360534e" />
<img width="340" alt="Question screen" src="https://github.com/user-attachments/assets/a325da38-f0ad-4e50-9b81-e12ed8e8be20" />
<img width="340" alt="Correct answer" src="https://github.com/user-attachments/assets/87b25409-6810-4edf-b68b-7e9aeca42789" />
<img width="340" alt="Game over" src="https://github.com/user-attachments/assets/5fbd8fd3-26b5-4d65-b33c-d9cc307c8dfd" />

## Features

Each round shows you a real code snippet. Pick the correct answer before time runs out. Stay on a streak to multiply your score. Use hints if you're stuck - but they cost you 50 points.

- **7 rounds** per session
- **30 seconds** per round
- **3 difficulty levels** - Easy, Medium, Hard
- **120+ questions** across 11 languages
- Languages covered: JavaScript · TypeScript · Python · C · C++ · SQL · Bash · CSS · HTML · Assembly · VHDL
- **Android updates from inside the app** - it finds a new release by itself, lists every change since your version and installs it with one tap

## Tech stack

- React + TypeScript
- Vite - web build
- TanStack Router - routing
- Tailwind CSS - styling
- Capacitor - Android wrapper
- prism-react-renderer - syntax highlighting

## Getting started

The Android APK is attached to the [latest release](https://github.com/pi0trdotsys/Cyber-Guesser/releases/latest). On the phone the app is called **Byte Buster**.

From version 1.1.0 the app updates itself. It checks GitHub for a new release when you open it (at most every 6 hours) and offers it on the start screen, never during a game. The version number under the Start button opens the updates and the change history. All changes are in [`CHANGELOG.md`](CHANGELOG.md).

### Running locally

```bash
npm install
npm run dev
```

### Building for Android

```bash
npm run build:mobile
npx cap sync android
cd android
export JAVA_HOME=$(/usr/libexec/java_home -v 21)
./gradlew assembleDebug
```

To publish a version, raise `versionName` and `versionCode`, add its section to [`CHANGELOG.md`](CHANGELOG.md) and run the [Release](.github/workflows/release.yml) workflow. It needs the signing key of v0.1.0-beta in the repository's Actions secrets and refuses a version without a list of changes or with a different key.

## Project status

Active

## License

MIT - see [LICENSE](LICENSE). © 2026 Piotr Rosiński.
