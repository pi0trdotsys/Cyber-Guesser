<div align="center">

<img src="public/favicon.png" width="96" alt="">

# Cyber Guesser

**A fast quiz for programmers: read a piece of code, say what it does, beat the clock.**

🇬🇧 English · [🇵🇱 Polski](README.pl.md)

[![CI](https://github.com/pi0trdotsys/Cyber-Guesser/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/Cyber-Guesser/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/pi0trdotsys/Cyber-Guesser?include_prereleases)](https://github.com/pi0trdotsys/Cyber-Guesser/releases)
![Android 7+](https://img.shields.io/badge/Android-7%2B-3DDC84?logo=android&logoColor=white)
[![License](https://img.shields.io/github/license/pi0trdotsys/Cyber-Guesser)](LICENSE)

[**Download**](https://github.com/pi0trdotsys/Cyber-Guesser/releases) · [Changelog](CHANGELOG.md) · [Privacy policy](https://pi0trdotsys.github.io/NullPointer-Legal/) · [Report a problem](https://github.com/pi0trdotsys/Cyber-Guesser/issues)

</div>

A game is seven rounds long. Each round shows a short piece of real code and four answers, and you have 30 seconds to pick the right one.
Fast answers and an unbroken run of correct ones score more, and after every question the game explains the answer.

Cyber Guesser is an Android app and also runs in a browser. On the phone it is called **Byte Buster**. The game is in English and
Polish.

## Screenshots

| Start | Question with a hint | Answer explained | End of the game |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/start.png" width="205" alt="Start screen: Decode the code, seven rounds, 30 seconds, best score 1850, the Start button, the language switch and the version number that opens updates"> | <img src="docs/screenshots/question.png" width="205" alt="Round 4 of 7: a hard question about a Python function, an open hint, four answers and 23 seconds left"> | <img src="docs/screenshots/correct.png" width="205" alt="Round 5 of 7: a correct answer about a loop in C highlighted in green, with an explanation below"> | <img src="docs/screenshots/game-over.png" width="205" alt="Complete: a score of 2620 marked as a new best, and the Play again button"> |

## Features

- **More than 130 questions**: JavaScript, TypeScript, Python, C, C++, SQL, Bash, CSS, HTML, Assembly and VHDL, and one each in Go, Kotlin
  and Rust.
- **Short games**: seven random questions, 30 seconds for each.
- **Three levels**: easy, medium and hard questions are mixed, and harder ones are worth more.
- **Speed and streaks count**: every second left and every correct answer in a row adds points, see [How to play](#how-to-play).
- **Hints**: one for every question, for 50 points.
- **An explanation after every answer**: so you learn something from the wrong ones too.
- **Code that reads like in an editor**: line numbers and colours for each language.
- **English and Polish**: the game follows your phone or browser, and you can switch the language on the start screen.
- **Best score and sound setting remembered**: both are kept on your device.
- **Updates from inside the app**: it finds a new version by itself and installs it after you agree, see [Update](#update).

## Getting started

### Install

You need Android 7.0 or newer.

1. Open the [list of releases](https://github.com/pi0trdotsys/Cyber-Guesser/releases) on your phone and download the APK file of the
   newest version. Versions marked *Pre-release* are betas.
2. Open the file. If Android asks, allow your browser to install apps.

To play in a browser instead, run the game [from source](#build-from-source).

### Update

From version 1.1.0 the app updates itself. When you open it, at most every 6 hours, it asks GitHub for new versions. It offers an update on
the start screen, never during a game, with a list of everything that has changed since your version, and installs it after you tap
**Update**. Your best score stays.

About once a day it also checks in the background, even if you never open it, and sends one notification per version, with the list of
changes and an **Update** button. A switch in the updates section turns the notifications off.

The version number under the Start button opens the updates and the history of changes. The 0.1.0 beta cannot update itself, so install the
next version by hand once.

### Build from source

In a browser, with [Node.js](https://nodejs.org):

```bash
git clone https://github.com/pi0trdotsys/Cyber-Guesser.git
cd Cyber-Guesser
npm install
npm run dev    # http://localhost:8080
```

The Android app also needs JDK 21 and the Android SDK:

```bash
npm run build:mobile
npx cap sync android
cd android
export JAVA_HOME=$(/usr/libexec/java_home -v 21)    # macOS, when JDK 21 is not the default
./gradlew assembleDebug
```

The APK is written to `android/app/build/outputs/apk/debug/`.

## How to play

A correct answer gives

```
(100 + 5 × seconds left + 25 × correct answers in a row before it) × level
```

where the level is 1 for easy, 1.5 for medium and 2 for hard questions. A wrong answer, or running out of time, gives nothing and ends the
streak. A hint costs 50 points, but the score never drops below zero.

In a browser the whole game works from the keyboard:

| Key | What it does |
|---|---|
| `1` to `4` | choose an answer |
| `H` | show the hint |
| `Enter` or `Space` | start, or go to the next question |
| `R` | start again |
| `M` | sound on or off |
| `Esc` | leave the game |

## Privacy

Cyber Guesser runs on your device and has no accounts, ads or analytics. Your best score and settings are never sent anywhere. The
[privacy policy](https://pi0trdotsys.github.io/NullPointer-Legal/) names two services that the app may contact:

- **GitHub**, for updates: when you open the app, at most every 6 hours, and about once a day in the background, it asks for the list of published versions. It downloads a new
  one only after you agree.
- **Google Fonts**, for two typefaces, JetBrains Mono and Orbitron. The current builds leave this request out and use the fonts of your
  device.

As with any website, a service that the app contacts sees your IP address. Before the first update Android asks you to allow Byte Buster to
install apps.

## Tech stack

- **Game:** React 19, TypeScript, TanStack Router, Tailwind CSS 4, prism-react-renderer for colouring the code
- **Build:** Vite 8, with a separate configuration for the phone (`vite.config.mobile.ts`)
- **Android app:** Capacitor 8, Java for the updates, Gradle
- **Automation:** GitHub Actions for tests, builds and releases

## Development

```
src/data/snippets.ts            the questions (more in new_snippets.ts)
src/data/snippets.pl.ts         the same questions in Polish
src/lib/i18n.ts                 all other texts in both languages
src/routes/index.tsx            the whole game
src/hooks/use-sound.ts          sounds
src/components/app-update.tsx   update window, Android only (native part: android/…/update/)
src/main.mobile.tsx             entry point of the Android app
android/                        native Android project
```

To add a question, copy an entry in one of the files in [`src/data`](src/data): the code, the question, four answers, the number of the
right one counted from zero, a hint and an explanation. Add the Polish texts to
`src/data/snippets.pl.ts`; `bun test` fails when one is missing.

**Releases.** Raise `versionName` and `versionCode`, add the version to [`CHANGELOG.md`](CHANGELOG.md) and run the
[Release](.github/workflows/release.yml) workflow. It needs the signing key of v0.1.0-beta in the repository's Actions secrets, and stops
when the version has no list of changes or the key is different.

## Project status

Active.

## License

MIT, see [LICENSE](LICENSE). © 2026 Piotr Rosiński.
