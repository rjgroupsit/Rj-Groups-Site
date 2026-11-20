"use client";

import { useState } from "react";
import type {
  ChangeEvent,
  InputHTMLAttributes,
  FocusEvent,
} from "react";

export type FormInputType =
  | "text"
  | "email"
  | "password"
  | "tel"
  | "number"
  | "date"
  | "url"
  | "search";

export interface FormInputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "name" | "type" | "value" | "onChange" | "onBlur"
  > {
  name: string;
  label: string;
  type?: FormInputType;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
  helperText?: string;
  validateOnBlur?: boolean;
  validationType?:
    | "none"
    | "email"
    | "phone"
    | "name"
    | "alphanumeric"
    | "number";
  customValidator?: (value: string) => string | undefined;
}

export default function FormInput({
  name,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  required = false,
  helperText,
  validateOnBlur = true,
  validationType = "none",
  customValidator,
  className = "",
  disabled = false,
  minLength,
  maxLength,
  min,
  max,
  pattern,
  ...inputProps
}: FormInputProps) {
  const [touched, setTouched] = useState(false);
  const [internalError, setInternalError] = useState("");

  const validateValue = (inputValue: string): string => {
    const trimmedValue = inputValue.trim();

    // REQUIRED VALIDATION
    if (required && !trimmedValue) {
      return `${label} is required.`;
    }

    // Skip optional empty fields.
    if (!trimmedValue) {
      return "";
    }

    // MINIMUM LENGTH
    if (
      minLength !== undefined &&
      trimmedValue.length < Number(minLength)
    ) {
      return `${label} must contain at least ${minLength} characters.`;
    }

    // MAXIMUM LENGTH
    if (
      maxLength !== undefined &&
      trimmedValue.length > Number(maxLength)
    ) {
      return `${label} cannot exceed ${maxLength} characters.`;
    }

    // EMAIL VALIDATION
    if (
      validationType === "email" ||
      type === "email"
    ) {
      if (
        trimmedValue.length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedValue)
      ) {
        return "Please enter a valid email address.";
      }
    }

    // INDIAN MOBILE NUMBER VALIDATION
    if (
      validationType === "phone" ||
      type === "tel"
    ) {
      if (!/^[6-9]\d{9}$/.test(trimmedValue)) {
        return "Enter a valid 10-digit Indian mobile number.";
      }
    }

    // NAME VALIDATION
    if (validationType === "name") {
      if (!/^[\p{L}\p{M} .'-]+$/u.test(trimmedValue)) {
        return "Please enter a valid name.";
      }

      if (trimmedValue.length < 3) {
        return "Name must contain at least 3 characters.";
      }
    }

    // ALPHANUMERIC VALIDATION
    if (validationType === "alphanumeric") {
      if (!/^[a-zA-Z0-9 ]+$/.test(trimmedValue)) {
        return "Only letters, numbers and spaces are allowed.";
      }
    }

    // NUMBER VALIDATION
    if (
      validationType === "number" ||
      type === "number"
    ) {
      const numericValue = Number(trimmedValue);

      if (!Number.isFinite(numericValue)) {
        return "Please enter a valid number.";
      }

      if (min !== undefined && numericValue < Number(min)) {
        return `Value must be at least ${min}.`;
      }

      if (max !== undefined && numericValue > Number(max)) {
        return `Value cannot exceed ${max}.`;
      }
    }

    // PATTERN VALIDATION
    if (pattern) {
      try {
        const regex = new RegExp(`^(?:${pattern})$`);

        if (!regex.test(trimmedValue)) {
          return `Please enter a valid ${label.toLowerCase()}.`;
        }
      } catch {
        return "Invalid validation pattern configuration.";
      }
    }

    // CUSTOM VALIDATION
    if (customValidator) {
      const customError = customValidator(trimmedValue);

      if (customError) {
        return customError;
      }
    }

    return "";
  };

  const displayedError =
    error || (touched ? internalError : "");

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    onChange(event);

    if (touched) {
      setInternalError(validateValue(event.target.value));
    }
  };

  const handleInputBlur = (
    event: FocusEvent<HTMLInputElement>
  ) => {
    setTouched(true);

    if (validateOnBlur) {
      setInternalError(validateValue(event.target.value));
    }

    onBlur?.(event);
  };

  const inputId = `form-input-${name}`;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className="w-full">

      {/* LABEL */}
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold text-gray-700 mb-2"
      >
        {label}

        {required && (
          <span className="text-red-500 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {/* INPUT */}
      <input
        {...inputProps}
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={handleInputChange}
        onBlur={handleInputBlur}
        disabled={disabled}
        required={required}
        minLength={minLength}
        maxLength={maxLength}
        min={min}
        max={max}
        pattern={pattern}
        aria-invalid={Boolean(displayedError)}
        aria-describedby={
          [
            displayedError ? errorId : undefined,
            helperText ? helperId : undefined,
          ]
            .filter(Boolean)
            .join(" ") || undefined
        }
        className={`
          w-full rounded-lg border bg-white px-4 py-3
          text-gray-900 outline-none transition-all duration-200
          placeholder:text-gray-400
          focus:ring-2 focus:ring-blue-200
          disabled:bg-gray-100 disabled:cursor-not-allowed
          ${
            displayedError
              ? "border-red-500 focus:border-red-500 focus:ring-red-100"
              : "border-gray-300 focus:border-blue-500"
          }
          ${className}
        `}
      />

      {/* HELPER TEXT */}
      {helperText && !displayedError && (
        <p
          id={helperId}
          className="mt-1 text-xs text-gray-500"
        >
          {helperText}
        </p>
      )}

      {/* ERROR MESSAGE */}
      {displayedError && (
        <p
          id={errorId}
          role="alert"
          className="mt-1 text-sm text-red-600 flex items-center gap-1"
        >
          <span aria-hidden="true">⚠</span>
          {displayedError}
        </p>
      )}

    </div>
  );
}