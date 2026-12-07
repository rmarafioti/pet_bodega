// Tests isPhone and formatPhone: 10 digits (or 11 starting with 1) with any separators, written
// back as XXX-XXX-XXXX.
import { describe, expect, it } from "vitest";

import { formatPhone, isPhone } from "./isPhone";

describe("isPhone", () => {
  it("accepts a number with dashes, spaces and parentheses, or a leading 1", () => {
    expect(isPhone("847-222-8005")).toBe(true);
    expect(isPhone("(847) 222 8005")).toBe(true);
    expect(isPhone("847.222.8005")).toBe(true);
    expect(isPhone("18472228005")).toBe(true);
  });

  it("refuses too few digits, letters and blank", () => {
    expect(isPhone("847-222-800")).toBe(false);
    expect(isPhone("847-CALL-NOW")).toBe(false);
    expect(isPhone("")).toBe(false);
    expect(isPhone(undefined)).toBe(false);
  });
});

describe("formatPhone", () => {
  it("writes a valid number as XXX-XXX-XXXX", () => {
    expect(formatPhone("(847) 222 8005")).toBe("847-222-8005");
    expect(formatPhone("1 847 222 8005")).toBe("847-222-8005");
  });
});
