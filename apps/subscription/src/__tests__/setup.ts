import "@testing-library/jest-dom/vitest";

// Clear sessionStorage before all tests to ensure clean state for Zustand persist
if (typeof window !== "undefined" && window.sessionStorage) {
  window.sessionStorage.clear();
}
