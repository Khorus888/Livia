"use client";

import { useRef, useEffect } from "react";
import { FlagImage } from "react-international-phone";
import { ChevronDown, Search } from "lucide-react";
import { COUNTRIES } from "../hooks/usePhoneFormat";

interface CountryPickerProps {
  countryIso2: string;
  dialCode: string;
  dropdownOpen: boolean;
  disabled: boolean;
  hasError: boolean;
  onToggle: () => void;
  onSelectCountry: (iso2: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
  filteredPreferred: (typeof COUNTRIES)[number][];
  filteredRest: (typeof COUNTRIES)[number][];
}

export default function CountryPicker({
  countryIso2,
  dialCode,
  dropdownOpen,
  disabled,
  hasError,
  onToggle,
  onSelectCountry,
  search,
  onSearchChange,
  filteredPreferred,
  filteredRest,
}: CountryPickerProps) {
  const searchRef = useRef<HTMLInputElement>(null);

  /* ── Focus search on open ── */
  useEffect(() => {
    if (dropdownOpen) {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [dropdownOpen]);

  /* ── Country list item ── */
  const renderCountryItem = (
    c: (typeof COUNTRIES)[number],
    isSelected: boolean
  ) => (
    <button
      key={c.iso2}
      type="button"
      onClick={() => onSelectCountry(c.iso2)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors duration-100 ${
        isSelected ? "bg-[var(--color-primary-light)]" : "hover:bg-[var(--color-surface-secondary)]"
      }`}
    >
      <FlagImage iso2={c.iso2} size="24px" />
      <span className="flex-1 text-[14px] text-[var(--color-text-primary)] truncate">
        {c.name}
      </span>
      <span className="text-[13px] text-[var(--color-text-tertiary)] shrink-0">
        +{c.dialCode}
      </span>
    </button>
  );

  return (
    <>
      {/* ── Country selector button ── */}
      <button
        type="button"
        onClick={onToggle}
        disabled={disabled}
        className={`flex items-center gap-1.5 h-[52px] px-3 shrink-0 bg-[var(--color-surface-card)] transition-all duration-200 cursor-pointer ${
          hasError
            ? "rounded-l-[12px] border-0"
            : `rounded-l-[16px] border border-r-0 ${
                dropdownOpen
                  ? "border-[var(--color-primary)]"
                  : "border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
              }`
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        <FlagImage iso2={countryIso2} size="24px" />
        <span className="text-[14px] font-medium text-[var(--color-text-primary)]">
          +{dialCode}
        </span>
        <ChevronDown
          size={14}
          className={`text-[var(--color-text-tertiary)] transition-transform duration-200 ${
            dropdownOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* ── Searchable Dropdown ── */}
      {dropdownOpen && (
        <div className="absolute left-0 top-[calc(100%+6px)] w-full bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-2xl shadow-[var(--shadow-elevated)] z-50 overflow-hidden">
          {/* Search bar */}
          <div className="px-3 py-2.5 border-b border-[rgb(var(--color-border)_/_0.6)]">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)]"
              />
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Rechercher un pays..."
                className="w-full pl-9 pr-3 py-2 text-[14px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] bg-[var(--color-surface-low)] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary)_/_0.15)]"
              />
            </div>
          </div>

          {/* Country list */}
          <div className="max-h-[240px] overflow-y-auto overscroll-contain">
            {filteredPreferred.length > 0 && (
              <>
                {filteredPreferred.map((c) =>
                  renderCountryItem(c, c.iso2 === countryIso2)
                )}
                <div className="h-px bg-[rgb(var(--color-border)_/_0.6)] mx-3" />
              </>
            )}

            {filteredRest.length > 0 ? (
              filteredRest.map((c) =>
                renderCountryItem(c, c.iso2 === countryIso2)
              )
            ) : (
              <p className="px-4 py-6 text-[13px] text-[var(--color-text-tertiary)] text-center">
                Aucun pays trouvé
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
