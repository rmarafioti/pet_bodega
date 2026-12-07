// Checks the contact form's fields: a full name and a message that aren't blank or too long, and
// an email that looks like one. Returns each field's message, "" when the field is fine.
import { MESSAGE_MAX, NAME_MAX, checkText } from "./checkField";
import { isEmail } from "./isEmail";

export function validateContactMessage({ name, email, message }) {
  return {
    name: checkText(name, {
      isRequired: true,
      max: NAME_MAX,
      missing: "*Please enter your full name",
    }),
    email: isEmail(email) ? "" : "*Please enter your email",
    message: checkText(message, {
      isRequired: true,
      max: MESSAGE_MAX,
      missing: "*Please leave us a message",
    }),
  };
}
