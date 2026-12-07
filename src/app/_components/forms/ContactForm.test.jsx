// @vitest-environment jsdom
// Tests the contact form in a browser-like DOM. Only the edges are stubbed: fetch (the CMS), the
// CMS env vars and showModal; the real server action runs. An empty submit shows the field
// messages and sends nothing; a valid message is sent once and the dialog says it was sent; a
// failed send shows the error; a field the CMS refuses gets its message under it.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ContactForm from "./ContactForm";

afterEach(cleanup);

beforeEach(() => {
  vi.stubEnv("HEADLESS_CMS_API_URL", "https://cms.test");
  vi.stubEnv("HEADLESS_CMS_API_KEY", "test-api-key");
  // jsdom has no showModal; the stub opens the dialog as a browser would.
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.open = true;
  };
});

function respondWith(status, body) {
  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify(body), { status }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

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
  it("shows the field messages and sends nothing when submitted empty", () => {
    const fetchMock = respondWith(201, { data: { received: true } });
    render(<ContactForm />);

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByText("*Please enter your full name")).toBeTruthy();
    expect(screen.getByText("*Please enter your email")).toBeTruthy();
    expect(screen.getByText("*Please leave us a message")).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends a valid message once and says it was sent", async () => {
    const fetchMock = respondWith(201, { data: { received: true } });
    render(<ContactForm />);
    fillIn();

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByText("Message Sent!")).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).name).toBe(
      "Lexi Shepherd",
    );
    expect(screen.getByLabelText("Full name*").value).toBe("");
  });

  it("shows the error message when the send fails", async () => {
    respondWith(500, {
      error: { message: "Something went wrong, please try again." },
    });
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

  it("shows the CMS's message under a field it refuses", async () => {
    respondWith(400, {
      error: {
        message: "Please fix the highlighted fields.",
        fields: { email: "This email can't receive mail." },
      },
    });
    render(<ContactForm />);
    fillIn();

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    const message = await screen.findByText("This email can't receive mail.");
    expect(message.previousElementSibling).toBe(
      screen.getByLabelText("Email*"),
    );
  });
});
