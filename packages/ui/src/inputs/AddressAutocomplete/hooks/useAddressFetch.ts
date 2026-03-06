import {
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

export interface ApiFeature {
  properties: {
    label: string;
    name?: string;
    housenumber?: string;
    postcode: string;
    city: string;
    context?: string;
  };
}

export interface ApiResponse {
  features: ApiFeature[];
}

export interface SelectionData {
  label: string;
  street: string;
  postcode: string;
  city: string;
  country: string;
}

interface UseAddressFetchProps {
  onChange?: (value: string) => void;
  onSelect?: (data: SelectionData) => void;
  externalValue?: string;
}

interface UseAddressFetchReturn {
  inputValue: string;
  suggestions: ApiFeature[];
  isLoading: boolean;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  highlightedIndex: number;
  setHighlightedIndex: (value: number) => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSelectSuggestion: (feature: ApiFeature) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

export function useAddressFetch({
  onChange,
  onSelect,
  externalValue,
}: UseAddressFetchProps): UseAddressFetchReturn {
  const [inputValue, setInputValue] = useState(
    typeof externalValue === "string" ? externalValue : ""
  );
  const [suggestions, setSuggestions] = useState<ApiFeature[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  // Flag: true while user is actively typing (prevents external sync stomping)
  const isTypingRef = useRef(false);
  const typingTimerRef = useRef<NodeJS.Timeout>();
  const debounceTimerRef = useRef<NodeJS.Timeout>();

  // Sync FROM external value — only when NOT actively typing
  useEffect(() => {
    if (
      typeof externalValue === "string" &&
      externalValue !== inputValue &&
      !isTypingRef.current
    ) {
      setInputValue(externalValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalValue]);

  // Fetch suggestions from API
  const fetchSuggestions = useCallback(async (query: string) => {
    if (query.length < 3) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    try {
      setIsLoading(true);
      const response = await fetch(
        `https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(query)}&limit=5`,
        { signal: AbortSignal.timeout(5000) }
      );

      if (!response.ok) throw new Error(`API error: ${response.status}`);

      const data: ApiResponse = await response.json();
      setSuggestions(data.features || []);
      setIsOpen(true);
      setHighlightedIndex(-1);
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== "AbortError") {
        if (process.env.NODE_ENV !== "production") {
          console.error("Address autocomplete error:", err.message);
        }
      }
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Input change — responsive local state + debounced API
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;

      // Mark as typing — blocks external sync for 500ms after last keystroke
      isTypingRef.current = true;
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      typingTimerRef.current = setTimeout(() => {
        isTypingRef.current = false;
      }, 500);

      setInputValue(value);
      onChange?.(value);

      // Clear existing debounce timer
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      // Debounce API call by 300ms
      debounceTimerRef.current = setTimeout(() => {
        fetchSuggestions(value);
      }, 300);
    },
    [onChange, fetchSuggestions]
  );

  // Handle suggestion selection
  const handleSelectSuggestion = useCallback(
    (feature: ApiFeature) => {
      const { label: fullLabel, name, housenumber, postcode, city } =
        feature.properties;

      // Build street from the API `label` — most reliable source.
      // label = "418 Allee de la Plage d'Arthur 13920 Saint-Mitre-les-Remparts"
      // Strip the postcode + city suffix → "418 Allee de la Plage d'Arthur"
      let streetValue: string;

      if (postcode && city) {
        const suffixRegex = new RegExp(
          `\\s*${postcode.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s+.*$`
        );
        streetValue = fullLabel.replace(suffixRegex, "").trim();
      } else if (housenumber) {
        streetValue = `${housenumber} ${name || ""}`.trim();
      } else {
        streetValue = name || fullLabel.split(",")[0]?.trim() || fullLabel;
      }

      if (!streetValue) {
        streetValue = housenumber
          ? `${housenumber} ${name || ""}`.trim()
          : name || fullLabel;
      }

      const selectionData: SelectionData = {
        label: fullLabel,
        street: streetValue,
        postcode,
        city,
        country: "France",
      };

      // Stop typing guard, update local + parent
      isTypingRef.current = false;
      setInputValue(streetValue);
      onChange?.(streetValue);
      onSelect?.(selectionData);

      setIsOpen(false);
      setSuggestions([]);
      setHighlightedIndex(-1);
    },
    [onChange, onSelect]
  );

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (!isOpen || suggestions.length === 0) {
        if (e.key === "Escape") {
          setIsOpen(false);
        }
        return;
      }

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setHighlightedIndex((prev) =>
            prev < suggestions.length - 1 ? prev + 1 : 0
          );
          break;

        case "ArrowUp":
          e.preventDefault();
          setHighlightedIndex((prev) =>
            prev > 0 ? prev - 1 : suggestions.length - 1
          );
          break;

        case "Enter":
          e.preventDefault();
          if (highlightedIndex >= 0 && highlightedIndex < suggestions.length) {
            handleSelectSuggestion(suggestions[highlightedIndex]);
          }
          break;

        case "Escape":
          e.preventDefault();
          setIsOpen(false);
          setHighlightedIndex(-1);
          break;

        default:
          break;
      }
    },
    [isOpen, suggestions, highlightedIndex, handleSelectSuggestion]
  );

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  return {
    inputValue,
    suggestions,
    isLoading,
    isOpen,
    setIsOpen,
    highlightedIndex,
    setHighlightedIndex,
    handleInputChange,
    handleSelectSuggestion,
    handleKeyDown,
  };
}
