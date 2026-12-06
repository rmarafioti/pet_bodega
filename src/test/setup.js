// Runs before every test file: clears the EmailJS env vars, so a test only sees the fake values
// it stubs itself and never the real ones from .env or .env.local.
import { beforeEach, vi } from "vitest";

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY", undefined);
  vi.stubEnv("NEXT_PUBLIC_EMAILJS_SERVICE_ID", undefined);
  vi.stubEnv("NEXT_PUBLIC_EMAILJS_TEMPLATE_ID", undefined);
});
