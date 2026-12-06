// Tests the contact form's field checks: blank fields and a bad email are errors.
import { describe, expect, it } from "vitest";

import { hasErrors, validateContactMessage } from "./validateContactMessage";

const VALID_MESSAGE = {
  full_name: "Lexi Shepherd",
  email: "lexi@example.com",
  message: "Do you have a self wash slot on Saturday?",
};

describe("validateContactMessage", () => {
  it("finds no errors in a complete message", () => {
    const errors = validateContactMessage(VALID_MESSAGE);

    expect(errors).toEqual({ full_name: false, email: false, message: false });
    expect(hasErrors(errors)).toBe(false);
  });

  it("flags every field of an empty message", () => {
    const errors = validateContactMessage({
      full_name: "",
      email: "",
      message: "",
    });

    expect(errors).toEqual({ full_name: true, email: true, message: true });
    expect(hasErrors(errors)).toBe(true);
  });

  it("flags a name or message that is only whitespace", () => {
    const errors = validateContactMessage({
      ...VALID_MESSAGE,
      full_name: "   ",
      message: "\n\t",
    });

    expect(errors).toEqual({ full_name: true, email: false, message: true });
  });

  it("flags an email that doesn't look like one", () => {
    const errors = validateContactMessage({
      ...VALID_MESSAGE,
      email: "lexi@example",
    });

    expect(errors).toEqual({ full_name: false, email: true, message: false });
  });
});
