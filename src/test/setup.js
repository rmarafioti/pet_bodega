// Runs before every test file: clears the Headless CMS env vars, so a test only sees the fake
// values it stubs itself and never the real ones from .env or .env.local.
import { beforeEach, vi } from "vitest";

beforeEach(() => {
  vi.stubEnv("HEADLESS_CMS_API_URL", undefined);
  vi.stubEnv("HEADLESS_CMS_API_KEY", undefined);
});
