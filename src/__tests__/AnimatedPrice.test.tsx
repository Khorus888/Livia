import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import AnimatedPrice from "@/components/AnimatedPrice";

describe("AnimatedPrice — User Story: Price Display", () => {
  it("renders the correct digits for a simple price", () => {
    const { container } = render(<AnimatedPrice value={54} />);
    // Should contain digits 5 and 4
    const text = container.textContent;
    expect(text).toContain("5");
    expect(text).toContain("4");
    expect(text).toContain("€");
  });

  it("renders a 3-digit price correctly", () => {
    const { container } = render(<AnimatedPrice value={134} />);
    const text = container.textContent;
    expect(text).toContain("1");
    expect(text).toContain("3");
    expect(text).toContain("4");
  });

  it("renders custom suffix", () => {
    const { container } = render(<AnimatedPrice value={54} suffix="€/mois" />);
    expect(container.textContent).toContain("€/mois");
  });

  it("does not crash with 0", () => {
    const { container } = render(<AnimatedPrice value={0} />);
    expect(container.textContent).toContain("0");
  });
});
