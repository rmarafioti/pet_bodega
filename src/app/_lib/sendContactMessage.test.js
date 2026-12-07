// Tests the server action that sends both forms through the CMS, with fetch and the env vars
// stubbed: what it refuses to send, what it sends, and what it returns for each CMS answer.
import { beforeEach, describe, expect, it, vi } from "vitest";

import { sendContactMessage } from "./sendContactMessage";

const CONTACT = {
  form: "contact",
  name: "Lexi Shepherd",
  email: "lexi@example.com",
  message: "Do you have a self wash slot on Saturday?",
};
const GROOMING = {
  form: "grooming",
  name: "Rich Owner",
  dogName: "Lexi",
  email: "lexi@example.com",
  phone: "(847) 222 8005",
  breed: "German Shepherd",
  age: "2–10",
  weight: "Large (41-75 lbs)",
  lastGroomDate: "",
  frequency: "6 weeks",
  message: "",
};

function formDataOf(values) {
  const formData = new FormData();
  for (const [name, value] of Object.entries(values)) {
    formData.append(name, value);
  }
  return formData;
}

function respondWith(status, body) {
  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify(body), { status }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

function sentBody(fetchMock) {
  return JSON.parse(fetchMock.mock.calls[0][1].body);
}

beforeEach(() => {
  vi.stubEnv("HEADLESS_CMS_API_URL", "https://cms.test");
  vi.stubEnv("HEADLESS_CMS_API_KEY", "test-api-key");
});

describe("sendContactMessage", () => {
  describe("sends nothing", () => {
    it("and answers as if sent when the honeypot is filled", async () => {
      const fetchMock = respondWith(201, { data: { received: true } });

      const result = await sendContactMessage(
        formDataOf({ ...CONTACT, contactCode: "spam" }),
      );

      expect(result).toEqual({ isSent: true });
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("and fails when the CMS API URL isn't set", async () => {
      vi.stubEnv("HEADLESS_CMS_API_URL", undefined);
      const fetchMock = respondWith(201, { data: { received: true } });

      const result = await sendContactMessage(formDataOf(CONTACT));

      expect(result).toEqual({ isSent: false });
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("and fails for an unknown form", async () => {
      const fetchMock = respondWith(201, { data: { received: true } });

      const result = await sendContactMessage(
        formDataOf({ ...CONTACT, form: "newsletter" }),
      );

      expect(result).toEqual({ isSent: false });
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("and returns the field messages when a field fails the server's check", async () => {
      const fetchMock = respondWith(201, { data: { received: true } });

      const result = await sendContactMessage(
        formDataOf({ ...GROOMING, phone: "222-8005" }),
      );

      expect(result.isSent).toBe(false);
      expect(result.fields.phone).toBe(
        "*Please enter your phone number as XXX-XXX-XXXX",
      );
      expect(fetchMock).not.toHaveBeenCalled();
    });
  });

  describe("sends", () => {
    it("the contact form to the CMS with the API key and the CSRF header", async () => {
      const fetchMock = respondWith(201, { data: { received: true } });

      await sendContactMessage(formDataOf(CONTACT));

      const [url, options] = fetchMock.mock.calls[0];
      expect(url).toBe("https://cms.test/api/public/contact");
      expect(options.method).toBe("POST");
      expect(options.headers).toEqual({
        Authorization: "Bearer test-api-key",
        "X-CSRF-Protection": "1",
        "Content-Type": "application/json",
      });
      expect(sentBody(fetchMock)).toEqual({
        name: CONTACT.name,
        email: CONTACT.email,
        message: CONTACT.message,
        extras: [],
      });
    });

    it("the grooming form's answers as labelled extras, blanks left out, the phone formatted", async () => {
      const fetchMock = respondWith(201, { data: { received: true } });

      await sendContactMessage(formDataOf(GROOMING));

      expect(sentBody(fetchMock)).toEqual({
        name: "Rich Owner",
        email: "lexi@example.com",
        extras: [
          { label: "Form", value: "Book grooming" },
          { label: "Dog's name", value: "Lexi" },
          { label: "Phone", value: "847-222-8005" },
          { label: "Breed", value: "German Shepherd" },
          { label: "Age", value: "2–10" },
          { label: "Weight", value: "Large (41-75 lbs)" },
          { label: "Preferred frequency", value: "6 weeks" },
        ],
      });
    });
  });

  describe("returns", () => {
    it("sent on a 201", async () => {
      respondWith(201, { data: { received: true } });

      const result = await sendContactMessage(formDataOf(CONTACT));

      expect(result).toEqual({ isSent: true });
    });

    it("the CMS's field messages under the form's own field names on a 400", async () => {
      respondWith(400, {
        error: {
          message: "Please fix the highlighted fields.",
          fields: {
            email: "Enter a valid email.",
            "extras.1.value": "Too long.",
          },
        },
      });

      const result = await sendContactMessage(formDataOf(GROOMING));

      expect(result).toEqual({
        isSent: false,
        fields: { email: "Enter a valid email.", dogName: "Too long." },
      });
    });

    it("a general failure on a 400 the visitor can't fix", async () => {
      respondWith(400, {
        error: {
          message: "Please fix the highlighted fields.",
          fields: { "extras.0.label": "Too long." },
        },
      });

      const result = await sendContactMessage(formDataOf(GROOMING));

      expect(result).toEqual({ isSent: false });
    });

    it("a general failure on a 429", async () => {
      respondWith(429, {
        error: { message: "Too many requests. Please try again later." },
      });

      const result = await sendContactMessage(formDataOf(CONTACT));

      expect(result).toEqual({ isSent: false });
    });

    it("a general failure when the network fails", async () => {
      vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("down")));

      const result = await sendContactMessage(formDataOf(CONTACT));

      expect(result).toEqual({ isSent: false });
    });
  });
});
