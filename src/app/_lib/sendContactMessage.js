// Server action: sends a message from the contact form or the grooming form through the Headless
// CMS, which emails it to the site owners with the visitor as Reply-To (docs/cms/contact.md).
// Server-only: the API key never reaches the browser. Nothing is logged.
//
// It checks the honeypot, then the fields again (the browser already did), then posts to the CMS.
// It returns { isSent: true }, or { isSent: false } with `fields` (each form field's message) when
// a field needs fixing, or without it for any other failure, which the form shows as a general
// error.
"use server";

import { formatPhone } from "./isPhone";
import { hasErrors } from "./checkField";
import { validateContactMessage } from "./validateContactMessage";
import { validateGroomingRequest } from "./validateGroomingRequest";

// Each form: its field check, and its own questions, sent as the CMS's extras in this order with
// the labels the site owners read. The labels are set here, never taken from the browser.
const FORMS = {
  contact: {
    validate: validateContactMessage,
    title: null,
    extras: [],
  },
  grooming: {
    validate: validateGroomingRequest,
    title: "Book grooming",
    extras: [
      { field: "dogName", label: "Dog's name" },
      { field: "phone", label: "Phone" },
      { field: "breed", label: "Breed" },
      { field: "age", label: "Age" },
      { field: "weight", label: "Weight" },
      { field: "lastGroomDate", label: "Last groom date" },
      { field: "frequency", label: "Preferred frequency" },
    ],
  },
};
const MAIN_FIELDS = ["name", "email", "message"];
const NOT_SENT = { isSent: false };

function readValues(formData, form) {
  const fields = [...MAIN_FIELDS, ...form.extras.map(({ field }) => field)];
  return Object.fromEntries(
    fields.map((field) => [field, String(formData.get(field) ?? "").trim()]),
  );
}

// The extras to send, each with the form field it came from (none for the form's title). Blank
// answers are left out, so an extra's index in a CMS error always names the field it came from.
function buildExtras(form, values) {
  const extras = form.extras
    .map(({ field, label }) => ({
      field,
      label,
      value: field === "phone" ? formatPhone(values.phone) : values[field],
    }))
    .filter(({ value }) => value !== "");
  if (form.title)
    extras.unshift({ field: null, label: "Form", value: form.title });
  return extras;
}

// Turns the CMS's field messages (keyed by path: name, email, extras.2.value) into the form's
// own field names. Returns null when a message names nothing the visitor can fix.
function toFormFields(cmsFields, extras) {
  const entries = Object.entries(cmsFields ?? {});
  if (entries.length === 0) return null;

  const fields = {};
  for (const [path, message] of entries) {
    const extraIndex = /^extras\.(\d+)\.value$/.exec(path)?.[1];
    const field = MAIN_FIELDS.includes(path)
      ? path
      : extras[Number(extraIndex)]?.field;
    if (!field) return null;
    fields[field] = message;
  }
  return fields;
}

export async function sendContactMessage(formData) {
  // A bot filled the hidden honeypot field: answer as if sent, send nothing.
  if (formData.get("contactCode")) return { isSent: true };

  const form = FORMS[formData.get("form")];
  if (!form) return NOT_SENT;

  const values = readValues(formData, form);
  const errors = form.validate(values);
  if (hasErrors(errors)) return { isSent: false, fields: errors };

  // Not wired to the CMS yet: the form can't send.
  if (!process.env.HEADLESS_CMS_API_URL) return NOT_SENT;

  const extras = buildExtras(form, values);
  try {
    const response = await fetch(
      `${process.env.HEADLESS_CMS_API_URL}/api/public/contact`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HEADLESS_CMS_API_KEY}`,
          "X-CSRF-Protection": "1",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          // Optional on the grooming form: left out when blank.
          message: values.message || undefined,
          extras: extras.map(({ label, value }) => ({ label, value })),
        }),
      },
    );
    if (response.ok) return { isSent: true };
    if (response.status !== 400) return NOT_SENT;

    const { error } = await response.json();
    const fields = toFormFields(error?.fields, extras);
    return fields ? { isSent: false, fields } : NOT_SENT;
  } catch {
    // A network failure is reported the same way as an error response.
    return NOT_SENT;
  }
}
