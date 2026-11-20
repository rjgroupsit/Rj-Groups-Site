// ============================================
// RJ-GROUPS - REUSABLE UTILITY FUNCTIONS
// File: src/lib/utils.ts
// ============================================

// --------------------------------------------
// TYPES
// --------------------------------------------

export type Primitive =
  | string
  | number
  | boolean
  | null
  | undefined;

export type UnknownObject = Record<string, unknown>;

export interface DateFormatOptions {
  locale?: string;
  dateStyle?: "full" | "long" | "medium" | "short";
}

export interface CurrencyFormatOptions {
  locale?: string;
  currency?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
}

// --------------------------------------------
// CLASS NAME UTILITIES
// --------------------------------------------

type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[]
  | Record<string, unknown>;

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  const addClass = (value: ClassValue): void => {
    if (!value) return;

    if (typeof value === "string" || typeof value === "number") {
      const className = String(value).trim();

      if (className) {
        classes.push(className);
      }

      return;
    }

    if (Array.isArray(value)) {
      value.forEach(addClass);
      return;
    }

    if (typeof value === "object") {
      Object.entries(value).forEach(([key, enabled]) => {
        if (enabled) {
          classes.push(key);
        }
      });
    }
  };

  inputs.forEach(addClass);

  return classes.join(" ");
}

// --------------------------------------------
// STRING UTILITIES
// --------------------------------------------

export function capitalize(value: string): string {
  if (typeof value !== "string") {
    throw new TypeError("capitalize: Value must be a string.");
  }

  const text = value.trim();

  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function capitalizeWords(value: string): string {
  if (typeof value !== "string") {
    throw new TypeError(
      "capitalizeWords: Value must be a string."
    );
  }

  return value
    .trim()
    .toLowerCase()
    .replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());
}

export function truncateText(
  value: string,
  maxLength: number,
  suffix = "..."
): string {
  if (typeof value !== "string") {
    throw new TypeError(
      "truncateText: Value must be a string."
    );
  }

  if (
    !Number.isInteger(maxLength) ||
    maxLength < 0
  ) {
    throw new RangeError(
      "truncateText: maxLength must be a non-negative integer."
    );
  }

  if (typeof suffix !== "string") {
    throw new TypeError(
      "truncateText: suffix must be a string."
    );
  }

  if (value.length <= maxLength) {
    return value;
  }

  if (maxLength <= suffix.length) {
    return suffix.slice(0, maxLength);
  }

  return value.slice(0, maxLength - suffix.length).trimEnd() + suffix;
}

export function removeExtraSpaces(value: string): string {
  if (typeof value !== "string") {
    throw new TypeError(
      "removeExtraSpaces: Value must be a string."
    );
  }

  return value.trim().replace(/\s+/g, " ");
}

export function slugify(value: string): string {
  if (typeof value !== "string") {
    throw new TypeError("slugify: Value must be a string.");
  }

  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

export function reverseString(value: string): string {
  if (typeof value !== "string") {
    throw new TypeError(
      "reverseString: Value must be a string."
    );
  }

  return Array.from(value).reverse().join("");
}

// --------------------------------------------
// EMAIL UTILITIES
// --------------------------------------------

export function normalizeEmail(email: string): string {
  if (typeof email !== "string") {
    throw new TypeError(
      "normalizeEmail: Email must be a string."
    );
  }

  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  if (typeof email !== "string") return false;

  const value = email.trim();

  if (value.length > 254) return false;

  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

// --------------------------------------------
// PHONE UTILITIES
// --------------------------------------------

export function normalizeIndianPhone(phone: string): string {
  if (typeof phone !== "string") {
    throw new TypeError(
      "normalizeIndianPhone: Phone must be a string."
    );
  }

  const digits = phone.replace(/\D/g, "");

  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }

  if (digits.length === 10) {
    return digits;
  }

  return "";
}

export function isValidIndianPhone(phone: string): boolean {
  const normalized = normalizeIndianPhone(phone);

  return /^[6-9]\d{9}$/.test(normalized);
}

export function formatIndianPhone(phone: string): string {
  const normalized = normalizeIndianPhone(phone);

  if (!/^[6-9]\d{9}$/.test(normalized)) {
    throw new Error(
      "formatIndianPhone: Invalid Indian mobile number."
    );
  }

  return `+91 ${normalized.slice(0, 5)} ${normalized.slice(5)}`;
}

// --------------------------------------------
// NUMBER UTILITIES
// --------------------------------------------

export function clamp(
  value: number,
  min: number,
  max: number
): number {
  if (
    !Number.isFinite(value) ||
    !Number.isFinite(min) ||
    !Number.isFinite(max)
  ) {
    throw new TypeError(
      "clamp: All arguments must be finite numbers."
    );
  }

  if (min > max) {
    throw new RangeError(
      "clamp: Minimum cannot exceed maximum."
    );
  }

  return Math.min(Math.max(value, min), max);
}

export function formatNumber(
  value: number,
  locale = "en-IN"
): string {
  if (!Number.isFinite(value)) {
    throw new TypeError(
      "formatNumber: Value must be a finite number."
    );
  }

  try {
    return new Intl.NumberFormat(locale).format(value);
  } catch {
    throw new RangeError(
      "formatNumber: Invalid locale."
    );
  }
}

export function formatCurrency(
  amount: number,
  options: CurrencyFormatOptions = {}
): string {
  if (!Number.isFinite(amount)) {
    throw new TypeError(
      "formatCurrency: Amount must be a finite number."
    );
  }

  const {
    locale = "en-IN",
    currency = "INR",
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
  } = options;

  if (
    !Number.isInteger(minimumFractionDigits) ||
    !Number.isInteger(maximumFractionDigits) ||
    minimumFractionDigits < 0 ||
    maximumFractionDigits < minimumFractionDigits ||
    maximumFractionDigits > 20
  ) {
    throw new RangeError(
      "formatCurrency: Invalid fraction digit configuration."
    );
  }

  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits,
      maximumFractionDigits,
    }).format(amount);
  } catch {
    throw new RangeError(
      "formatCurrency: Invalid locale or currency."
    );
  }
}

export function calculatePercentage(
  value: number,
  total: number
): number {
  if (
    !Number.isFinite(value) ||
    !Number.isFinite(total)
  ) {
    throw new TypeError(
      "calculatePercentage: Values must be finite numbers."
    );
  }

  if (total === 0) {
    throw new RangeError(
      "calculatePercentage: Total cannot be zero."
    );
  }

  return (value / total) * 100;
}

// --------------------------------------------
// DATE UTILITIES
// --------------------------------------------

export function isValidDate(date: unknown): date is Date {
  return (
    date instanceof Date &&
    Number.isFinite(date.getTime())
  );
}

export function formatDate(
  date: Date | string | number,
  options: DateFormatOptions = {}
): string {
  const parsedDate = new Date(date);

  if (!isValidDate(parsedDate)) {
    throw new TypeError(
      "formatDate: Please provide a valid date."
    );
  }

  const {
    locale = "en-IN",
    dateStyle = "medium",
  } = options;

  try {
    return new Intl.DateTimeFormat(locale, {
      dateStyle,
    }).format(parsedDate);
  } catch {
    throw new RangeError(
      "formatDate: Invalid locale or date style."
    );
  }
}

export function formatTime(
  date: Date | string | number,
  locale = "en-IN"
): string {
  const parsedDate = new Date(date);

  if (!isValidDate(parsedDate)) {
    throw new TypeError(
      "formatTime: Please provide a valid date."
    );
  }

  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsedDate);
}

// --------------------------------------------
// URL UTILITIES
// --------------------------------------------

export function isValidURL(
  value: string,
  allowedProtocols: readonly string[] = [
    "http:",
    "https:",
  ]
): boolean {
  if (typeof value !== "string" || !value.trim()) {
    return false;
  }

  try {
    const url = new URL(value);

    return allowedProtocols.includes(url.protocol);
  } catch {
    return false;
  }
}

export function normalizeURL(value: string): string {
  if (typeof value !== "string") {
    throw new TypeError(
      "normalizeURL: Value must be a string."
    );
  }

  const url = value.trim();

  if (!isValidURL(url)) {
    throw new Error(
      "normalizeURL: Invalid HTTP or HTTPS URL."
    );
  }

  return new URL(url).toString();
}

// --------------------------------------------
// ARRAY UTILITIES
// --------------------------------------------

export function removeDuplicates<T>(items: T[]): T[] {
  if (!Array.isArray(items)) {
    throw new TypeError(
      "removeDuplicates: Input must be an array."
    );
  }

  return [...new Set(items)];
}

export function chunkArray<T>(
  items: T[],
  size: number
): T[][] {
  if (!Array.isArray(items)) {
    throw new TypeError(
      "chunkArray: Input must be an array."
    );
  }

  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError(
      "chunkArray: Size must be a positive integer."
    );
  }

  const result: T[][] = [];

  for (let index = 0; index < items.length; index += size) {
    result.push(items.slice(index, index + size));
  }

  return result;
}

export function shuffleArray<T>(items: T[]): T[] {
  if (!Array.isArray(items)) {
    throw new TypeError(
      "shuffleArray: Input must be an array."
    );
  }

  const result = [...items];

  for (let index = result.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(
      Math.random() * (index + 1)
    );

    [result[index], result[randomIndex]] = [
      result[randomIndex],
      result[index],
    ];
  }

  return result;
}

export function getRandomItem<T>(items: T[]): T | undefined {
  if (!Array.isArray(items)) {
    throw new TypeError(
      "getRandomItem: Input must be an array."
    );
  }

  if (items.length === 0) return undefined;

  return items[Math.floor(Math.random() * items.length)];
}

// --------------------------------------------
// OBJECT UTILITIES
// --------------------------------------------

export function isObject(
  value: unknown
): value is UnknownObject {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

export function isEmptyObject(value: unknown): boolean {
  return isObject(value) &&
    Object.keys(value).length === 0;
}

export function omitKeys<T extends UnknownObject>(
  object: T,
  keys: readonly string[]
): Partial<T> {
  if (!isObject(object)) {
    throw new TypeError(
      "omitKeys: Input must be an object."
    );
  }

  const result = { ...object };

  keys.forEach((key) => {
    delete result[key];
  });

  return result;
}

export function pickKeys<T extends UnknownObject>(
  object: T,
  keys: readonly string[]
): Partial<T> {
  if (!isObject(object)) {
    throw new TypeError(
      "pickKeys: Input must be an object."
    );
  }

  const result: Partial<T> = {};

  keys.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(object, key)) {
      result[key as keyof T] = object[key as keyof T];
    }
  });

  return result;
}

// --------------------------------------------
// JSON UTILITIES
// --------------------------------------------

export function safeJSONParse<T = unknown>(
  value: string,
  fallback: T
): T {
  if (typeof value !== "string") {
    return fallback;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function safeJSONStringify(
  value: unknown
): string | undefined {
  try {
    return JSON.stringify(value);
  } catch {
    return undefined;
  }
}

// --------------------------------------------
// ID GENERATION
// --------------------------------------------

export function generateId(length = 12): string {
  if (
    !Number.isInteger(length) ||
    length < 1 ||
    length > 128
  ) {
    throw new RangeError(
      "generateId: Length must be between 1 and 128."
    );
  }

  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  const randomValues = new Uint8Array(length);

  if (
    typeof globalThis.crypto !== "undefined" &&
    typeof globalThis.crypto.getRandomValues === "function"
  ) {
    globalThis.crypto.getRandomValues(randomValues);
  } else {
    for (let index = 0; index < length; index++) {
      randomValues[index] = Math.floor(Math.random() * 256);
    }
  }

  return Array.from(
    randomValues,
    (value) => characters[value % characters.length]
  ).join("");
}

// --------------------------------------------
// DEBOUNCE
// --------------------------------------------

export function debounce<T extends (...args: never[]) => void>(
  callback: T,
  delay = 300
): (...args: Parameters<T>) => void {
  if (typeof callback !== "function") {
    throw new TypeError(
      "debounce: Callback must be a function."
    );
  }

  if (!Number.isFinite(delay) || delay < 0) {
    throw new RangeError(
      "debounce: Delay must be a non-negative number."
    );
  }

  let timeout: ReturnType<typeof setTimeout>;

  return (...args: Parameters<T>) => {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

// --------------------------------------------
// THROTTLE
// --------------------------------------------

export function throttle<T extends (...args: never[]) => void>(
  callback: T,
  delay = 300
): (...args: Parameters<T>) => void {
  if (typeof callback !== "function") {
    throw new TypeError(
      "throttle: Callback must be a function."
    );
  }

  if (!Number.isFinite(delay) || delay < 0) {
    throw new RangeError(
      "throttle: Delay must be a non-negative number."
    );
  }

  let lastCall = 0;

  return (...args: Parameters<T>) => {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      callback(...args);
    }
  };
}

// --------------------------------------------
// ERROR UTILITIES
// --------------------------------------------

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return "An unexpected error occurred.";
}

export function isError(error: unknown): error is Error {
  return error instanceof Error;
}

// --------------------------------------------
// BOOLEAN / VALUE UTILITIES
// --------------------------------------------

export function isDefined<T>(
  value: T | null | undefined
): value is T {
  return value !== null && value !== undefined;
}

export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === "string") {
    return value.trim().length === 0;
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  if (isObject(value)) {
    return Object.keys(value).length === 0;
  }

  return false;
}

// --------------------------------------------
// BROWSER UTILITIES
// --------------------------------------------

export function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function copyToClipboard(
  value: string
): Promise<boolean> {
  if (typeof value !== "string") {
    return Promise.reject(
      new TypeError(
        "copyToClipboard: Value must be a string."
      )
    );
  }

  if (!isBrowser() || !navigator.clipboard?.writeText) {
    return Promise.resolve(false);
  }

  return navigator.clipboard
    .writeText(value)
    .then(() => true)
    .catch(() => false);
}

// --------------------------------------------
// EXPORT DEFAULT UTILITIES
// --------------------------------------------

const utils = {
  cn,
  capitalize,
  capitalizeWords,
  truncateText,
  removeExtraSpaces,
  slugify,
  reverseString,
  normalizeEmail,
  isValidEmail,
  normalizeIndianPhone,
  isValidIndianPhone,
  formatIndianPhone,
  clamp,
  formatNumber,
  formatCurrency,
  calculatePercentage,
  isValidDate,
  formatDate,
  formatTime,
  isValidURL,
  normalizeURL,
  removeDuplicates,
  chunkArray,
  shuffleArray,
  getRandomItem,
  isObject,
  isEmptyObject,
  omitKeys,
  pickKeys,
  safeJSONParse,
  safeJSONStringify,
  generateId,
  debounce,
  throttle,
  getErrorMessage,
  isError,
  isDefined,
  isEmpty,
  isBrowser,
  copyToClipboard,
};

export default utils;