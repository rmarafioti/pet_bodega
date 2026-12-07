// The checks both forms share. Each check returns a field's message, or "" when the field is fine,
// so a check in the browser and a message from the CMS show the same way, under the field. The
// limits are the CMS's own (docs/cms/contact.md → The contact route).

export const NAME_MAX = 100;
export const EXTRA_MAX = 1000;
export const MESSAGE_MAX = 5000;

export function isBlank(value) {
  return typeof value !== "string" || value.trim() === "";
}

// A text field: blank is an error only when the field is required; any field can be too long.
export function checkText(value, { isRequired, max, missing }) {
  if (isBlank(value)) return isRequired ? missing : "";
  if (value.trim().length > max) {
    return `*Please keep this under ${max} characters`;
  }
  return "";
}

// A select: the value must be one of its options.
export function checkChoice(value, options, missing) {
  return options.includes(value) ? "" : missing;
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}
