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
  const inputRef = useRef<HTMLInputElement>(null);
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
        setHighlightedIndex((prev) => (prev + 1) % totalOptions);
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev - 1 + totalOptions) % totalOptions);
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

  const handleClickOutside = useCallback(
    (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    },
    []
  );

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [handleClickOutside]);

  useEffect(() => {
    if (isOpen && optionsRef.current) {
      const highlightedElement = optionsRef.current.querySelector(
        `[data-highlighted="true"]`
      );
      if (highlightedElement) {
        highlightedElement.scrollIntoView({ block: "nearest" });
      }
    }
  }, [highlightedIndex, isOpen]);

  const displayValue = value?.label || "";

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full", className)}
    >
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
          {label} {required && <span style={{ color: "var(--gold)" }}>*</span>}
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
            "w-full px-4 py-3.5 text-left rounded-xl border transition-all duration-300 focus-visible",
            "bg-[var(--background)]",
            disabled
              ? "opacity-50 cursor-not-allowed"
              : error
                ? "border-red-500/50 focus:border-red-500"
                : "border-[var(--border)] focus:border-[var(--gold)] hover:border-[var(--gold)]/50",
            "placeholder-[var(--text-muted)]",
            "pr-12"
          )}
          style={{
            color: "var(--text-primary)",
            background: "var(--background)",
          }}
        >
          <span className={cn("flex-1 truncate", displayValue ? "" : "text-[var(--text-muted)]")}>
            {displayValue || placeholder}
          </span>

          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2" aria-hidden="true">
            {searchQuery && (
              <motion.button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSearchQuery("");
                  setHighlightedIndex(-1);
                }}
                className="p-1 rounded transition-colors"
                style={{ color: "var(--text-muted)", background: "transparent" }}
                whileHover={{ scale: 1.1, color: "var(--gold)" }}
                whileTap={{ scale: 0.9 }}
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </motion.button>
            )}

            <ChevronDown
              className={cn(
                "h-5 w-5 transition-transform duration-200",
                isOpen ? "rotate-180" : "",
                error ? "text-red-500" : "text-[var(--text-muted)]"
              )}
              aria-hidden="true"
            />
          </div>
        </button>

        {error && (
          <motion.p
            id={`${inputId}-error`}
            className="mt-2 text-sm"
            style={{ color: "var(--gold)" }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Please select a valid option
          </motion.p>
        )}

        <AnimatePresence>
          {isOpen && !disabled && (
            <motion.div
              ref={dropdownRef}
              id={`${inputId}-listbox`}
              role="listbox"
              className="absolute z-50 w-full mt-1.5 max-h-96 overflow-auto rounded-xl glass-strong shadow-2xl"
              style={{
                border: "1px solid rgba(212, 175, 55, 0.3)",
                background: "var(--card-bg)",
              }}
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              <div className="p-2">
                <div className="relative mb-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "var(--text-muted)" }} aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    placeholder={searchPlaceholder}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-all"
                    style={{
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid var(--border)",
                      color: "var(--text-primary)",
                    }}
                    autoFocus
                    aria-label="Search options"
                    aria-controls={`${inputId}-options`}
                  />
                </div>

                <div ref={optionsRef} id={`${inputId}-options`} role="presentation">
                  {filteredOptions.map((option, index) => (
                    <motion.div
                      key={option.value}
                      role="option"
                      id={`${inputId}-option-${index}`}
                      aria-selected={highlightedIndex === index}
                      data-highlighted={highlightedIndex === index}
                      onClick={() => handleOptionSelect(option)}
                      onMouseEnter={() => setHighlightedIndex(index)}
                      className={cn(
                        "px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer select-none",
                        highlightedIndex === index
                          ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-400"
                          : "text-[var(--text-secondary)] hover:text-[var(--gold)] hover:bg-white/5"
                      )}
                      style={{
                        color: highlightedIndex === index ? "var(--gold)" : "var(--text-secondary)",
                        background: highlightedIndex === index ? "rgba(212, 175, 55, 0.1)" : "transparent",
                      }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15, delay: index * 0.01 }}
                    >
                      {option.label}
                      {value?.value === option.value && (
                        <Check className="absolute right-3 h-4 w-4" style={{ color: "var(--gold)" }} aria-hidden="true" />
                      )}
                    </motion.div>
                  ))}

                  {showCreateOption && (
                    <motion.div
                      role="option"
                      id={`${inputId}-option-create`}
                      aria-selected={highlightedIndex === filteredOptions.length}
                      data-highlighted={highlightedIndex === filteredOptions.length}
                      onClick={handleCreateOption}
                      onMouseEnter={() => setHighlightedIndex(filteredOptions.length)}
                      className={cn(
                        "px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer select-none flex items-center gap-2",
                        highlightedIndex === filteredOptions.length
                          ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-400"
                          : "text-[var(--gold)] hover:bg-yellow-500/10"
                      )}
                      style={{
                        color: highlightedIndex === filteredOptions.length ? "var(--gold)" : "var(--gold)",
                        background: highlightedIndex === filteredOptions.length ? "rgba(212, 175, 55, 0.1)" : "transparent",
                      }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <motion.span
                        className="p-1 rounded-full flex items-center justify-center"
                        style={{ background: "rgba(212, 175, 55, 0.2)", color: "var(--gold)" }}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </motion.span>
                      <span>
                        {createOptionText} "{searchQuery}"
                      </span>
                    </motion.div>
                  )}

                  {filteredOptions.length === 0 && !showCreateOption && (
                    <div className="px-3 py-3 text-center text-sm" style={{ color: "var(--text-muted)" }}>
                      {noOptionsMessage}
                    </div>
                  )}

                  {searchPlaceholder && !searchQuery && filteredOptions.length > 0 && (
                    <div className="px-3 py-2 text-center text-xs" style={{ color: "var(--text-muted)" }}>
                      {searchPlaceholder}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <input
          type="hidden"
          name={name}
          value={value?.value || ""}
          readOnly
        />
      </div>
    </div>
  );
}