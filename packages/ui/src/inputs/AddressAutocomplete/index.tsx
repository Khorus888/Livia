"use client";

import React, {
  InputHTMLAttributes,
  useEffect,
  useRef,
  useId,
} from "react";
import { Loader2 } from "lucide-react";
import { useAddressFetch, type SelectionData } from "./hooks/useAddressFetch";
import { SuggestionsList } from "./components/SuggestionsList";
import AnimatedCheck from "../../components/AnimatedCheck";

interface AddressAutocompleteProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "onSelect"> {
  label?: string;
  error?: string;
  valid?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onSelect?: (data: SelectionData) => void;
  onBlur?: () => void;
}

/* ══════════════════════════════════════════════
   AddressAutocomplete — API adresse.data.gouv.fr

   Hybrid controlled: internal state for responsive
   typing + syncs FROM parent only when idle.
   Street number extracted from `label` (reliable).
   Browser autocomplete enabled < 5 chars, then off.
   ══════════════════════════════════════════════ */
const AddressAutocomplete = React.forwardRef<
  HTMLInputElement,
  AddressAutocompleteProps
>(
  (
    {
      label,
      error,
      valid = false,
      onChange,
      onSelect,
      value: externalValue,
      placeholder = "Commencez à taper votre adresse...",
      required = false,
      className = "",
      ...props
    },
    ref
  ) => {
    const id = useId();
    const {
      inputValue,
      suggestions,
      isLoading,
      isOpen,
      setIsOpen,
      highlightedIndex,
      handleInputChange,
      handleSelectSuggestion,
      handleKeyDown,
    } = useAddressFetch({
      onChange,
      onSelect,
      externalValue,
    });

    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Merge refs
    useEffect(() => {
      if (ref) {
        if (typeof ref === "function") {
          ref(inputRef.current);
        } else {
          ref.current = inputRef.current;
        }
      }
    }, [ref]);

    // Click outside to close dropdown
    useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(e.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
          document.removeEventListener("mousedown", handleClickOutside);
        };
      }
    }, [isOpen, setIsOpen]);

    const hasError = !!error;
    const showCheck = !hasError && valid;

    // Browser autocomplete: enabled for < 5 chars (pre-fill), off after (our API takes over)
    const browserAutocomplete = inputValue.length < 5 ? "street-address" : "off";

    return (
      <div className="w-full relative" ref={containerRef} {...(hasError ? { "data-field-error": "" } : {})}>
        {label && (
          <label htmlFor={id} className="block text-[13px] font-medium text-text-primary mb-1.5">
            {label}
            {required && <span className="text-error ml-0.5">*</span>}
          </label>
        )}

        {/* Wrapper — pink bg only when error */}
        <div
          className={`rounded-[16px] transition-colors duration-200 ${
            hasError ? "bg-error-light p-2" : ""
          }`}
        >
          {/* Input container */}
          <div className="relative">
            <input
              ref={inputRef}
              id={id}
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={() => inputValue.length >= 3 && suggestions.length > 0 && setIsOpen(true)}
              placeholder={placeholder}
              autoComplete={browserAutocomplete}
              autoCorrect="off"
              spellCheck={false}
              role="combobox"
              aria-expanded={isOpen && suggestions.length > 0}
              aria-autocomplete="list"
              aria-controls="address-suggestions-listbox"
              aria-activedescendant={
                highlightedIndex >= 0 ? `address-suggestion-${highlightedIndex}` : undefined
              }
              className={`w-full px-5 py-3.5 text-[15px] text-text-primary placeholder:text-text-tertiary bg-surface-card transition-default focus:outline-none ${
                hasError
                  ? "rounded-[12px] border-0 focus:ring-2 focus:ring-error/20"
                  : "rounded-[14px] border border-border hover:border-border-hover focus:ring-2 focus:ring-primary/15 focus:border-border-focus"
              } ${showCheck ? "pr-12" : ""} ${className}`}
              {...props}
            />

            {/* Loading indicator */}
            {isLoading && (
              <span className="absolute right-4 top-1/2 -translate-y-1/2">
                <Loader2 size={18} className="animate-spin text-text-secondary" />
              </span>
            )}

            {/* Animated check */}
            {!isLoading && (
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 leading-[0]">
                <AnimatedCheck show={showCheck} size={22} />
              </span>
            )}
          </div>

          {/* Error message */}
          {hasError && (
            <p className="text-[13px] text-error leading-snug font-medium mt-2 px-2 pb-0.5">
              {error}
            </p>
          )}
        </div>

        {/* Dropdown with suggestions */}
        <SuggestionsList
          isOpen={isOpen}
          suggestions={suggestions}
          highlightedIndex={highlightedIndex}
          onSelect={handleSelectSuggestion}
        />
      </div>
    );
  }
);

AddressAutocomplete.displayName = "AddressAutocomplete";

export default AddressAutocomplete;
