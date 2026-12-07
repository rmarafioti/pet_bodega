// Tests the contact form's field checks: blank fields, a bad email and a field over the CMS's
// limit each get a message; a complete message gets none.
import { describe, expect, it } from "vitest";

import { hasErrors } from "./checkField";
import { validateContactMessage } from "./validateContactMessage";

const VALID_MESSAGE = {
  name: "Lexi Shepherd",
  email: "lexi@example.com",
  message: "Do you have a self wash slot on Saturday?",
};
const NO_ERRORS = { name: "", email: "", message: "" };

describe("validateContactMessage", () => {
  it("finds no errors in a complete message", () => {
    const errors = validateContactMessage(VALID_MESSAGE);

    expect(errors).toEqual(NO_ERRORS);
    expect(hasErrors(errors)).toBe(false);
  });

  it("flags every field of an empty message", () => {
    const errors = validateContactMessage({ name: "", email: "", message: "" });

    expect(errors).toEqual({
      name: "*Please enter your full name",
      email: "*Please enter your email",
      message: "*Please leave us a message",
    });
    expect(hasErrors(errors)).toBe(true);
  });

  it("flags a name or message that is only whitespace", () => {
    const errors = validateContactMessage({
      ...VALID_MESSAGE,
      name: "   ",
      message: "\n\t",
    });

    expect(errors.name).toBe("*Please enter your full name");
    expect(errors.message).toBe("*Please leave us a message");
  });

  it("flags an email that doesn't look like one", () => {
    const errors = validateContactMessage({
      ...VALID_MESSAGE,
      email: "lexi@example",
    });

    expect(errors).toEqual({ ...NO_ERRORS, email: "*Please enter your email" });
  });

  it("flags a name over 100 characters and a message over 5000", () => {
    const errors = validateContactMessage({
      ...VALID_MESSAGE,
      name: "a".repeat(101),
      message: "a".repeat(5001),
    });

    expect(errors.name).toBe("*Please keep this under 100 characters");
    expect(errors.message).toBe("*Please keep this under 5000 characters");
  });
});
