import { expect, test } from "@playwright/test";
import { companySearchText, splitDevelopers } from "../src/lib/developers";
import { formatRating, formatRelease, ratingTier, splitWithMinimum, wholePercentages } from "../src/lib/format";

// Pure formatting rules, no browser.
test.describe("rating format", () => {
  test("ratings have one decimal, except 10, the top of the scale", () => {
    expect(formatRating(10)).toBe("10");
    expect(formatRating("10.0" as unknown as number)).toBe("10");
    expect(formatRating(9.96)).toBe("10"); // rounds up to the top
    expect(formatRating(9.5)).toBe("9.5");
    expect(formatRating(9)).toBe("9.0");
    expect(formatRating(0)).toBe("0.0");
    expect(formatRating(7.25)).toBe("7.3");
  });

  test("9 and above stand out, below 5 is a warning, the rest is neutral", () => {
    expect(ratingTier(10)).toBe("high");
    expect(ratingTier(9)).toBe("high");
    expect(ratingTier(8.9)).toBe("mid");
    expect(ratingTier(5)).toBe("mid");
    expect(ratingTier(4.9)).toBe("low");
    expect(ratingTier(0)).toBe("low");
    expect(ratingTier(null)).toBe("mid");
    expect(ratingTier("9.5" as unknown as number)).toBe("high"); // numeric columns can arrive as text
  });

  test("no rating is a dash", () => {
    expect(formatRating(null)).toBe("-");
    expect(formatRating(undefined)).toBe("-");
  });
});

test.describe("release date known only by its year", () => {
  test("a year-only date shows just the year; a real 1 January keeps its full date", () => {
    expect(formatRelease("1997-01-01", true)).toBe("1997");
    expect(formatRelease("1997-01-01")).toBe("1 January 1997");
    expect(formatRelease("2021-06-15")).toBe("15 June 2021");
    expect(formatRelease(null, true)).toBeNull();
    expect(formatRelease(null)).toBeNull();
  });
});

test.describe("percentages", () => {
  test("shares always add up to 100, never 101", () => {
    expect(wholePercentages([60, 1, 1])).toEqual([97, 2, 1]);
    expect(wholePercentages([1, 1, 1])).toEqual([34, 33, 33]);
    expect(wholePercentages([1, 1])).toEqual([50, 50]);
    expect(wholePercentages([5])).toEqual([100]);
    expect(wholePercentages([0, 0])).toEqual([0, 0]);
    for (const values of [[7, 7, 7, 7, 7, 7, 7], [1, 2, 3, 4, 5, 6, 7, 8, 9], [97, 1, 1, 1], [33, 33, 34], [2, 2, 2, 1, 1, 1, 1]]) {
      expect(wholePercentages(values).reduce((sum, n) => sum + n, 0)).toBe(100);
    }
  });
});

test.describe("company names", () => {
  test("the database search text is found in the field even without a space before the suffix", () => {
    for (const field of ["Iggymob Co.,Ltd", "Mad Dog Games, LLC", "2K Australia; Gearbox Software"]) {
      for (const name of splitDevelopers(field)) expect(field).toContain(companySearchText(name));
    }
  });
});

test.describe("ring slices", () => {
  test("tiny slices get the minimum, the others shrink in proportion, and the whole stays the same", () => {
    const parts = splitWithMinimum([78, 23, 1, 1], 250, 6);
    expect(parts[2]).toBe(6);
    expect(parts[3]).toBe(6);
    expect(parts[0] / parts[1]).toBeCloseTo(78 / 23);
    expect(parts.reduce((sum, n) => sum + n, 0)).toBeCloseTo(250);
  });

  test("with no tiny slice nothing changes, and too many of them share the ring equally", () => {
    expect(splitWithMinimum([3, 1], 100, 6)).toEqual([75, 25]);
    expect(splitWithMinimum([50, 1, 1], 12, 6)).toEqual([4, 4, 4]);
  });
});
