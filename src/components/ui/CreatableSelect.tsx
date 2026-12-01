"use client";

import { useState, useRef, useEffect, useCallback, useMemo, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X, Search, Plus, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CreatableSelectProps<T extends { label: string; value: string }> {
  options: T[];
  value: T | null;
  onChange: (value: T | null) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  createOptionText?: string;
  noOptionsMessage?: string;
  disabled?: boolean;
  error?: boolean;
  className?: string;
  label?: string;
  required?: boolean;
  id?: string;
  name?: string;
}

export function CreatableSelect<T extends { label: string; value: string }>({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  searchPlaceholder = "Type to search or create...",
  createOptionText = "Create",
  noOptionsMessage = "No options found",
  disabled = false,
  error = false,
  className = "",
  label,
  required = false,
  id,
  name,
}: CreatableSelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const generatedId = useId();
  const inputId = id || generatedId;

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);

  const filteredOptions = useMemo(() => {
    if (!searchQuery.trim()) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opt.value.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [options, searchQuery]);

  const showCreateOption =
    searchQuery.trim().length > 0 &&
    !options.some(
      (opt) =>
        opt.label.toLowerCase() === searchQuery.trim().toLowerCase() ||
        opt.value.toLowerCase() === searchQuery.trim().toLowerCase()
    );

  const handleOptionSelect = (option: T) => {
    onChange(option);
    setSearchQuery("");
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.blur();
  };

  const handleCreateOption = () => {
    const trimmed = searchQuery.trim();
    if (trimmed) {
      const newOption: T = { label: trimmed, value: trimmed } as T;
      onChange(newOption);
      setSearchQuery("");
      setIsOpen(false);
      setHighlightedIndex(-1);
      inputRef.current?.blur();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const totalOptions = filteredOptions.length + (showCreateOption ? 1 : 0);

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (totalOptions > 0) setHighlightedIndex((prev) => (prev + 1) % totalOptions);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (totalOptions > 0) setHighlightedIndex((prev) => (prev - 1 + totalOptions) % totalOptions);
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0) {
          if (showCreateOption && highlightedIndex === filteredOptions.length) {
            handleCreateOption();
          } else if (filteredOptions[highlightedIndex]) {
            handleOptionSelect(filteredOptions[highlightedIndex]);
          }
        } else if (showCreateOption) {
          handleCreateOption();
        }
        break;
      case "Escape":
        setIsOpen(false);
        setHighlightedIndex(-1);
        inputRef.current?.blur();
        break;
      case "Tab":
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchQuery(newValue);
    setHighlightedIndex(-1);
    if (!isOpen) setIsOpen(true);
  };

  const handleClickOutside = useCallback((e: MouseEvent) => {
    if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
      setIsOpen(false);
      setHighlightedIndex(-1);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [handleClickOutside]);

  useEffect(() => {
    if (isOpen && optionsRef.current) {
      const highlightedElement = optionsRef.current.querySelector(`[data-highlighted="true"]`);
      if (highlightedElement) {
        highlightedElement.scrollIntoView({ block: "nearest" });
      }
    }
  }, [highlightedIndex, isOpen]);

  const displayValue = value?.label || "";
  const hasAsterisk = label?.trim().endsWith("*");
  const cleanLabel = hasAsterisk ? label?.trim().slice(0, -1).trim() : label;

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium mb-1.5 text-white/90">
          {cleanLabel}
          {(required || hasAsterisk) && <span className="text-[#d4af37] ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        <button
          ref={inputRef}
          type="button"
          id={inputId}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={`${inputId}-listbox`}
          aria-activedescendant={highlightedIndex >= 0 ? `${inputId}-option-${highlightedIndex}` : undefined}
          disabled={disabled}
          className={cn(
            "w-full px-3.5 py-2.5 text-sm text-left rounded-xl border bg-[#0c0c0c] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/25 pr-12",
            disabled
              ? "opacity-50 cursor-not-allowed"
              : error
                ? "border-amber-400"
                : "border-[#d4af37]/25 focus:border-[#d4af37] hover:border-[#d4af37]/50"
          )}
        >
          <span className={cn("block truncate", displayValue ? "text-white" : "text-[#777777]")}>
            {displayValue || placeholder}
          </span>

          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            {value && !disabled && (
              <span
                role="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(null);
                  setSearchQuery("");
                }}
                className="p-0.5 rounded text-[#888888] hover:text-[#d4af37]"
                aria-label="Clear selection"
              >
                <X className="h-3.5 w-3.5" />
              </span>
            )}
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-200 text-[#888888]",
                isOpen ? "rotate-180 text-[#d4af37]" : ""
              )}
              aria-hidden="true"
            />
          </div>
        </button>

        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-xs text-amber-400">
            Please select a valid option
          </p>
        )}

        <AnimatePresence>
          {isOpen && !disabled && (
            <motion.div
              ref={dropdownRef}
              id={`${inputId}-listbox`}
              role="listbox"
              className="absolute z-50 w-full mt-1.5 max-h-72 overflow-auto rounded-xl bg-[#141414] border border-[#d4af37]/35 shadow-2xl"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
            >
              <div className="p-2">
                <div className="relative mb-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#888888]" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    placeholder={searchPlaceholder}
                    className="w-full pl-9 pr-3 py-2 rounded-lg text-sm input-light"
                    autoFocus
                    aria-label="Search options"
                  />
                </div>

                <div ref={optionsRef} id={`${inputId}-options`} role="presentation" className="space-y-0.5">
                  {filteredOptions.map((option, index) => (
                    <div
                      key={option.value}
                      role="option"
                      id={`${inputId}-option-${index}`}
                      aria-selected={highlightedIndex === index}
                      data-highlighted={highlightedIndex === index}
                      onClick={() => handleOptionSelect(option)}
                      onMouseEnter={() => setHighlightedIndex(index)}
                      className={cn(
                        "relative flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer select-none",
                        highlightedIndex === index || value?.value === option.value
                          ? "bg-[#d4af37]/15 text-[#f3d56f]"
                          : "text-[#b8b8b8] hover:text-white hover:bg-white/5"
                      )}
                    >
                      <span>{option.label}</span>
                      {value?.value === option.value && (
                        <Check className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                      )}
                    </div>
                  ))}

                  {showCreateOption && (
                    <div
                      role="option"
                      id={`${inputId}-option-create`}
                      aria-selected={highlightedIndex === filteredOptions.length}
                      data-highlighted={highlightedIndex === filteredOptions.length}
                      onClick={handleCreateOption}
                      onMouseEnter={() => setHighlightedIndex(filteredOptions.length)}
                      className="px-3 py-2 rounded-lg text-sm font-medium cursor-pointer flex items-center gap-2 text-[#f3d56f] bg-[#d4af37]/12"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {createOptionText} &ldquo;{searchQuery}&rdquo;
                      </span>
                    </div>
                  )}

                  {filteredOptions.length === 0 && !showCreateOption && (
                    <div className="px-3 py-3 text-center text-sm text-[#888888]">{noOptionsMessage}</div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <input type="hidden" name={name} value={value?.value || ""} readOnly />
      </div>
    </div>
  );
}
