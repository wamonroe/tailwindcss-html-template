import { beforeEach, describe, expect, test, vi } from "vitest";

const root = document.documentElement;

async function setup() {
  let onSystemChange;
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: (_type, handler) => (onSystemChange = handler)
  }));
  vi.resetModules();
  const { initThemeToggle } = await import("../src/theme.js");

  const button = document.createElement("button");
  initThemeToggle(button);
  return { button, systemChanged: (matches) => onSystemChange({ matches }) };
}

describe("theme toggle", () => {
  beforeEach(() => {
    localStorage.clear();
    root.classList.remove("dark");
  });

  test("clicking toggles dark mode and remembers the choice", async () => {
    const { button } = await setup();

    button.click();
    expect(root.classList.contains("dark")).toBe(true);
    expect(localStorage.getItem("theme")).toBe("dark");

    button.click();
    expect(root.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem("theme")).toBe("light");
  });

  test("follows system changes until a theme is chosen", async () => {
    const { button, systemChanged } = await setup();

    systemChanged(true);
    expect(root.classList.contains("dark")).toBe(true);

    button.click();
    systemChanged(true);
    expect(root.classList.contains("dark")).toBe(false);
  });
});
