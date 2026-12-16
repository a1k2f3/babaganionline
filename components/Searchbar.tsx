// components/navbar/NavSearch.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import { FaSearch, FaSpinner } from "react-icons/fa";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Suggestion {
  _id: string;
  name: string;
  thumbnail: string;
}

const NavSearch: React.FC = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch suggestions instantly on every query change
  useEffect(() => {
    const fetchSuggestions = async () => {
      const trimmedQuery = query.trim();

      if (trimmedQuery.length < 2) {
        setSuggestions([]);
        setShowSuggestions(false);
        setLoading(false);
        setHighlightedIndex(-1);
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/products/search/suggestions?q=${encodeURIComponent(trimmedQuery)}`
        );

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();

        if (data.success && Array.isArray(data.suggestions)) {
          const limited = data.suggestions.slice(0, 8); // Max 8 for performance
          setSuggestions(limited);
          setShowSuggestions(limited.length > 0);
          setHighlightedIndex(-1); // Reset highlight on new results
        } else {
          setSuggestions([]);
          setShowSuggestions(false);
        }
      } catch (error) {
        console.error("Search suggestions error:", error);
        setSuggestions([]);
        setShowSuggestions(false);
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, [query]); // ← Triggers on every keystroke — no debounce!

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightedIndex >= 0) {
        handleSuggestionClick(suggestions[highlightedIndex].name);
      } else {
        handleSearch();
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
      setHighlightedIndex(-1);
      inputRef.current?.blur();
    }
  };

  const handleSearch = () => {
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      resetSearch();
    }
  };

  const handleSuggestionClick = (name: string) => {
    router.push(`/search?q=${encodeURIComponent(name)}`);
    resetSearch();
  };

  const resetSearch = () => {
    setQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    setHighlightedIndex(-1);
    inputRef.current?.blur();
  };

  const handleInputFocus = () => {
    if (query.trim().length >= 2 && (suggestions.length > 0 || loading)) {
      setShowSuggestions(true);
    }
  };

  return (
    <div className="relative w-full max-w-xl mx-auto">
      {/* Search Input */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search products, brands, and more..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          className="w-full rounded-2xl border border-[#e8e5df] bg-[#F7F7F5] px-5 py-3.5 pr-12 text-base text-[#171717] placeholder-[#89857e] transition focus:border-[#D5A35B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D5A35B]/20"
          autoComplete="off"
          aria-label="Search products"
        />

        {/* Search Button / Spinner */}
        <button
          type="button"
          onClick={handleSearch}
          disabled={loading || !query.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#716f6b] transition-colors hover:text-[#a87331] disabled:opacity-50"
          aria-label="Search"
        >
          {loading ? (
            <FaSpinner className="w-5 h-5 animate-spin" />
          ) : (
            <FaSearch className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && query.trim().length >= 2 && (
        <div
          ref={dropdownRef}
          className="absolute top-full z-50 mt-3 w-full overflow-hidden rounded-2xl border border-[#e8e5df] bg-white/95 shadow-2xl backdrop-blur-lg"
        >
          <ul className="max-h-96 overflow-y-auto py-2">
            {suggestions.length > 0 ? (
              suggestions.map((suggestion, index) => (
                <li key={suggestion._id}>
                  <button
                    type="button"
                    onClick={() => handleSuggestionClick(suggestion.name)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    className={`w-full px-5 py-4 flex items-center gap-4 transition-all duration-200 text-left ${
                      highlightedIndex === index
                        ? "bg-[#fbf6ed] text-[#815b2d]"
                        : "hover:bg-[#F7F7F5]"
                    }`}
                  >
                    <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-xl bg-[#F7F7F5] shadow-sm">
                      <Image
                        src={suggestion.thumbnail || "/placeholder.jpg"}
                        alt={suggestion.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <p className="flex-1 truncate font-medium text-[#171717]">
                      {suggestion.name}
                    </p>
                  </button>
                </li>
              ))
            ) : (
              <li className="px-5 py-8 text-center text-[#716f6b]">
                No products found
              </li>
            )}
          </ul>

          {/* View All Results */}
          <div className="border-t border-[#e8e5df] bg-[#F7F7F5] px-5 py-4">
            <button
              type="button"
              onClick={handleSearch}
              className="w-full text-center font-semibold text-[#815b2d] transition-colors hover:text-[#171717]"
            >
              View all results for "{query.trim()}"
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavSearch;