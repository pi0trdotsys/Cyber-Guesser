<div align="center">

<img src="public/favicon.png" width="96" alt="">

# Cyber Guesser

**Szybki quiz dla programistów: przeczytaj kawałek kodu, powiedz, co robi, i zdąż przed czasem.**

[🇬🇧 English](README.md) · 🇵🇱 Polski

[![CI](https://github.com/pi0trdotsys/Cyber-Guesser/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/Cyber-Guesser/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/pi0trdotsys/Cyber-Guesser?include_prereleases)](https://github.com/pi0trdotsys/Cyber-Guesser/releases)
![Android 7+](https://img.shields.io/badge/Android-7%2B-3DDC84?logo=android&logoColor=white)
[![License](https://img.shields.io/github/license/pi0trdotsys/Cyber-Guesser)](LICENSE)

[**Pobierz**](https://github.com/pi0trdotsys/Cyber-Guesser/releases) · [Lista zmian (po angielsku)](CHANGELOG.md) · [Polityka prywatności (po angielsku)](https://pi0trdotsys.github.io/NullPointer-Legal/) · [Zgłoś problem](https://github.com/pi0trdotsys/Cyber-Guesser/issues)

</div>

Gra ma siedem rund. W każdej widzisz krótki kawałek prawdziwego kodu i cztery odpowiedzi, a na wybór właściwej masz 30 sekund. Za szybkość
i za serię poprawnych odpowiedzi dostajesz więcej punktów, a po każdym pytaniu gra wyjaśnia odpowiedź.

Cyber Guesser to aplikacja na Androida, która działa też w przeglądarce. Na telefonie nazywa się **Byte Buster**. Gra jest po polsku
i po angielsku.

## Zrzuty ekranu

| Start | Pytanie z podpowiedzią | Wyjaśnienie odpowiedzi | Koniec gry |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/pl/start.png" width="205" alt="Ekran startowy: Rozszyfruj kod, siedem rund, 30 sekund, rekord 1850, przycisk Start, wybór języka i numer wersji, który otwiera aktualizacje"> | <img src="docs/screenshots/pl/question.png" width="205" alt="Runda 4 z 7: trudne pytanie o funkcję w Pythonie, otwarta podpowiedź, cztery odpowiedzi i 23 sekundy do końca"> | <img src="docs/screenshots/pl/correct.png" width="205" alt="Runda 5 z 7: poprawna odpowiedź na pytanie o pętlę w C podświetlona na zielono, a pod nią wyjaśnienie"> | <img src="docs/screenshots/pl/game-over.png" width="205" alt="Koniec gry: wynik 2620 oznaczony jako nowy rekord i przycisk Zagraj ponownie"> |

## Funkcje

- **Ponad 130 pytań**: JavaScript, TypeScript, Python, C, C++, SQL, Bash, CSS, HTML, asembler i VHDL oraz po jednym z Go, Kotlina i Rusta.
- **Krótkie gry**: siedem losowych pytań, na każde 30 sekund.
- **Trzy poziomy**: pytania łatwe, średnie i trudne są wymieszane, a za trudniejsze jest więcej punktów.
- **Liczą się szybkość i seria**: punkty rosną z każdą pozostałą sekundą i z każdą kolejną poprawną odpowiedzią, zobacz
  [Jak grać](#jak-grać).
- **Podpowiedzi**: jedna do każdego pytania, za 50 punktów.
- **Wyjaśnienie po każdej odpowiedzi**: dzięki temu czegoś uczą także te błędne.
- **Kod jak w edytorze**: z numerami wierszy i kolorami właściwymi dla języka.
- **Po polsku i po angielsku**: język jest taki jak w telefonie lub przeglądarce, a zmienisz go na ekranie startowym.
- **Zapamiętany rekord i ustawienie dźwięku**: oba zostają na Twoim urządzeniu.
- **Aktualizacje z wnętrza aplikacji**: sama znajduje nową wersję i instaluje ją za Twoją zgodą, zobacz [Aktualizacja](#aktualizacja).

## Jak zacząć

### Instalacja

Potrzebny jest Android 7.0 lub nowszy.

1. Otwórz na telefonie [listę wydań](https://github.com/pi0trdotsys/Cyber-Guesser/releases) i pobierz plik APK najnowszej wersji. Wersje
   oznaczone jako *Pre-release* to bety.
2. Otwórz plik. Jeśli Android o to zapyta, pozwól przeglądarce instalować aplikacje.

Aby zagrać w przeglądarce, uruchom grę [ze źródeł](#budowanie-ze-źródeł).

### Aktualizacja

Od wersji 1.1.0 aplikacja aktualizuje się sama. Po otwarciu, najwyżej co 6 godzin, pyta GitHuba o nowe wersje. Aktualizację proponuje na
ekranie startowym, nigdy w trakcie gry, razem z listą wszystkich zmian od Twojej wersji, a instaluje ją, gdy dotkniesz **Zaktualizuj**. Rekord
zostaje.

Raz na dobę sprawdza też w tle, także gdy nikt jej nie otwiera, i wysyła jedno powiadomienie na wersję: z listą zmian i przyciskiem
**Zaktualizuj**. Powiadomienia wyłączysz przełącznikiem w sekcji aktualizacji.

Numer wersji pod przyciskiem Start otwiera aktualizacje i historię zmian. Beta 0.1.0 nie umie się aktualizować, więc następną wersję trzeba
raz zainstalować ręcznie.

### Budowanie ze źródeł

W przeglądarce, z [Node.js](https://nodejs.org):

```bash
git clone https://github.com/pi0trdotsys/Cyber-Guesser.git
cd Cyber-Guesser
npm install
npm run dev    # http://localhost:8080
```

Aplikacja na Androida wymaga też JDK 21 i Android SDK:

```bash
npm run build:mobile
npx cap sync android
cd android
export JAVA_HOME=$(/usr/libexec/java_home -v 21)    # macOS, gdy JDK 21 nie jest domyślne
./gradlew assembleDebug
```

Plik APK trafia do `android/app/build/outputs/apk/debug/`.

## Jak grać

Poprawna odpowiedź daje

```
(100 + 5 × pozostałe sekundy + 25 × poprawne odpowiedzi z rzędu przed nią) × poziom
```

gdzie poziom to 1 dla pytań łatwych, 1,5 dla średnich i 2 dla trudnych. Błędna odpowiedź albo koniec czasu nie daje punktów i przerywa
serię. Podpowiedź kosztuje 50 punktów, ale wynik nigdy nie spada poniżej zera.

W przeglądarce można grać samą klawiaturą:

| Klawisz | Co robi |
|---|---|
| `1` do `4` | wybiera odpowiedź |
| `H` | pokazuje podpowiedź |
| `Enter` lub `Spacja` | zaczyna grę albo przechodzi do następnego pytania |
| `R` | zaczyna od nowa |
| `M` | włącza i wyłącza dźwięk |
| `Esc` | kończy grę |

## Prywatność

Cyber Guesser działa na Twoim urządzeniu i nie ma kont, reklam ani analityki. Rekord i ustawienia nie są nigdzie wysyłane.
[Polityka prywatności](https://pi0trdotsys.github.io/NullPointer-Legal/) wymienia dwie usługi, z którymi aplikacja może się łączyć:

- **GitHub**, dla aktualizacji: po otwarciu, najwyżej co 6 godzin, i raz na dobę w tle aplikacja pyta o listę opublikowanych wersji. Nową pobiera dopiero za
  Twoją zgodą.
- **Google Fonts**, dla dwóch krojów pisma: JetBrains Mono i Orbitron. Obecne wersje pomijają to zapytanie i używają czcionek Twojego
  urządzenia.

Usługa, z którą łączy się aplikacja, widzi Twój adres IP, tak jak każda strona internetowa. Przed pierwszą aktualizacją Android prosi
o zgodę, żeby Byte Buster mógł instalować aplikacje.

## Technologie

- **Gra:** React 19, TypeScript, TanStack Router, Tailwind CSS 4, prism-react-renderer do kolorowania kodu
- **Budowanie:** Vite 8, z osobną konfiguracją na telefon (`vite.config.mobile.ts`)
- **Aplikacja na Androida:** Capacitor 8, Java do aktualizacji, Gradle
- **Automatyzacja:** GitHub Actions do testów, budowania i wydań

## Dla deweloperów

```
src/data/snippets.ts            pytania (więcej w new_snippets.ts)
src/data/snippets.pl.ts         te same pytania po polsku
src/lib/i18n.ts                 pozostałe napisy w obu językach
src/routes/index.tsx            cała gra
src/hooks/use-sound.ts          dźwięki
src/components/app-update.tsx   okno aktualizacji, tylko Android (część natywna: android/…/update/)
src/main.mobile.tsx             punkt startowy aplikacji na Androida
android/                        natywny projekt Androida
```

Aby dodać pytanie, skopiuj wpis w jednym z plików w [`src/data`](src/data): kod, pytanie, cztery odpowiedzi, numer właściwej liczony od
zera, podpowiedź i wyjaśnienie. Polskie napisy dopisz w `src/data/snippets.pl.ts`; `bun test` nie przejdzie, gdy czegoś brakuje.

**Wydania.** Podnieś `versionName` i `versionCode`, dopisz wersję do [`CHANGELOG.md`](CHANGELOG.md) i uruchom workflow
[Release](.github/workflows/release.yml). Potrzebuje on klucza, którym podpisano v0.1.0-beta, w sekretach Actions, a zatrzymuje się, gdy
wersja nie ma listy zmian albo klucz jest inny.

## Status projektu

Rozwijany.

## Licencja

MIT, zobacz [LICENSE](LICENSE). © 2026 Piotr Rosiński.
