import { vi } from "vitest";

const createIconMock = (): ReturnType<typeof vi.fn> => vi.fn(() => null);

// Export common icons used in the app
export const AlertCircle = createIconMock();
export const ArrowLeft = createIconMock();
export const Bell = createIconMock();
export const Check = createIconMock();
export const ChevronRight = createIconMock();
export const Eye = createIconMock();
export const EyeOff = createIconMock();
export const Home = createIconMock();
export const Loader2 = createIconMock();
export const Mail = createIconMock();
export const Menu = createIconMock();
export const Search = createIconMock();
export const Settings = createIconMock();
export const User = createIconMock();
export const X = createIconMock();

// Catch-all for any icon not listed above
export default new Proxy(
  {},
  {
    get: (_target, _prop) => createIconMock(),
  },
);
