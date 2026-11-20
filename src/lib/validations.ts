// ============================================
// RJ-GROUPS - REUSABLE VALIDATION LIBRARY
// File: src/lib/validations.ts
// ============================================

// --------------------------------------------
// TYPES
// --------------------------------------------

export type ValidationResult = {
  isValid: boolean;
  error: string;
};

export type FormErrors<T> = Partial<
  Record<keyof T, string>
>;

export type ValidationRule<T> = (
  value: T,
  values?: Record<string, unknown>
) => string | undefined;

// --------------------------------------------
// REGULAR EXPRESSIONS
// --------------------------------------------

export const VALIDATION_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,

  phone: /^[6-9]\d{9}$/,

  name: /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u,

  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=])[A-Za-z\d@$!%*?&#^()_\-+=]+$/,

  url: /^https:\/\/[^\s/$.?#].[^\s]*$/i,

  numbers: /^\d+$/,

  letters: /^[\p{L}\p{M}\s]+$/u,

  alphanumeric: /^[\p{L}\p{M}\d\s]+$/u,
};

// --------------------------------------------
// REQUIRED VALIDATION
// --------------------------------------------

export function validateRequired(
  value: unknown,
  fieldName = "This field"
): string | undefined {
  if (value === null || value === undefined) {
    return `${fieldName} is required.`;
  }

  if (typeof value === "string" && !value.trim()) {
    return `${fieldName} is required.`;
  }

  if (Array.isArray(value) && value.length === 0) {
    return `${fieldName} is required.`;
  }

  return undefined;
}

// --------------------------------------------
// NAME VALIDATION
// --------------------------------------------

export function validateName(
  name: string,
  minLength = 3,
  maxLength = 60
): string | undefined {
  if (typeof name !== "string") {
    return "Name must be a valid text value.";
  }

  const value = name.trim();

  if (!value) {
    return "Name is required.";
  }

  if (
    !Number.isInteger(minLength) ||
    !Number.isInteger(maxLength) ||
    minLength < 1 ||
    maxLength < minLength
  ) {
    return "Invalid name validation configuration.";
  }

  if (value.length < minLength) {
    return `Name must contain at least ${minLength} characters.`;
  }

  if (value.length > maxLength) {
    return `Name cannot exceed ${maxLength} characters.`;
  }

  if (!VALIDATION_PATTERNS.name.test(value)) {
    return "Name contains invalid characters.";
  }

  return undefined;
}

// --------------------------------------------
// EMAIL VALIDATION
// --------------------------------------------

export function validateEmail(
  email: string
): string | undefined {
  if (typeof email !== "string") {
    return "Email must be a valid text value.";
  }

  const value = email.trim();

  if (!value) {
    return "Email address is required.";
  }

  if (value.length > 254) {
    return "Email address is too long.";
  }

  if (!VALIDATION_PATTERNS.email.test(value)) {
    return "Please enter a valid email address.";
  }

  return undefined;
}

// --------------------------------------------
// INDIAN PHONE VALIDATION
// --------------------------------------------

export function validatePhone(
  phone: string
): string | undefined {
  if (typeof phone !== "string") {
    return "Phone number must be a text value.";
  }

  const value = phone.trim();

  if (!value) {
    return "Phone number is required.";
  }

  if (!VALIDATION_PATTERNS.phone.test(value)) {
    return "Enter a valid 10-digit Indian mobile number.";
  }

  return undefined;
}

// --------------------------------------------
// OPTIONAL PHONE VALIDATION
// --------------------------------------------

export function validateOptionalPhone(
  phone: string
): string | undefined {
  if (typeof phone !== "string") {
    return "Phone number must be a text value.";
  }

  if (!phone.trim()) {
    return undefined;
  }

  return validatePhone(phone);
}

// --------------------------------------------
// PASSWORD VALIDATION
// --------------------------------------------

export function validatePassword(
  password: string
): string | undefined {
  if (typeof password !== "string") {
    return "Password must be a text value.";
  }

  if (!password) {
    return "Password is required.";
  }

  if (password.length < 8) {
    return "Password must contain at least 8 characters.";
  }

  if (password.length > 128) {
    return "Password cannot exceed 128 characters.";
  }

  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }

  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }

  if (!/\d/.test(password)) {
    return "Password must contain at least one number.";
  }

  if (!/[@$!%*?&#^()_\-+=]/.test(password)) {
    return "Password must contain at least one special character.";
  }

  if (/\s/.test(password)) {
    return "Password cannot contain spaces.";
  }

  return undefined;
}

// --------------------------------------------
// CONFIRM PASSWORD VALIDATION
// --------------------------------------------

export function validateConfirmPassword(
  password: string,
  confirmPassword: string
): string | undefined {
  if (!confirmPassword) {
    return "Please confirm your password.";
  }

  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }

  return undefined;
}

// --------------------------------------------
// MESSAGE VALIDATION
// --------------------------------------------

export function validateMessage(
  message: string,
  minLength = 10,
  maxLength = 1000
): string | undefined {
  if (typeof message !== "string") {
    return "Message must be a valid text value.";
  }

  const value = message.trim();

  if (!value) {
    return "Message is required.";
  }

  if (
    !Number.isInteger(minLength) ||
    !Number.isInteger(maxLength) ||
    minLength < 1 ||
    maxLength < minLength
  ) {
    return "Invalid message validation configuration.";
  }

  if (value.length < minLength) {
    return `Message must contain at least ${minLength} characters.`;
  }

  if (value.length > maxLength) {
    return `Message cannot exceed ${maxLength} characters.`;
  }

  return undefined;
}

// --------------------------------------------
// SUBJECT VALIDATION
// --------------------------------------------

export function validateSubject(
  subject: string
): string | undefined {
  if (typeof subject !== "string") {
    return "Subject must be a valid text value.";
  }

  const value = subject.trim();

  if (!value) {
    return "Subject is required.";
  }

  if (value.length < 5) {
    return "Subject must contain at least 5 characters.";
  }

  if (value.length > 100) {
    return "Subject cannot exceed 100 characters.";
  }

  return undefined;
}

// --------------------------------------------
// URL VALIDATION
// --------------------------------------------

export function validateURL(
  url: string
): string | undefined {
  if (typeof url !== "string") {
    return "URL must be a text value.";
  }

  const value = url.trim();

  if (!value) {
    return "URL is required.";
  }

  try {
    const parsedURL = new URL(value);

    if (
      parsedURL.protocol !== "https:" &&
      parsedURL.protocol !== "http:"
    ) {
      return "Only HTTP and HTTPS URLs are allowed.";
    }

    return undefined;
  } catch {
    return "Please enter a valid URL.";
  }
}

// --------------------------------------------
// NUMBER VALIDATION
// --------------------------------------------

export function validateNumber(
  value: number,
  min?: number,
  max?: number
): string | undefined {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value)
  ) {
    return "Please enter a valid number.";
  }

  if (min !== undefined) {
    if (!Number.isFinite(min)) {
      return "Invalid minimum value configuration.";
    }

    if (value < min) {
      return `Value must be at least ${min}.`;
    }
  }

  if (max !== undefined) {
    if (!Number.isFinite(max)) {
      return "Invalid maximum value configuration.";
    }

    if (value > max) {
      return `Value cannot exceed ${max}.`;
    }
  }

  if (
    min !== undefined &&
    max !== undefined &&
    min > max
  ) {
    return "Invalid number validation range.";
  }

  return undefined;
}

// --------------------------------------------
// MINIMUM LENGTH VALIDATION
// --------------------------------------------

export function validateMinLength(
  value: string,
  minLength: number
): string | undefined {
  if (typeof value !== "string") {
    return "Value must be a string.";
  }

  if (!Number.isInteger(minLength) || minLength < 0) {
    return "Invalid minimum length configuration.";
  }

  if (value.trim().length < minLength) {
    return `Must contain at least ${minLength} characters.`;
  }

  return undefined;
}

// --------------------------------------------
// MAXIMUM LENGTH VALIDATION
// --------------------------------------------

export function validateMaxLength(
  value: string,
  maxLength: number
): string | undefined {
  if (typeof value !== "string") {
    return "Value must be a string.";
  }

  if (!Number.isInteger(maxLength) || maxLength < 0) {
    return "Invalid maximum length configuration.";
  }

  if (value.trim().length > maxLength) {
    return `Cannot exceed ${maxLength} characters.`;
  }

  return undefined;
}

// --------------------------------------------
// DROPDOWN / SELECT VALIDATION
// --------------------------------------------

export function validateSelect(
  value: string,
  allowedValues: readonly string[],
  fieldName = "Selection"
): string | undefined {
  if (typeof value !== "string" || !value.trim()) {
    return `${fieldName} is required.`;
  }

  if (
    !Array.isArray(allowedValues) ||
    allowedValues.length === 0
  ) {
    return "Invalid selection validation configuration.";
  }

  if (!allowedValues.includes(value)) {
    return `Please select a valid ${fieldName.toLowerCase()}.`;
  }

  return undefined;
}

// --------------------------------------------
// CHECKBOX VALIDATION
// --------------------------------------------

export function validateCheckbox(
  checked: boolean,
  message = "You must accept this condition."
): string | undefined {
  if (typeof checked !== "boolean") {
    return "Invalid checkbox value.";
  }

  if (!checked) {
    return message;
  }

  return undefined;
}

// --------------------------------------------
// GENERIC VALIDATION RESULT
// --------------------------------------------

export function getValidationResult(
  error?: string
): ValidationResult {
  return {
    isValid: !error,
    error: error ?? "",
  };
}

// --------------------------------------------
// CONTACT FORM VALIDATION
// --------------------------------------------

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  service: string;
  message: string;
  privacyAccepted: boolean;
}

export function validateContactForm(
  values: ContactFormValues
): FormErrors<ContactFormValues> {
  const errors: FormErrors<ContactFormValues> = {};

  errors.name = validateName(values.name);
  errors.email = validateEmail(values.email);
  errors.phone = validatePhone(values.phone);
  errors.subject = validateSubject(values.subject);

  errors.service = validateSelect(
    values.service,
    [
      "Recruitment",
      "Tourism",
      "Travel Booking",
      "Accommodation",
      "Vehicle Services",
      "Financial Services",
      "Other",
    ],
    "Service"
  );

  errors.message = validateMessage(values.message);

  errors.privacyAccepted = validateCheckbox(
    values.privacyAccepted,
    "Please accept the privacy policy."
  );

  // Remove fields without errors.
  Object.keys(errors).forEach((key) => {
    const field = key as keyof ContactFormValues;

    if (!errors[field]) {
      delete errors[field];
    }
  });

  return errors;
}

// --------------------------------------------
// ENQUIRY FORM VALIDATION
// --------------------------------------------

export interface EnquiryFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  enquiryType: string;
  contactMethod: string;
  budget: string;
  message: string;
  privacyAccepted: boolean;
}

export function validateEnquiryForm(
  values: EnquiryFormValues
): FormErrors<EnquiryFormValues> {
  const errors: FormErrors<EnquiryFormValues> = {};

  errors.name = validateName(values.name);
  errors.email = validateEmail(values.email);
  errors.phone = validatePhone(values.phone);

  errors.service = validateSelect(
    values.service,
    [
      "Recruitment",
      "Tourism",
      "Travel Booking",
      "Accommodation",
      "Vehicle Services",
      "Financial Services",
      "Other",
    ],
    "Service"
  );

  errors.enquiryType = validateSelect(
    values.enquiryType,
    [
      "General Enquiry",
      "Service Information",
      "Pricing Information",
      "Booking Enquiry",
      "Business Partnership",
      "Other",
    ],
    "Enquiry type"
  );

  errors.contactMethod = validateSelect(
    values.contactMethod,
    ["Phone Call", "Email", "WhatsApp"],
    "Contact method"
  );

  if (values.budget) {
    errors.budget = validateSelect(
      values.budget,
      [
        "Below ₹5,000",
        "₹5,000–₹10,000",
        "₹10,000–₹25,000",
        "₹25,000–₹50,000",
        "Above ₹50,000",
        "Not Decided",
      ],
      "Budget"
    );
  }

  errors.message = validateMessage(values.message);

  errors.privacyAccepted = validateCheckbox(
    values.privacyAccepted,
    "Please accept the privacy policy."
  );

  // Remove fields without errors.
  Object.keys(errors).forEach((key) => {
    const field = key as keyof EnquiryFormValues;

    if (!errors[field]) {
      delete errors[field];
    }
  });

  return errors;
}

// --------------------------------------------
// CHECK WHETHER FORM HAS ERRORS
// --------------------------------------------

export function hasValidationErrors<T>(
  errors: FormErrors<T>
): boolean {
  return Object.values(errors).some(
    (error) =>
      typeof error === "string" &&
      error.trim().length > 0
  );
}

// --------------------------------------------
// VALIDATE A SINGLE FIELD
// --------------------------------------------

export function validateSingleField(
  value: unknown,
  validator: (value: unknown) => string | undefined
): ValidationResult {
  if (typeof validator !== "function") {
    return {
      isValid: false,
      error: "Invalid validation function.",
    };
  }

  try {
    const error = validator(value);

    return getValidationResult(error);
  } catch {
    return {
      isValid: false,
      error: "Unable to validate this field.",
    };
  }
}