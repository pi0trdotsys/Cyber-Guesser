import { describe, expect, test } from "bun:test";
import { ALL_SNIPPETS } from "../src/data/snippets";
import { QUESTIONS_PL, SNIPPETS_PL } from "../src/data/snippets.pl";
import { localizeSnippet, systemLang, TEXTS } from "../src/lib/i18n";

const POLISH = /[ąćęłńóśźż]/i;

/** Answers that are program output, so they are the same in both languages. */
const SAME_ANSWERS = ["1", "11", "12", "18", "19", "20", "154"];

describe("languages", () => {
  test("every screen text exists in both languages and none is empty", () => {
    expect(Object.keys(TEXTS.pl).sort()).toEqual(Object.keys(TEXTS.en).sort());
    for (const texts of Object.values(TEXTS))
      for (const value of Object.values(texts)) expect(value).not.toBe("");
  });

  test("every question is translated", () => {
    const missing = ALL_SNIPPETS.filter((s) => {
      const polish = SNIPPETS_PL[s.id];
      return (
        !QUESTIONS_PL[s.question] ||
        !polish?.hint ||
        !polish.explanation ||
        (!polish.options && !SAME_ANSWERS.includes(s.id))
      );
    });
    expect(missing.map((s) => s.id)).toEqual([]);
  });

  test("Polish has the same number of answers and no two are equal", () => {
    for (const s of ALL_SNIPPETS) {
      const { options, answer } = localizeSnippet(s, "pl");
      expect(options).toHaveLength(s.options.length);
      expect(new Set(options).size).toBe(options.length);
      expect(answer).toBe(s.answer);
    }
  });

  test("there are no leftovers after a removed question", () => {
    const ids = ALL_SNIPPETS.map((s) => s.id);
    const questions = ALL_SNIPPETS.map((s) => s.question);
    expect(Object.keys(SNIPPETS_PL).filter((id) => !ids.includes(id))).toEqual([]);
    expect(Object.keys(QUESTIONS_PL).filter((q) => !questions.includes(q))).toEqual([]);
  });

  test("English has no Polish letters", () => {
    for (const s of ALL_SNIPPETS)
      expect([s.question, s.hint, s.explanation, ...s.options].join(" ")).not.toMatch(POLISH);
  });

  test("Polish only when it is the first language of the phone", () => {
    expect(systemLang(["pl-PL", "en-US"])).toBe("pl");
    expect(systemLang(["pl"])).toBe("pl");
    expect(systemLang(["en-US", "pl-PL"])).toBe("en");
    expect(systemLang(["de-DE"])).toBe("en");
    expect(systemLang([])).toBe("en");
  });

  test("Polish plurals of the remaining time", () => {
    expect(TEXTS.pl.timeLeft(1)).toBe("Została 1 sekunda");
    expect(TEXTS.pl.timeLeft(3)).toBe("Zostały 3 sekundy");
    expect(TEXTS.pl.timeLeft(5)).toBe("Zostało 5 sekund");
    expect(TEXTS.pl.timeLeft(13)).toBe("Zostało 13 sekund");
    expect(TEXTS.pl.timeLeft(22)).toBe("Zostały 22 sekundy");
  });
});
