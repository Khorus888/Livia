/**
 * CONTRACT CARD — State machine & Interaction
 *
 * Angle: Test du composant métier clé de la page signature.
 * 3 états (closed/open/validated), scroll gate, checkbox activation.
 * Non testé dans la suite existante.
 */
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ContractCard from "@/components/ContractCard";
import type { ContractDocument } from "@/lib/contractContent";
import { FileText } from "lucide-react";

/* ── Mock document ── */
const mockDoc: ContractDocument = {
  id: "test-doc",
  title: "Conditions Générales",
  icon: FileText,
  summaryPoints: [
    "Point résumé 1",
    "Point résumé 2",
  ],
  sections: [
    {
      heading: "Article 1",
      paragraphs: ["Paragraphe légal du premier article."],
    },
    {
      heading: "Article 2",
      paragraphs: ["Paragraphe légal du deuxième article."],
    },
  ],
  acceptLabel: "J'ai lu et j'accepte les conditions",
};

describe("ContractCard", () => {
  /* ── Closed state ── */
  describe("state: closed", () => {
    it("renders title and document number", () => {
      render(
        <ContractCard
          document={mockDoc}
          state="closed"
          onToggle={() => {}}
          onAccept={() => {}}
          accepted={false}
          index={1}
        />
      );
      expect(screen.getByText("Conditions Générales")).toBeInTheDocument();
      expect(screen.getByText("Document 1")).toBeInTheDocument();
    });

    it("does NOT render body content when closed", () => {
      render(
        <ContractCard
          document={mockDoc}
          state="closed"
          onToggle={() => {}}
          onAccept={() => {}}
          accepted={false}
          index={1}
        />
      );
      expect(screen.queryByText("Article 1")).not.toBeInTheDocument();
    });

    it("calls onToggle when header is clicked", async () => {
      const onToggle = vi.fn();
      render(
        <ContractCard
          document={mockDoc}
          state="closed"
          onToggle={onToggle}
          onAccept={() => {}}
          accepted={false}
          index={1}
        />
      );
      fireEvent.click(screen.getByText("Conditions Générales"));
      expect(onToggle).toHaveBeenCalledTimes(1);
    });

    it("header button has aria-expanded=false when closed", () => {
      render(
        <ContractCard
          document={mockDoc}
          state="closed"
          onToggle={() => {}}
          onAccept={() => {}}
          accepted={false}
          index={1}
        />
      );
      const btn = screen.getByRole("button");
      expect(btn).toHaveAttribute("aria-expanded", "false");
    });
  });

  /* ── Open state ── */
  describe("state: open", () => {
    it("renders body content (summary points + sections)", () => {
      render(
        <ContractCard
          document={mockDoc}
          state="open"
          onToggle={() => {}}
          onAccept={() => {}}
          accepted={false}
          index={2}
        />
      );
      expect(screen.getByText("Point résumé 1")).toBeInTheDocument();
      expect(screen.getByText("Point résumé 2")).toBeInTheDocument();
      expect(screen.getByText("Article 1")).toBeInTheDocument();
      expect(screen.getByText("Paragraphe légal du premier article.")).toBeInTheDocument();
    });

    it("header button has aria-expanded=true when open", () => {
      render(
        <ContractCard
          document={mockDoc}
          state="open"
          onToggle={() => {}}
          onAccept={() => {}}
          accepted={false}
          index={1}
        />
      );
      // Find the header button (first button in the card)
      const buttons = screen.getAllByRole("button");
      const headerBtn = buttons.find(
        (b) => b.getAttribute("aria-expanded") !== null
      );
      expect(headerBtn).toHaveAttribute("aria-expanded", "true");
    });

    it("shows accept label text", () => {
      render(
        <ContractCard
          document={mockDoc}
          state="open"
          onToggle={() => {}}
          onAccept={() => {}}
          accepted={false}
          index={1}
        />
      );
      expect(
        screen.getByText("J'ai lu et j'accepte les conditions")
      ).toBeInTheDocument();
    });
  });

  /* ── Validated state ── */
  describe("state: validated", () => {
    it("does NOT render body content when validated and closed", () => {
      render(
        <ContractCard
          document={mockDoc}
          state="validated"
          onToggle={() => {}}
          onAccept={() => {}}
          accepted={true}
          index={1}
        />
      );
      expect(screen.queryByText("Article 1")).not.toBeInTheDocument();
    });

    it("still shows title when validated", () => {
      render(
        <ContractCard
          document={mockDoc}
          state="validated"
          onToggle={() => {}}
          onAccept={() => {}}
          accepted={true}
          index={1}
        />
      );
      expect(screen.getByText("Conditions Générales")).toBeInTheDocument();
    });
  });

  /* ── Scroll gate behavior ── */
  describe("scroll gate / checkbox", () => {
    it("shows checkbox with accept label when content fits (jsdom: scrollHeight=0)", () => {
      // In jsdom, scrollHeight === clientHeight === 0, so the component
      // considers content as fully scrolled → shows real checkbox
      render(
        <ContractCard
          document={mockDoc}
          state="open"
          onToggle={() => {}}
          onAccept={() => {}}
          accepted={false}
          index={1}
        />
      );
      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).toHaveAttribute("aria-checked", "false");
    });

    it("calls onAccept when checkbox is toggled", () => {
      const onAccept = vi.fn();
      render(
        <ContractCard
          document={mockDoc}
          state="open"
          onToggle={() => {}}
          onAccept={onAccept}
          accepted={false}
          index={1}
        />
      );
      fireEvent.click(screen.getByRole("checkbox"));
      expect(onAccept).toHaveBeenCalledWith(true);
    });
  });

  /* ── Index display ── */
  describe("index display", () => {
    it.each([1, 2, 3, 5])(
      "shows 'Document %i'",
      (idx) => {
        render(
          <ContractCard
            document={mockDoc}
            state="closed"
            onToggle={() => {}}
            onAccept={() => {}}
            accepted={false}
            index={idx}
          />
        );
        expect(screen.getByText(`Document ${idx}`)).toBeInTheDocument();
      }
    );
  });
});
