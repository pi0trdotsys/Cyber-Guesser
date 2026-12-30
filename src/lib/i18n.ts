// The language of the game: Polish on a Polish phone or browser, English everywhere else, or the player's own choice.
import { useCallback, useEffect, useState } from "react";
import type { Difficulty, Snippet } from "@/data/snippets";
import { QUESTIONS_PL, SNIPPETS_PL } from "@/data/snippets.pl";

export type Lang = "en" | "pl";
export type LangChoice = "system" | Lang;

export const LANG_KEY = "cg_lang";

const en = {
  skip: "Skip to main content",
  score: "SCORE",
  streak: "STREAK",
  best: "BEST",
  mute: "Mute sound effects (M)",
  unmute: "Unmute sound effects (M)",
  toggleSound: "Toggle sound (M)",
  restart: "Restart (R)",
  restartLabel: "Restart session (R)",
  exit: "Exit (Esc)",
  exitLabel: "Exit to main menu (Esc)",
  exitTitle: "Exit session?",
  exitText: "Your current run will be lost.",
  cancel: "Cancel",
  exitConfirm: "Exit",
  heroTop: "DECODE",
  heroBottom: "THE CODE.",
  tagline: "Read. Predict. Beat the timer.",
  rounds: "ROUNDS",
  timer: "TIMER",
  start: "Start",
  newVersion: "new version",
  updates: "updates",
  language: "Language",
  system: "System",
  round: "ROUND",
  timeLeft: (seconds: number) =>
    `Time remaining: ${seconds} ${seconds === 1 ? "second" : "seconds"}`,
  hint: "hint",
  hintLabel: (cost: number) => `Reveal hint, costs ${cost} points (H)`,
  answers: "Answer options",
  answer: (letter: string, text: string, correct: boolean) =>
    `Answer ${letter}: ${text}${correct ? " (correct)" : ""}`,
  correct: "CORRECT",
  incorrect: "INCORRECT",
  finish: "Finish",
  next: "Next",
  complete: "COMPLETE",
  finalScore: "score",
  newBest: "new best",
  again: "Play again",
  easy: "easy",
  medium: "medium",
  hard: "hard",
  notFound: "Page not found",
  notFoundText: "The page you're looking for doesn't exist or has been moved.",
  home: "Go home",
  errorTitle: "Something went wrong",
  errorText: "An unexpected error occurred. Please try again.",
  tryAgain: "Try again",
};

/** Polish "sekunda, sekundy, sekund". */
function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const last = n % 10;
  const teen = n % 100 >= 12 && n % 100 <= 14;
  return last >= 2 && last <= 4 && !teen ? few : many;
}

const pl: typeof en = {
  skip: "Przejdź do treści",
  score: "WYNIK",
  streak: "SERIA",
  best: "REKORD",
  mute: "Wycisz dźwięki (M)",
  unmute: "Włącz dźwięki (M)",
  toggleSound: "Dźwięk (M)",
  restart: "Od nowa (R)",
  restartLabel: "Zacznij grę od nowa (R)",
  exit: "Wyjdź (Esc)",
  exitLabel: "Wróć do ekranu startowego (Esc)",
  exitTitle: "Przerwać grę?",
  exitText: "Stracisz wynik tej gry.",
  cancel: "Anuluj",
  exitConfirm: "Wyjdź",
  heroTop: "ROZSZYFRUJ",
  heroBottom: "KOD.",
  tagline: "Czytaj. Przewiduj. Zdąż przed czasem.",
  rounds: "RUNDY",
  timer: "CZAS",
  start: "Start",
  newVersion: "nowa wersja",
  updates: "aktualizacje",
  language: "Język",
  system: "Systemowy",
  round: "RUNDA",
  timeLeft: (seconds) =>
    `${plural(seconds, "Została", "Zostały", "Zostało")} ${seconds} ${plural(seconds, "sekunda", "sekundy", "sekund")}`,
  hint: "podpowiedź",
  hintLabel: (cost) => `Pokaż podpowiedź za ${cost} punktów (H)`,
  answers: "Odpowiedzi",
  answer: (letter, text, correct) => `Odpowiedź ${letter}: ${text}${correct ? " (poprawna)" : ""}`,
  correct: "DOBRZE",
  incorrect: "ŹLE",
  finish: "Zakończ",
  next: "Dalej",
  complete: "KONIEC GRY",
  finalScore: "wynik",
  newBest: "nowy rekord",
  again: "Zagraj ponownie",
  easy: "łatwe",
  medium: "średnie",
  hard: "trudne",
  notFound: "Nie ma takiej strony",
  notFoundText: "Ta strona nie istnieje albo została przeniesiona.",
  home: "Strona główna",
  errorTitle: "Coś poszło nie tak",
  errorText: "Wystąpił nieoczekiwany błąd. Spróbuj ponownie.",
  tryAgain: "Spróbuj ponownie",
};

export const TEXTS = { en, pl };

export type Texts = typeof en & Record<Difficulty, string>;

export function systemLang(languages: readonly string[]): Lang {
  return languages[0]?.toLowerCase().split("-")[0] === "pl" ? "pl" : "en";
}

function read(): { choice: LangChoice; lang: Lang } {
  const saved = localStorage.getItem(LANG_KEY);
  const choice: LangChoice = saved === "pl" || saved === "en" ? saved : "system";
  return { choice, lang: choice === "system" ? systemLang(navigator.languages) : choice };
}

/** The website is rendered on the server in English, so the real language is set right after the page loads. */
export function useLang() {
  const [state, setState] = useState<{ choice: LangChoice; lang: Lang }>({
    choice: "system",
    lang: "en",
  });

  const refresh = useCallback(() => {
    const now = read();
    setState(now);
    document.documentElement.lang = now.lang;
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener("languagechange", refresh);
    return () => window.removeEventListener("languagechange", refresh);
  }, [refresh]);

  const choose = useCallback(
    (choice: LangChoice) => {
      if (choice === "system") localStorage.removeItem(LANG_KEY);
      else localStorage.setItem(LANG_KEY, choice);
      refresh();
    },
    [refresh],
  );

  return { ...state, choose, t: TEXTS[state.lang] as Texts };
}

/** The question in the chosen language. The order of the answers never changes. */
export function localizeSnippet(snippet: Snippet, lang: Lang): Snippet {
  if (lang === "en") return snippet;
  const texts = SNIPPETS_PL[snippet.id];
  return {
    ...snippet,
    question: QUESTIONS_PL[snippet.question] ?? snippet.question,
    options: texts?.options ?? snippet.options,
    hint: texts?.hint ?? snippet.hint,
    explanation: texts?.explanation ?? snippet.explanation,
  };
}
