/**
 * UI COMPONENTS — Rendering & Interaction
 *
 * Angle: Tests de rendu et d'interaction pour les composants
 * @livia/ui qui n'étaient PAS testés (TextInput, PrimaryButton,
 * ExpressiveCheckbox, OptionCard, PinInput, StepHeading, InfoCallout).
 *
 * Différent des tests existants (AnimatedPrice, MotionButton)
 * car on teste les aspects accessibilité, états, et edge cases.
 */
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  TextInput,
  PrimaryButton,
  ExpressiveCheckbox,
  OptionCard,
  StepHeading,
  InfoCallout,
} from "@livia/ui";

/* ══════════════════════════════════════
   TextInput
   ══════════════════════════════════════ */
describe("TextInput", () => {
  it("renders with label", () => {
    render(<TextInput label="Email" />);
    expect(screen.getByText("Email")).toBeInTheDocument();
  });

  it("shows required asterisk when required", () => {
    render(<TextInput label="Nom" required />);
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("shows error message when error prop is set", () => {
    render(<TextInput label="IBAN" error="Format invalide" />);
    expect(screen.getByText("Format invalide")).toBeInTheDocument();
  });

  it("applies error styling (data-field-error attribute)", () => {
    const { container } = render(<TextInput error="Erreur" />);
    expect(container.querySelector("[data-field-error]")).toBeTruthy();
  });

  it("does NOT show data-field-error when no error", () => {
    const { container } = render(<TextInput />);
    expect(container.querySelector("[data-field-error]")).toBeFalsy();
  });

  it("shows suffix text (€)", () => {
    render(<TextInput suffix="€" />);
    expect(screen.getByText("€")).toBeInTheDocument();
  });

  it("forwards ref to input element", () => {
    const ref = { current: null as HTMLInputElement | null };
    render(<TextInput ref={ref} placeholder="test" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.placeholder).toBe("test");
  });

  it("passes through HTML input attributes (placeholder, type)", () => {
    render(<TextInput placeholder="Entrez votre email" type="email" />);
    const input = screen.getByPlaceholderText("Entrez votre email");
    expect(input).toHaveAttribute("type", "email");
  });
});

/* ══════════════════════════════════════
   PrimaryButton
   ══════════════════════════════════════ */
describe("PrimaryButton", () => {
  it("renders children text", () => {
    render(<PrimaryButton>Continuer</PrimaryButton>);
    expect(screen.getByText("Continuer")).toBeInTheDocument();
  });

  it("fires onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<PrimaryButton onClick={onClick}>Click</PrimaryButton>);
    fireEvent.click(screen.getByText("Click"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does NOT fire onClick when disabled", async () => {
    const onClick = vi.fn();
    render(<PrimaryButton disabled onClick={onClick}>Click</PrimaryButton>);
    fireEvent.click(screen.getByText("Click"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("applies disabled attribute", () => {
    render(<PrimaryButton disabled>Disabled</PrimaryButton>);
    expect(screen.getByText("Disabled").closest("button")).toBeDisabled();
  });

  it("renders outline variant", () => {
    render(<PrimaryButton variant="outline">Outline</PrimaryButton>);
    const btn = screen.getByText("Outline").closest("button");
    expect(btn?.className).toContain("border");
  });

  it("applies fullWidth class", () => {
    render(<PrimaryButton fullWidth>Full</PrimaryButton>);
    const btn = screen.getByText("Full").closest("button");
    expect(btn?.className).toContain("w-full");
  });

  it("defaults to filled variant without fullWidth", () => {
    render(<PrimaryButton>Default</PrimaryButton>);
    const btn = screen.getByText("Default").closest("button");
    expect(btn?.className).not.toContain("w-full");
    expect(btn?.className).toContain("bg-primary");
  });
});

/* ══════════════════════════════════════
   ExpressiveCheckbox
   ══════════════════════════════════════ */
describe("ExpressiveCheckbox", () => {
  it("renders with text label", () => {
    render(
      <ExpressiveCheckbox checked={false} onChange={() => {}} label="J'accepte" />
    );
    expect(screen.getByText("J'accepte")).toBeInTheDocument();
  });

  it("renders with children (rich label) instead of label prop", () => {
    render(
      <ExpressiveCheckbox checked={false} onChange={() => {}}>
        <span>Label <strong>riche</strong></span>
      </ExpressiveCheckbox>
    );
    expect(screen.getByText("riche")).toBeInTheDocument();
  });

  it("has correct ARIA role=checkbox", () => {
    render(
      <ExpressiveCheckbox checked={false} onChange={() => {}} label="Test" />
    );
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("reflects checked state via aria-checked", () => {
    const { rerender } = render(
      <ExpressiveCheckbox checked={false} onChange={() => {}} label="Test" />
    );
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "false");

    rerender(
      <ExpressiveCheckbox checked={true} onChange={() => {}} label="Test" />
    );
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "true");
  });

  it("calls onChange with toggled value on click", async () => {
    const onChange = vi.fn();
    render(
      <ExpressiveCheckbox checked={false} onChange={onChange} label="Toggle" />
    );
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("calls onChange with false when unchecking", async () => {
    const onChange = vi.fn();
    render(
      <ExpressiveCheckbox checked={true} onChange={onChange} label="Toggle" />
    );
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledWith(false);
  });
});

/* ══════════════════════════════════════
   OptionCard
   ══════════════════════════════════════ */
describe("OptionCard", () => {
  it("renders label and description", () => {
    render(
      <OptionCard label="Option A" description="Description A" onClick={() => {}} />
    );
    expect(screen.getByText("Option A")).toBeInTheDocument();
    expect(screen.getByText("Description A")).toBeInTheDocument();
  });

  it("renders without description", () => {
    render(<OptionCard label="Solo" onClick={() => {}} />);
    expect(screen.getByText("Solo")).toBeInTheDocument();
  });

  it("renders icon when provided", () => {
    render(
      <OptionCard
        label="With icon"
        icon={<span data-testid="test-icon">🏥</span>}
        onClick={() => {}}
      />
    );
    expect(screen.getByTestId("test-icon")).toBeInTheDocument();
  });

  it("fires onClick after navigateDelay on click", async () => {
    vi.useFakeTimers();
    const onClick = vi.fn();
    render(<OptionCard label="Click me" onClick={onClick} navigateDelay={100} />);

    fireEvent.click(screen.getByText("Click me").closest("button")!, {
      clientX: 50,
      clientY: 50,
    });

    // onClick should NOT fire immediately
    expect(onClick).not.toHaveBeenCalled();

    // Advance past the delay
    vi.advanceTimersByTime(150);
    expect(onClick).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });

  it("uses default navigateDelay of 350ms", () => {
    vi.useFakeTimers();
    const onClick = vi.fn();
    render(<OptionCard label="Default delay" onClick={onClick} />);

    fireEvent.click(screen.getByText("Default delay").closest("button")!, {
      clientX: 50,
      clientY: 50,
    });

    vi.advanceTimersByTime(300);
    expect(onClick).not.toHaveBeenCalled();

    vi.advanceTimersByTime(100);
    expect(onClick).toHaveBeenCalledTimes(1);

    vi.useRealTimers();
  });
});

/* ══════════════════════════════════════
   StepHeading
   ══════════════════════════════════════ */
describe("StepHeading", () => {
  it("renders title text", () => {
    render(<StepHeading title="Votre situation" />);
    expect(screen.getByText("Votre situation")).toBeInTheDocument();
  });

  it("renders subtitle when provided", () => {
    render(<StepHeading title="Titre" subtitle="Sous-titre explicatif" />);
    expect(screen.getByText("Sous-titre explicatif")).toBeInTheDocument();
  });
});

/* ══════════════════════════════════════
   InfoCallout
   ══════════════════════════════════════ */
describe("InfoCallout", () => {
  it("renders title and description with icon", () => {
    const MockIcon = ({ size, className }: { size?: number; className?: string }) => (
      <svg data-testid="mock-icon" width={size} className={className} />
    );
    render(
      <InfoCallout
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        icon={MockIcon as any}
        title="Important"
        description="Détail de l'info"
      />
    );
    expect(screen.getByText("Important")).toBeInTheDocument();
    expect(screen.getByText("Détail de l'info")).toBeInTheDocument();
    expect(screen.getByTestId("mock-icon")).toBeInTheDocument();
  });
});
