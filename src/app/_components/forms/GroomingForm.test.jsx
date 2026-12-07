// @vitest-environment jsdom
// Tests the grooming form in a browser-like DOM. Only the edges are stubbed: fetch (the CMS), the
// CMS env vars and showModal; the real server action runs. An empty submit shows the required
// fields' messages and sends nothing; a bad phone is refused; a valid request is sent once with
// its answers and the dialog says it was sent; a failed send shows the error.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import GroomingForm from "./GroomingForm";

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

function fillIn(field, value) {
  fireEvent.change(screen.getByLabelText(field), { target: { value } });
}

function fillInRequired() {
  fillIn("Owner name*", "Rich Owner");
  fillIn("Dog Name*", "Lexi");
  fillIn("Email*", "lexi@example.com");
  fillIn("Phone Number*", "847 222 8005");
  fillIn("Breed*", "German Shepherd");
  fillIn("Age*", "2–10");
  fillIn("Weight (lbs)*", "Large (41-75 lbs)");
  fillIn("Preferred Frequency*", "6 weeks");
}

describe("GroomingForm", () => {
  it("shows the required fields' messages and sends nothing when submitted empty", () => {
    const fetchMock = respondWith(201, { data: { received: true } });
    render(<GroomingForm />);

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.getByText("*Please enter your name")).toBeTruthy();
    expect(screen.getByText("*Please enter your dog's name")).toBeTruthy();
    expect(screen.getByText("*Please select your dog's age")).toBeTruthy();
    expect(
      screen.getByText("*Please select how often you'd like a groom"),
    ).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("refuses a phone number that isn't 10 digits", () => {
    const fetchMock = respondWith(201, { data: { received: true } });
    render(<GroomingForm />);
    fillInRequired();
    fillIn("Phone Number*", "222-8005");

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(
      screen.getByText("*Please enter your phone number as XXX-XXX-XXXX"),
    ).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends a valid request once with its answers and says it was sent", async () => {
    const fetchMock = respondWith(201, { data: { received: true } });
    render(<GroomingForm />);
    fillInRequired();
    fillIn("Last Groom Date", "2026-10-15");

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByText("Message Sent!")).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const { extras } = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(extras).toContainEqual({ label: "Phone", value: "847-222-8005" });
    expect(extras).toContainEqual({
      label: "Last groom date",
      value: "2026-10-15",
    });
    expect(screen.getByLabelText("Dog Name*").value).toBe("");
  });

  it("shows the error message when the send fails", async () => {
    respondWith(429, {
      error: { message: "Too many requests. Please try again later." },
    });
    render(<GroomingForm />);
    fillInRequired();

    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(
      await screen.findByText("*Request failed to send. Please try again"),
    ).toBeTruthy();
  });
});
