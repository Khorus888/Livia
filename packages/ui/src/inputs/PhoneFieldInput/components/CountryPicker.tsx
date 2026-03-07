"use client";

import { useRef, useEffect, useState, useCallback } from "react";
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
  const countryListRef = useRef<HTMLDivElement>(null);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  /* ── Build flattened list of countries for keyboard navigation ── */
  const allCountries = [...filteredPreferred, ...filteredRest];

  /* ── Focus search on open ── */
  useEffect(() => {
    if (dropdownOpen) {
      setTimeout(() => searchRef.current?.focus(), 50);
      setHighlightedIndex(-1);
    }
  }, [dropdownOpen]);

  /* ── Handle keyboard navigation in dropdown ── */
  const handleSearchKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (!dropdownOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        // Close dropdown on Escape
        onToggle();
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < allCountries.length - 1 ? prev + 1 : 0
        );
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev <= 0 ? allCountries.length - 1 : prev - 1
        );
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < allCountries.length) {
          onSelectCountry(allCountries[highlightedIndex].iso2);
        }
        return;
      }

      // Type-ahead: jump to country starting with typed letter
      if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
        const letter = e.key.toLowerCase();
        const nextIndex = allCountries.findIndex((c) =>
          c.name.toLowerCase().startsWith(letter)
        );
        if (nextIndex >= 0) {
          setHighlightedIndex(nextIndex);
        }
      }
    },
    [dropdownOpen, allCountries, highlightedIndex, onToggle, onSelectCountry]
  );

  /* ── Scroll highlighted item into view ── */
  useEffect(() => {
    if (highlightedIndex >= 0 && countryListRef.current) {
      const countryButtons = countryListRef.current.querySelectorAll(
        'button[data-country-item="true"]'
      );
      const highlightedButton = countryButtons[highlightedIndex] as HTMLElement;
      if (highlightedButton) {
        highlightedButton.scrollIntoView({ block: "nearest" });
      }
    }
  }, [highlightedIndex]);

  /* ── Country list item ── */
  const renderCountryItem = (
    c: (typeof COUNTRIES)[number],
    isSelected: boolean,
    isHighlighted: boolean,
    index: number
  ) => (
    <button
      key={c.iso2}
      data-country-item="true"
      type="button"
      onClick={() => onSelectCountry(c.iso2)}
      onMouseEnter={() => setHighlightedIndex(index)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors duration-100 min-h-[44px] ${
        isSelected ? "bg-[var(--color-primary-light)]" : ""
      } ${
        isHighlighted ? "bg-[var(--color-surface-secondary)]" : "hover:bg-[var(--color-surface-secondary)]"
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
                onKeyDown={handleSearchKeyDown}
                placeholder="Rechercher un pays..."
                className="w-full pl-9 pr-3 py-2 text-[14px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] bg-[var(--color-surface-low)] rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary)_/_0.15)]"
                aria-label="Rechercher un pays"
                role="combobox"
                aria-expanded="true"
                aria-controls="country-list"
              />
            </div>
          </div>

          {/* Country list */}
          <div
            ref={countryListRef}
            id="country-list"
            className="max-h-[240px] overflow-y-auto overscroll-contain"
            role="listbox"
          >
            {filteredPreferred.length > 0 && (
              <>
                {filteredPreferred.map((c, idx) =>
                  renderCountryItem(c, c.iso2 === countryIso2, highlightedIndex === idx, idx)
                )}
                <div className="h-px bg-[rgb(var(--color-border)_/_0.6)] mx-3" />
              </>
            )}

            {filteredRest.length > 0 ? (
              filteredRest.map((c, idx) => {
                const absoluteIndex = filteredPreferred.length + (filteredPreferred.length > 0 ? 1 : 0) + idx;
                return renderCountryItem(c, c.iso2 === countryIso2, highlightedIndex === absoluteIndex, absoluteIndex);
              })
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
