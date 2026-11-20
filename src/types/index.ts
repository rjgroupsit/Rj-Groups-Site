// ============================================
// RJ-GROUPS - GLOBAL TYPES AND INTERFACES
// File: src/types/index.ts
// ============================================

import type { ReactNode } from "react";

// ============================================
// 1. COMMON TYPES
// ============================================

export type ID = string | number;

export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type Status =
  | "idle"
  | "loading"
  | "success"
  | "error";

export type SortOrder = "asc" | "desc";

export type Alignment =
  | "left"
  | "center"
  | "right";

export type Size =
  | "sm"
  | "md"
  | "lg"
  | "xl";

// ============================================
// 2. SERVICE TYPES
// ============================================

export type ServiceId =
  | "recruitment"
  | "tourism"
  | "travel-booking"
  | "accommodation"
  | "vehicles"
  | "financial-services";

export type ServiceName =
  | "Recruitment"
  | "Tourism"
  | "Travel Booking"
  | "Accommodation"
  | "Vehicle Services"
  | "Financial Services";

export interface Service {
  id: ServiceId;
  title: ServiceName;
  description: string;
  href: string;
  icon?: ReactNode;
  image?: string;
  imageAlt?: string;
  features?: string[];
  popular?: boolean;
  active?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description?: string;
  services: Service[];
}

// ============================================
// 3. COMPANY TYPES
// ============================================

export interface CompanyInfo {
  name: string;
  shortName?: string;
  tagline?: string;
  description: string;
  email: string;
  phone: string;
  website?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  logo?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address?: string;
  workingHours?: string;
  supportEmail?: string;
}

// ============================================
// 4. NAVIGATION TYPES
// ============================================

export interface NavigationItem {
  label: string;
  href: string;
  icon?: ReactNode;
  external?: boolean;
  children?: NavigationItem[];
  disabled?: boolean;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

// ============================================
// 5. SOCIAL MEDIA TYPES
// ============================================

export type SocialPlatform =
  | "facebook"
  | "instagram"
  | "linkedin"
  | "twitter"
  | "youtube"
  | "whatsapp";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
  icon?: ReactNode;
}

// ============================================
// 6. FORM FIELD TYPES
// ============================================

export type FormFieldType =
  | "text"
  | "email"
  | "password"
  | "tel"
  | "number"
  | "date"
  | "url"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface FormField {
  name: string;
  label: string;
  type: FormFieldType;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  helperText?: string;
  options?: SelectOption[];
  minLength?: number;
  maxLength?: number;
}

export type FormErrors<T> = Partial<
  Record<keyof T, string>
>;

export interface ValidationResult<T> {
  valid: boolean;
  errors: FormErrors<T>;
  data?: T;
}

export interface BaseFormState<T> {
  values: T;
  errors: FormErrors<T>;
  touched: Partial<Record<keyof T, boolean>>;
  isSubmitting: boolean;
  isSubmitted: boolean;
}

// ============================================
// 7. ENQUIRY FORM TYPES
// ============================================

export type EnquiryService =
  | "Recruitment"
  | "Tourism"
  | "Travel Booking"
  | "Accommodation"
  | "Vehicle Services"
  | "Financial Services";

export type EnquiryType =
  | "General Enquiry"
  | "Service Information"
  | "Pricing Information"
  | "Booking Enquiry"
  | "Business Partnership"
  | "Other";

export type ContactMethod =
  | "Phone Call"
  | "Email"
  | "WhatsApp";

export type BudgetOption =
  | "Below ₹5,000"
  | "₹5,000–₹10,000"
  | "₹10,000–₹25,000"
  | "₹25,000–₹50,000"
  | "Above ₹50,000"
  | "Not Decided"
  | "";

export interface EnquiryFormData {
  name: string;
  email: string;
  phone: string;
  service: EnquiryService;
  enquiryType: EnquiryType;
  contactMethod: ContactMethod;
  budget?: BudgetOption;
  message: string;
  privacyAccepted: boolean;
}

export interface Enquiry extends EnquiryFormData {
  id: ID;
  createdAt: string;
  updatedAt?: string;
  status?: EnquiryStatus;
}

export type EnquiryStatus =
  | "pending"
  | "in-progress"
  | "completed"
  | "cancelled";

// ============================================
// 8. CONTACT FORM TYPES
// ============================================

export type ContactService =
  | EnquiryService
  | "Other";

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  service: ContactService;
  message: string;
  privacyAccepted: boolean;
}

export interface ContactMessage extends ContactFormData {
  id: ID;
  createdAt: string;
  status?: "unread" | "read" | "replied";
}

// ============================================
// 9. TESTIMONIAL TYPES
// ============================================

export interface Testimonial {
  id: ID;
  name: string;
  role?: string;
  company?: string;
  message: string;
  rating: number;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  createdAt?: string;
}

export interface TestimonialValidation {
  isValid: boolean;
  errors: string[];
}

// ============================================
// 10. DESTINATION TYPES
// ============================================

export type DestinationCategory =
  | "domestic"
  | "international";

export interface Destination {
  id: ID;
  name: string;
  country: string;
  description: string;
  image: string;
  imageAlt?: string;
  category: DestinationCategory;
  price?: number;
  duration?: string;
  popular?: boolean;
  href?: string;
}

// ============================================
// 11. BOOKING TYPES
// ============================================

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type BookingType =
  | "travel"
  | "accommodation"
  | "vehicle";

export interface Booking {
  id: ID;
  customerName: string;
  email: string;
  phone: string;
  bookingType: BookingType;
  serviceName: string;
  startDate: string;
  endDate?: string;
  guests?: number;
  amount?: number;
  status: BookingStatus;
  createdAt: string;
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  bookingType: BookingType;
  serviceName: string;
  startDate: string;
  endDate?: string;
  guests?: number;
  message?: string;
}

// ============================================
// 12. RECRUITMENT TYPES
// ============================================

export type EmploymentType =
  | "Full-time"
  | "Part-time"
  | "Contract"
  | "Internship"
  | "Temporary";

export type JobStatus =
  | "open"
  | "closed"
  | "filled";

export interface Job {
  id: ID;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  employmentType: EmploymentType;
  salary?: string;
  experience?: string;
  status: JobStatus;
  createdAt: string;
  closingDate?: string;
}

export interface JobApplication {
  id?: ID;
  jobId: ID;
  name: string;
  email: string;
  phone: string;
  resumeUrl?: string;
  experience?: string;
  message?: string;
  createdAt?: string;
}

// ============================================
// 13. VEHICLE TYPES
// ============================================

export type VehicleType =
  | "Car"
  | "SUV"
  | "Van"
  | "Bus"
  | "Tempo Traveller"
  | "Other";

export interface Vehicle {
  id: ID;
  name: string;
  type: VehicleType;
  description: string;
  image?: string;
  imageAlt?: string;
  capacity: number;
  pricePerDay?: number;
  available: boolean;
  features?: string[];
}

// ============================================
// 14. ACCOMMODATION TYPES
// ============================================

export type AccommodationType =
  | "Hotel"
  | "Resort"
  | "Guest House"
  | "Apartment"
  | "Homestay";

export interface Accommodation {
  id: ID;
  name: string;
  type: AccommodationType;
  location: string;
  description: string;
  image?: string;
  imageAlt?: string;
  pricePerNight?: number;
  rating?: number;
  amenities?: string[];
  available: boolean;
}

// ============================================
// 15. FINANCIAL SERVICE TYPES
// ============================================

export type FinancialServiceType =
  | "Consultation"
  | "Financial Planning"
  | "Business Support"
  | "Other";

export interface FinancialService {
  id: ID;
  name: string;
  type: FinancialServiceType;
  description: string;
  features?: string[];
  active: boolean;
}

// ============================================
// 16. API RESPONSE TYPES
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
}

export interface ApiError {
  message: string;
  statusCode?: number;
  errors?: Record<string, string>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: SortOrder;
  search?: string;
}

// ============================================
// 17. LOADING AND ASYNC TYPES
// ============================================

export interface AsyncState<T> {
  data: T | null;
  status: Status;
  error: string | null;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

// ============================================
// 18. UI COMPONENT TYPES
// ============================================

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger"
  | "success"
  | "ghost";

export type ButtonSize =
  | "sm"
  | "md"
  | "lg";

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
}

export interface SectionTitleProps {
  title: string;
  subtitle?: string;
  badge?: string;
  alignment?: Alignment;
  showUnderline?: boolean;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  children?: ReactNode;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

export interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon?: ReactNode;
  image?: string;
  imageAlt?: string;
  buttonText?: string;
  className?: string;
}

// ============================================
// 19. MODAL TYPES
// ============================================

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

// ============================================
// 20. NOTIFICATION TYPES
// ============================================

export type NotificationType =
  | "success"
  | "error"
  | "warning"
  | "info";

export interface Notification {
  id: ID;
  type: NotificationType;
  title?: string;
  message: string;
  duration?: number;
  dismissible?: boolean;
}

// ============================================
// 21. FILTER TYPES
// ============================================

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterState {
  search?: string;
  category?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: SortOrder;
}

// ============================================
// 22. USER TYPES
// ============================================

export type UserRole =
  | "admin"
  | "manager"
  | "staff"
  | "customer";

export interface User {
  id: ID;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

// ============================================
// 23. FILE UPLOAD TYPES
// ============================================

export interface UploadedFile {
  id: ID;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: string;
}

export interface FileValidationOptions {
  maxSize?: number;
  allowedTypes?: string[];
  maxFiles?: number;
}

// ============================================
// 24. ENVIRONMENT TYPES
// ============================================

export interface AppConfig {
  appName: string;
  appDescription: string;
  appUrl: string;
  environment: "development" | "production" | "test";
}

// ============================================
// 25. RUNTIME TYPE GUARDS
// ============================================

export function isString(
  value: unknown
): value is string {
  return typeof value === "string";
}

export function isNonEmptyString(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0
  );
}

export function isNumber(
  value: unknown
): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value)
  );
}

export function isBoolean(
  value: unknown
): value is boolean {
  return typeof value === "boolean";
}

export function isArray(
  value: unknown
): value is unknown[] {
  return Array.isArray(value);
}

export function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

export function isValidEmailAddress(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
  );
}

export function isValidIndianMobile(
  value: unknown
): value is string {
  if (typeof value !== "string") return false;

  const phone = value.replace(/[\s()-]/g, "");

  return /^[6-9]\d{9}$/.test(phone);
}

export function isValidRating(
  value: unknown
): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 1 &&
    value <= 5
  );
}

export function isValidURL(
  value: unknown
): value is string {
  if (typeof value !== "string") return false;

  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );
  } catch {
    return false;
  }
}

// ============================================
// 26. DEFAULT EXPORT
// ============================================

const types = {
  isString,
  isNonEmptyString,
  isNumber,
  isBoolean,
  isArray,
  isRecord,
  isValidEmailAddress,
  isValidIndianMobile,
  isValidRating,
  isValidURL,
};

export default types;