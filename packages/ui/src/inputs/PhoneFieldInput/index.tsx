"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
  useId,
} from "react";
import "react-international-phone/style.css";
import { COUNTRIES, PREFERRED, stripToLocal, formatLocal } from "./hooks/usePhoneFormat";
import CountryPicker from "./components/CountryPicker";
import AnimatedCheck from "../../components/AnimatedCheck";

interface PhoneFieldInputProps {
  label?: string;
  value: string;
  onChange: (phone: string) => void;
  error?: string;
  valid?: boolean;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
}

/* ══════════════════════════════════════════════
   PhoneFieldInput — International phone input

   ● Country selector shows flag + dial code
   ● Input shows ONLY the local number (no +33)
   ● Accepts 0618..., 618..., +33618..., +330618...
   ● Normalises to E.164 format for onChange
   ● Searchable country dropdown
   ● AnimatedCheck when valid
   ══════════════════════════════════════════════ */
export default function PhoneFieldInput({
  label,
  value,
  onChange,
  error,
  valid = false,
  required = false,
  disabled = false,
  placeholder = "6 12 34 56 78",
}: PhoneFieldInputProps) {
  const id = useId();
  const hasError = !!error;
  const showCheck = !hasError && valid;

  /* ── Country state ── */
  const [countryIso2, setCountryIso2] = useState("fr");
  const country = useMemo(
    () => COUNTRIES.find((c) => c.iso2 === countryIso2) || COUNTRIES[0],
    [countryIso2]
  );
  const dialCode = country.dialCode;

  /* ── Local number state (what's displayed in the input) ── */
  const [localDisplay, setLocalDisplay] = useState(() =>
    formatLocal(stripToLocal(value, dialCode))
  );
  const inputRef = useRef<HTMLInputElement>(null);

  /* ── Dropdown state ── */
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  /* ── Sync incoming value → local display ── */
  useEffect(() => {
    const local = stripToLocal(value, dialCode);
    const currentLocal = localDisplay.replace(/\D/g, "");
    // Only update if actually different (avoid cursor jump)
    if (local !== currentLocal) {
      setLocalDisplay(formatLocal(local));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, dialCode]);

  /* ── Handle input change ── */
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;

      // If user pastes something with +XX prefix, strip it
      const local = stripToLocal(raw, dialCode);

      // Limit to reasonable length (max 12 local digits)
      const limited = local.slice(0, 12);

      setLocalDisplay(formatLocal(limited));

      // Emit E.164: +{dialCode}{localDigits}
      if (limited.length > 0) {
        onChange("+" + dialCode + limited);
      } else {
        onChange("+" + dialCode);
      }
    },
    [dialCode, onChange]
  );

  /* ── Close dropdown on outside click ── */
  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
        setSearch("");
      }
    };

    /* Small delay prevents the same click that opened the dropdown from closing it */
    const tid = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 0);

    return () => {
      clearTimeout(tid);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  /* ── Filtered countries ── */
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) {
      const preferred = COUNTRIES.filter((c) => PREFERRED.includes(c.iso2));
      const rest = COUNTRIES.filter((c) => !PREFERRED.includes(c.iso2));
      return { preferred, rest };
    }
    const matches = COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.includes(q) ||
        c.iso2.includes(q)
    );
    return { preferred: [], rest: matches };
  }, [search]);

  const selectCountry = useCallback(
    (iso2: string) => {
      const newCountry = COUNTRIES.find((c) => c.iso2 === iso2);
      if (!newCountry) return;
      setCountryIso2(iso2);
      setDropdownOpen(false);
      setSearch("");

      // Re-emit with new dial code
      const localDigits = localDisplay.replace(/\D/g, "");
      if (localDigits.length > 0) {
        onChange("+" + newCountry.dialCode + localDigits);
      } else {
        onChange("+" + newCountry.dialCode);
      }

      // Focus input after selection
      setTimeout(() => inputRef.current?.focus(), 50);
    },
    [localDisplay, onChange]
  );

  const toggleDropdown = useCallback(() => {
    if (disabled) return;
    setDropdownOpen((prev) => !prev);
    setSearch("");
  }, [disabled]);

  return (
    <div className="w-full" ref={containerRef}>
      {label && (
        <label htmlFor={id} className="block text-[13px] font-medium text-[var(--color-text-primary)] mb-1.5">
          {label}
          {required && <span className="text-[var(--color-error)] ml-0.5">*</span>}
        </label>
      )}

      {/* Wrapper — pink bg when error */}
      <div
        className={`rounded-[16px] transition-colors duration-200 ${
          hasError ? "bg-[var(--color-error-light)] p-2" : ""
        }`}
      >
        <div className="relative flex">
          {/* ── Country picker (button + dropdown) ── */}
          <CountryPicker
            countryIso2={countryIso2}
            dialCode={dialCode}
            dropdownOpen={dropdownOpen}
            disabled={disabled}
            hasError={hasError}
            onToggle={toggleDropdown}
            onSelectCountry={selectCountry}
            search={search}
            onSearchChange={setSearch}
            filteredPreferred={filtered.preferred}
            filteredRest={filtered.rest}
          />

          {/* ── Phone input (local number only) ── */}
          <input
            ref={inputRef}
            id={id}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            name="phone"
            value={localDisplay}
            onChange={handleInputChange}
            disabled={disabled}
            placeholder={placeholder}
            className={`flex-1 min-w-0 h-[52px] px-4 text-[16px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] bg-[var(--color-surface-card)] transition-all duration-200 focus:outline-none ${
              hasError
                ? "rounded-r-[12px] border-0 focus:ring-2 focus:ring-[rgb(var(--color-error)_/_0.2)]"
                : `rounded-r-[16px] border border-l-0 ${
                    dropdownOpen
                      ? "border-[var(--color-primary)]"
                      : "border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
                  } focus:ring-2 focus:ring-[rgb(var(--color-primary)_/_0.15)] focus:border-[var(--color-border-focus)]`
            } ${showCheck ? "pr-12" : ""} ${
              disabled ? "opacity-50 cursor-not-allowed" : ""
            }`}
          />

          {/* ── Animated check ── */}
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 leading-[0]">
            <AnimatedCheck show={showCheck} size={22} />
          </span>
        </div>

        {/* Error message */}
        {hasError && (
          <p className="text-[13px] text-[var(--color-error)] leading-snug font-medium mt-2 px-2 pb-0.5">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
