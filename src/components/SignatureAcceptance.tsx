"use client";

interface AcceptanceItem {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
}

interface SignatureAcceptanceProps {
  items: AcceptanceItem[];
}

/**
 * Groupe de cases à cocher d'acceptation (CGV, SEPA, renonciation).
 * Pattern réutilisable pour tout consentement multi-checkbox.
 */
export default function SignatureAcceptance({ items }: SignatureAcceptanceProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <label
          key={item.id}
          className="flex items-start gap-3 cursor-pointer group"
        >
          <input
            type="checkbox"
            checked={item.checked}
            onChange={(e) => item.onChange(e.target.checked)}
            className="w-5 h-5 rounded border-border text-primary focus:ring-primary/20 accent-primary mt-0.5 shrink-0"
          />
          <span className="text-[13px] text-text-primary leading-relaxed">
            {item.label}
          </span>
        </label>
      ))}
    </div>
  );
}
