"use client";

import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, LabelHTMLAttributes } from "react";
import { motion } from "framer-motion";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className = "", id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            {label}
            {props.required && <span className="text-[var(--gold)] ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <motion.div className="relative" whileFocus={{ scale: [1, 1.01, 1] }} style={{ display: "inline-flex", width: "100%" }}>
          {leftIcon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`w-full rounded-xl border bg-[var(--background)] transition-all duration-300 focus-visible ${
              error
                ? "border-[var(--gold)] focus:border-[var(--gold)] focus:ring-[var(--gold)]/20"
                : "border-[var(--border)] focus:border-[var(--gold)] focus:ring-[var(--gold)]/20"
            } ${leftIcon ? "pl-12" : "px-4"} ${rightIcon ? "pr-12" : "px-4"} py-3.5 text-[var(--text-primary)] placeholder-[var(--text-muted)]`}
            style={{
              boxShadow: "none",
            }}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" aria-hidden="true">
              {rightIcon}
            </div>
          )}
        </motion.div>
        {error && (
          <motion.p
            id={`${inputId}-error`}
            className="mt-2 text-sm"
            style={{ color: "var(--gold)" }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
          >
            {error}
          </motion.p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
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
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            {label}
            {props.required && <span className="text-[var(--gold)] ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <motion.div className="relative" whileFocus={{ scale: [1, 1.01, 1] }} style={{ display: "inline-flex", width: "100%" }}>
          <textarea
            ref={ref}
            id={textareaId}
            className={`w-full rounded-xl border bg-[var(--background)] px-4 py-3.5 text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-all duration-300 focus-visible resize-none ${
              error
                ? "border-[var(--gold)] focus:border-[var(--gold)] focus:ring-[var(--gold)]/20"
                : "border-[var(--border)] focus:border-[var(--gold)] focus:ring-[var(--gold)]/20"
            } ${className}`}
            style={{ minHeight: "120px", boxShadow: "none" }}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
            {...props}
          />
        </motion.div>
        {error && (
          <motion.p
            id={`${textareaId}-error`}
            className="mt-2 text-sm"
            style={{ color: "var(--gold)" }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
          >
            {error}
          </motion.p>
        )}
        {helperText && !error && (
          <p id={`${textareaId}-helper`} className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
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
    const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium mb-2"
            style={{ color: "var(--text-primary)" }}
          >
            {label}
            {props.required && <span className="text-[var(--gold)] ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <motion.div className="relative" whileFocus={{ scale: [1, 1.01, 1] }} style={{ display: "inline-flex", width: "100%" }}>
          <select
            ref={ref}
            id={selectId}
            className={`w-full rounded-xl border bg-[var(--background)] px-4 py-3.5 pr-10 text-[var(--text-primary)] transition-all duration-300 focus-visible appearance-none ${
              error
                ? "border-[var(--gold)] focus:border-[var(--gold)] focus:ring-[var(--gold)]/20"
                : "border-[var(--border)] focus:border-[var(--gold)] focus:ring-[var(--gold)]/20"
            } ${className}`}
            style={{ boxShadow: "none" }}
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
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]" aria-hidden="true">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </motion.div>
        {error && (
          <motion.p
            id={`${selectId}-error`}
            className="mt-2 text-sm"
            style={{ color: "var(--gold)" }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
          >
            {error}
          </motion.p>
        )}
        {helperText && !error && (
          <p id={`${selectId}-helper`} className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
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
      className={`block text-sm font-medium mb-2 ${className}`}
      style={{ color: "var(--text-primary)" }}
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
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, className = "", id, ...props }, ref) => {
    const checkboxId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex items-start gap-3">
        <motion.div className="relative flex items-center justify-center mt-1" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className="absolute h-5 w-5 opacity-0 cursor-pointer"
            aria-describedby={description ? `${checkboxId}-desc` : undefined}
            {...props}
          />
          <motion.div
            className="h-5 w-5 rounded-lg border flex items-center justify-center transition-all duration-200"
            style={{ borderColor: "var(--border)", background: "var(--card-bg)" }}
            animate={{
              backgroundColor: props.checked ? "var(--gold)" : "var(--card-bg)",
              borderColor: props.checked ? "var(--gold)" : "var(--border)",
            }}
          >
            <motion.svg
              className="h-3.5 w-3.5 text-[#080808]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ pathLength: props.checked ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4.5 12.75l6 6 9-13.5" />
            </motion.svg>
          </motion.div>
        </motion.div>
        <div className="flex flex-col">
          <label htmlFor={checkboxId} className="text-sm font-medium cursor-pointer" style={{ color: "var(--text-primary)" }}>
            {label}
          </label>
          {description && (
            <p id={`${checkboxId}-desc`} className="text-sm" style={{ color: "var(--text-muted)" }}>
              {description}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { CreatableSelect } from "./CreatableSelect";