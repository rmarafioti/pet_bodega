// Tests isEmail: the shape something@something.something, with no spaces.
import { describe, expect, it } from "vitest";

import { isEmail } from "./isEmail";

describe("isEmail", () => {
  it("accepts a plain address", () => {
    expect(isEmail("owner@thepetbodegamp.com")).toBe(true);
  });

  it("refuses an address with no @", () => {
    expect(isEmail("owner.thepetbodegamp.com")).toBe(false);
  });

  it("refuses an address with no dot after the @", () => {
    expect(isEmail("owner@thepetbodegamp")).toBe(false);
  });

  it("refuses an address with a space", () => {
    expect(isEmail("pet owner@thepetbodegamp.com")).toBe(false);
  });

  it("refuses a value that isn't a string", () => {
    expect(isEmail(undefined)).toBe(false);
  });
});
