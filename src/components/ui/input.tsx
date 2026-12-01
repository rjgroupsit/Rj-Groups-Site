"use client";

import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, LabelHTMLAttributes } from "react";

function renderLabelText(label: string, required?: boolean) {
  const hasAsterisk = label.trim().endsWith("*");
  const cleanLabel = hasAsterisk ? label.trim().slice(0, -1).trim() : label;
  return (
    <>
      {cleanLabel}
      {(required || hasAsterisk) && (
        <span className="text-[#d4af37] ml-1" aria-hidden="true">
          *
        </span>
      )}
    </>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className = "", id, ...props }, ref) => {
    const inputId = id || props.name || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium mb-1.5 text-white/90"
          >
            {renderLabelText(label, props.required)}
          </label>
        )}
        <div className="relative w-full">
          {leftIcon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" aria-hidden="true">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`w-full rounded-xl border bg-[#0c0c0c] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/25 ${
              error
                ? "border-amber-400 focus:border-amber-400"
                : "border-[#d4af37]/25 focus:border-[#d4af37]"
            } ${leftIcon ? "pl-11" : "px-3.5"} ${rightIcon ? "pr-11" : "px-3.5"} py-2.5 text-sm text-white placeholder-[#777777] ${className}`}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#888888]" aria-hidden="true">
              {rightIcon}
            </div>
          )}
        </div>
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-xs text-amber-400" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-1.5 text-xs text-[#888888]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = "", id, ...props }, ref) => {
    const textareaId = id || props.name || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium mb-1.5 text-white/90"
          >
            {renderLabelText(label, props.required)}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={`w-full rounded-xl border bg-[#0c0c0c] px-3.5 py-2.5 text-sm text-white placeholder-[#777777] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/25 resize-none ${
            error
              ? "border-amber-400 focus:border-amber-400"
              : "border-[#d4af37]/25 focus:border-[#d4af37]"
          } ${className}`}
          style={{ minHeight: "104px" }}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
          {...props}
        />
        {error && (
          <p id={`${textareaId}-error`} className="mt-1.5 text-xs text-amber-400" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${textareaId}-helper`} className="mt-1.5 text-xs text-[#888888]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: { value: string; label: string; disabled?: boolean }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, helperText, options, placeholder, className = "", id, ...props }, ref) => {
    const selectId = id || props.name || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium mb-1.5 text-white/90"
          >
            {renderLabelText(label, props.required)}
          </label>
        )}
        <div className="relative w-full">
          <select
            ref={ref}
            id={selectId}
            className={`w-full rounded-xl border bg-[#0c0c0c] px-3.5 py-2.5 pr-10 text-sm text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#d4af37]/25 appearance-none ${
              error
                ? "border-amber-400 focus:border-amber-400"
                : "border-[#d4af37]/25 focus:border-[#d4af37]"
            } ${className}`}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled} className="bg-[#121212] text-white">
                {option.label}
              </option>
            ))}
          </select>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#888888]" aria-hidden="true">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {error && (
          <p id={`${selectId}-error`} className="mt-1.5 text-xs text-amber-400" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${selectId}-helper`} className="mt-1.5 text-xs text-[#888888]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ children, className = "", ...props }, ref) => (
    <label
      ref={ref}
      className={`block text-sm font-medium mb-1.5 text-white/90 ${className}`}
      {...props}
    >
      {children}
    </label>
  )
);

Label.displayName = "Label";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, error, className = "", id, ...props }, ref) => {
    const checkboxId = id || props.name || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div>
        <div className="flex items-start gap-3">
          <div className="relative flex items-center justify-center mt-0.5 shrink-0">
            <input
              ref={ref}
              type="checkbox"
              id={checkboxId}
              className={`h-4 w-4 rounded border-[#d4af37]/40 bg-[#0c0c0c] accent-[#d4af37] cursor-pointer ${className}`}
              aria-describedby={description ? `${checkboxId}-desc` : undefined}
              {...props}
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor={checkboxId} className="text-sm font-medium cursor-pointer text-white/90">
              {label}
            </label>
            {description && (
              <p id={`${checkboxId}-desc`} className="text-xs text-[#888888] mt-0.5 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
        {error && (
          <p className="mt-1.5 text-xs text-amber-400" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { CreatableSelect } from "./CreatableSelect";
