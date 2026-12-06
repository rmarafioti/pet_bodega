// Checks the contact form's fields: a full name and a message that aren't blank, and an email
// that looks like one. Returns one entry per field, true when that field has an error.
import { isEmail } from "./isEmail";

function isBlank(value) {
  return typeof value !== "string" || value.trim() === "";
}

export function validateContactMessage({ full_name, email, message }) {
  return {
    full_name: isBlank(full_name),
    email: !isEmail(email),
    message: isBlank(message),
  };
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}
