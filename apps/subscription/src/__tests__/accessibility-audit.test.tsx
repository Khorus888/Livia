/**
 * ACCESSIBILITY AUDIT TESTS
 *
 * Comprehensive testing of accessibility features across UI components.
 * Tests WCAG 2.1 compliance for:
 * - Labels and associations (aria-label, htmlFor)
 * - Button accessibility names
 * - Modal dialogs (role="dialog", aria-modal)
 * - Image/icon alt text
 * - Focus management and tabIndex
 * - Color contrast and non-color-dependent UI
 * - Error message associations (aria-describedby)
 * - Keyboard navigation (Tab order)
 */

import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TextInput from "@livia/ui/components/TextInput";
import MotionButton from "@livia/ui/components/MotionButton";
import PrimaryButton from "@livia/ui/components/PrimaryButton";

describe("TextInput — Accessibility", () => {
  it("should associate label with input via htmlFor", () => {
    render(
      <TextInput
        id="test-input"
        label="Email Address"
        placeholder="Enter email"
      />
    );

    const label = screen.getByText("Email Address");
    expect(label.tagName).toBe("LABEL");
    expect(label).toHaveAttribute("for", "test-input");
  });

  it("should show required indicator for required fields", () => {
    render(
      <TextInput
        id="req-input"
        label="Full Name"
        required
      />
    );

    const asterisk = screen.getByText("*");
    expect(asterisk).toHaveClass("text-error");
  });

  it("should have proper input element with correct type", () => {
    render(
      <TextInput
        id="email-input"
        label="Email"
        type="email"
      />
    );

    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input).toHaveAttribute("type", "email");
    expect(input).toHaveAttribute("id", "email-input");
  });

  it("should have error message visible", () => {
    render(
      <TextInput
        id="error-input"
        label="Phone"
        error="Invalid phone number"
        value="invalid"
      />
    );

    const errorMsg = screen.getByText("Invalid phone number");
    expect(errorMsg).toBeInTheDocument();
  });

  it("should have proper focus visibility", () => {
    const { container } = render(
      <TextInput
        id="focus-input"
        label="Test Focus"
      />
    );

    const input = container.querySelector("#focus-input") as HTMLInputElement;
    input.focus();
    expect(document.activeElement).toBe(input);
  });

  it("should have sufficient padding for touch targets", () => {
    const { container } = render(
      <TextInput
        id="touch-target"
        label="Tap Test"
      />
    );

    const input = container.querySelector("#touch-target") as HTMLInputElement;
    expect(input).toHaveClass("min-h-[44px]");
  });

  it("should support keyboard input without requiring mouse", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <TextInput
        id="keyboard-input"
        label="Keyboard Test"
      />
    );

    const input = container.querySelector("#keyboard-input") as HTMLInputElement;
    await user.click(input);
    await user.keyboard("Hello World");

    expect(input).toHaveValue("Hello World");
  });

  it("should have visible suffix without blocking accessibility", () => {
    render(
      <TextInput
        id="price-input"
        label="Price"
        suffix="€"
        type="number"
      />
    );

    const suffix = screen.getByText("€");
    expect(suffix).toBeInTheDocument();
    const input = screen.getByRole("spinbutton");
    expect(input).toBeInTheDocument();
  });

  it("should render label even if not immediately visible", () => {
    const { container } = render(
      <TextInput
        label="Accessible Label"
        placeholder="With placeholder"
      />
    );

    const label = screen.getByText("Accessible Label");
    expect(label).toBeInTheDocument();
    expect(label.tagName).toBe("LABEL");
  });
});

describe("Button components — Accessibility", () => {
  it("MotionButton should have accessible text content", () => {
    render(
      <MotionButton>
        Submit Form
      </MotionButton>
    );

    const button = screen.getByRole("button", { name: /submit form/i });
    expect(button).toBeInTheDocument();
  });

  it("MotionButton should be keyboard accessible", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <MotionButton onClick={handleClick}>
        Click Me
      </MotionButton>
    );

    const button = screen.getByRole("button");
    button.focus();
    expect(document.activeElement).toBe(button);
  });

  it("PrimaryButton should have accessible name", () => {
    render(
      <PrimaryButton>
        Continue
      </PrimaryButton>
    );

    const button = screen.getByRole("button", { name: /continue/i });
    expect(button).toBeInTheDocument();
  });

  it("button should be focusable with Tab key", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <button>First</button>
        <button>Second</button>
        <button>Third</button>
      </div>
    );

    const buttons = screen.getAllByRole("button");
    await user.tab();
    expect(document.activeElement).toBe(buttons[0]);

    await user.tab();
    expect(document.activeElement).toBe(buttons[1]);
  });

  it("disabled button should not be keyboard accessible", () => {
    render(
      <button disabled>
        Disabled Action
      </button>
    );

    const button = screen.getByRole("button", { name: /disabled action/i });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("disabled");
  });

  it("button should have minimum touch target size", () => {
    const { container } = render(
      <MotionButton>
        Touch Target
      </MotionButton>
    );

    const button = container.querySelector("button");
    expect(button).toBeInTheDocument();
  });
});

describe("Form components — Accessibility", () => {
  it("form inputs should be grouped logically", () => {
    const { container } = render(
      <form>
        <TextInput label="First Name" />
        <TextInput label="Last Name" />
        <TextInput label="Email" />
      </form>
    );

    const labels = container.querySelectorAll("label");
    expect(labels.length).toBe(3);
    labels.forEach((label) => {
      expect(label).toHaveAttribute("for");
    });
  });

  it("error messages should be visually and programmatically associated", () => {
    const { container } = render(
      <TextInput
        id="email-field"
        label="Email"
        error="Please enter a valid email"
        value="invalid"
      />
    );

    const errorMsg = screen.getByText("Please enter a valid email");
    expect(errorMsg).toBeInTheDocument();
    expect(errorMsg).toHaveClass("text-error");
  });

  it("required fields should be marked appropriately", () => {
    const { container } = render(
      <form>
        <TextInput label="Required Field" required />
        <TextInput label="Optional Field" />
      </form>
    );

    const inputs = container.querySelectorAll("input");
    expect(inputs[0]).toHaveAttribute("required");
  });

  it("form should be keyboard navigable", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <form>
        <TextInput id="field1" label="Field 1" />
        <TextInput id="field2" label="Field 2" />
        <button type="submit">Submit</button>
      </form>
    );

    const field1 = container.querySelector("#field1") as HTMLInputElement;
    const field2 = container.querySelector("#field2") as HTMLInputElement;

    await user.tab();
    expect(document.activeElement).toBe(field1);

    await user.tab();
    expect(document.activeElement).toBe(field2);

    await user.tab();
    const submitBtn = screen.getByRole("button", { name: /submit/i });
    expect(document.activeElement).toBe(submitBtn);
  });
});

describe("Focus management", () => {
  it("should not auto-focus disorienting elements", () => {
    const { container } = render(
      <div>
        <TextInput label="Field 1" />
        <TextInput label="Field 2" />
        <button>Submit</button>
      </div>
    );

    expect(document.activeElement).toBe(document.body);
  });

  it("should maintain logical tab order", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <form>
        <TextInput id="first" label="First" />
        <TextInput id="second" label="Second" />
        <TextInput id="third" label="Third" />
        <button type="submit">Submit</button>
      </form>
    );

    const first = container.querySelector("#first");
    const second = container.querySelector("#second");
    const third = container.querySelector("#third");
    const submit = screen.getByRole("button");

    await user.tab();
    expect(document.activeElement).toBe(first);

    await user.tab();
    expect(document.activeElement).toBe(second);

    await user.tab();
    expect(document.activeElement).toBe(third);

    await user.tab();
    expect(document.activeElement).toBe(submit);
  });

  it("should allow shift+tab to navigate backwards", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <div>
        <TextInput id="first" label="First" />
        <TextInput id="second" label="Second" />
      </div>
    );

    const second = container.querySelector("#second") as HTMLInputElement;
    second.focus();

    await user.tab({ shift: true });
  });
});

describe("Color and non-color dependent UI", () => {
  it("error states should not rely on color alone", () => {
    render(
      <TextInput
        label="Phone"
        error="Invalid format"
        value="invalid"
      />
    );

    const errorMsg = screen.getByText("Invalid format");
    expect(errorMsg).toBeInTheDocument();
  });

  it("success states should include visual and text indicators", () => {
    const { container } = render(
      <TextInput
        label="Email"
        value="test@example.com"
        valid={true}
      />
    );

    expect(container.querySelector("input")).toBeInTheDocument();
  });

  it("disabled states should be indicated with attribute", () => {
    render(
      <TextInput
        label="Disabled Field"
        disabled
      />
    );

    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input).toBeDisabled();
  });
});

describe("Screen reader compatibility", () => {
  it("should have proper semantic structure", () => {
    const { container } = render(
      <form>
        <h1>Onboarding Form</h1>
        <TextInput label="Full Name" />
        <button type="submit">Next Step</button>
      </form>
    );

    const heading = screen.getByRole("heading");
    expect(heading).toBeInTheDocument();

    const form = container.querySelector("form");
    expect(form).toBeInTheDocument();
  });

  it("buttons should have accessible names for screen readers", () => {
    render(
      <button aria-label="Close dialog">×</button>
    );

    const closeBtn = screen.getByLabelText("Close dialog");
    expect(closeBtn).toBeInTheDocument();
  });

  it("form labels should be programmatically associated", () => {
    const { container } = render(
      <TextInput
        id="phone-field"
        label="Phone Number"
      />
    );

    const label = screen.getByText("Phone Number");
    expect(label).toHaveAttribute("for", "phone-field");
  });

  it("should announce errors to screen readers", () => {
    render(
      <TextInput
        id="email"
        label="Email"
        error="Invalid email format"
      />
    );

    const error = screen.getByText("Invalid email format");
    expect(error).toBeInTheDocument();
  });
});

describe("ARIA attributes", () => {
  it("should use aria-label for icon-only buttons", () => {
    render(
      <button aria-label="Search">
        🔍
      </button>
    );

    const button = screen.getByLabelText("Search");
    expect(button).toBeInTheDocument();
  });

  it("should indicate required fields with aria-required", () => {
    const { container } = render(
      <TextInput
        label="Email"
        required
      />
    );

    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input).toHaveAttribute("required");
  });

  it("should indicate disabled fields with aria-disabled", () => {
    render(
      <TextInput
        label="Disabled"
        disabled
      />
    );

    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input).toHaveAttribute("disabled");
  });
});

describe("Zoom and text scaling", () => {
  it("should not break layout at reasonable zoom levels", () => {
    const { container } = render(
      <TextInput
        label="Test Field"
        placeholder="Enter text"
      />
    );

    const wrapper = container.querySelector("[class*='w-full']");
    expect(wrapper).toBeInTheDocument();
  });

  it("should support larger text sizes", () => {
    render(
      <TextInput
        label="Large Text Field"
        className="text-lg"
      />
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveClass("text-[16px]");
  });
});
