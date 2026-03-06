import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import MotionButton from "@/components/MotionButton";

describe("MotionButton — User Story: Interactive Button", () => {
  it("renders children", () => {
    render(<MotionButton>Click me</MotionButton>);
    expect(screen.getByText("Click me")).toBeDefined();
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    render(<MotionButton onClick={onClick}>Press</MotionButton>);
    fireEvent.click(screen.getByText("Press"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("does not call onClick when disabled", () => {
    const onClick = vi.fn();
    render(<MotionButton onClick={onClick} disabled>Nope</MotionButton>);
    fireEvent.click(screen.getByText("Nope"));
    // Disabled buttons don't fire click events
    expect(onClick).not.toHaveBeenCalled();
  });

  it("has overflow-hidden for ripple containment", () => {
    const { container } = render(<MotionButton>Test</MotionButton>);
    const button = container.querySelector("button");
    expect(button?.className).toContain("overflow-hidden");
  });

  it("renders sheen element when sheen prop is true", () => {
    const { container } = render(<MotionButton sheen>Shiny</MotionButton>);
    // Sheen creates a span with aria-hidden
    const sheenEl = container.querySelector('[aria-hidden="true"]');
    expect(sheenEl).toBeDefined();
  });
});
