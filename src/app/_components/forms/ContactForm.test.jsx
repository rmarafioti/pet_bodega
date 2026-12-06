// @vitest-environment jsdom
// Tests the contact form in a browser-like DOM, with EmailJS mocked: an empty submit shows the
// field errors and sends nothing; a valid message is sent once and the dialog says it was sent;
// a failed send shows the error message.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";

import ContactForm from "./ContactForm";

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));

afterEach(cleanup);

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_EMAILJS_SERVICE_ID", "test-service");
  vi.stubEnv("NEXT_PUBLIC_EMAILJS_TEMPLATE_ID", "test-template");
  vi.stubEnv("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY", "test-public-key");
  // jsdom has no showModal; the stub opens the dialog as a browser would.
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
});

function fillIn() {
  fireEvent.change(screen.getByLabelText("Full name*"), {
    target: { value: "Lexi Shepherd" },
  });
  fireEvent.change(screen.getByLabelText("Email*"), {
    target: { value: "lexi@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Your message*"), {
    target: { value: "Do you have a self wash slot on Saturday?" },
  });
}

describe("ContactForm", () => {
  it("shows the field errors and sends nothing when submitted empty", () => {
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByText("*Please enter your full name")).toBeTruthy();
    expect(screen.getByText("*Please enter your email")).toBeTruthy();
    expect(screen.getByText("*Please leave us a message")).toBeTruthy();
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  it("sends a valid message once with the EmailJS ids and says it was sent", async () => {
    emailjs.sendForm.mockResolvedValue({ status: 200 });
    render(<ContactForm />);
    fillIn();

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByText("Message Sent!")).toBeTruthy();
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
    const [serviceId, templateId, form, publicKey] =
      emailjs.sendForm.mock.calls[0];
    expect([serviceId, templateId, publicKey]).toEqual([
      "test-service",
      "test-template",
      "test-public-key",
    ]);
    expect(form.tagName).toBe("FORM");
    expect(screen.getByLabelText("Full name*").value).toBe("");
  });

  it("shows the error message when the send fails", async () => {
    emailjs.sendForm.mockRejectedValue({ status: 400, text: "Bad request" });
    render(<ContactForm />);
    fillIn();

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(
      await screen.findByText("*Message failed to send. Please try again"),
    ).toBeTruthy();
    expect(
      screen.getByText("Error Sending Message. Please Try Again."),
    ).toBeTruthy();
  });
});
