// Whether a value looks like an email address: something@something.something, with no spaces.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isEmail(value) {
  return typeof value === "string" && EMAIL_PATTERN.test(value);
}
