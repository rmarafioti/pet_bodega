// Whether a value is a US phone number: 10 digits, or 11 starting with 1, with any spaces, dashes,
// dots or parentheses between them. formatPhone writes a valid one as XXX-XXX-XXXX.

const SEPARATORS = /[\s\-.()]/g;
const PHONE_PATTERN = /^1?\d{10}$/;

function digitsOf(value) {
  return value.replace(SEPARATORS, "");
}

export function isPhone(value) {
  return typeof value === "string" && PHONE_PATTERN.test(digitsOf(value));
}

export function formatPhone(value) {
  const digits = digitsOf(value).slice(-10);
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}
