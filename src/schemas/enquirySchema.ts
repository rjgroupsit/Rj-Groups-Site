import { z } from "zod";

// ============================================
// RJ-GROUPS - ENQUIRY VALIDATION SCHEMA
// File: src/schemas/enquirySchema.ts
// ============================================

// --------------------------------------------
// CONSTANTS
// --------------------------------------------

export const ENQUIRY_SERVICES = [
  "Recruitment",
  "Tourism",
  "Travel Booking",
  "Accommodation",
  "Vehicle Services",
  "Financial Services",
] as const;

export const ENQUIRY_TYPES = [
  "General Enquiry",
  "Service Information",
  "Pricing Information",
  "Booking Enquiry",
  "Business Partnership",
  "Other",
] as const;

export const CONTACT_METHODS = [
  "Phone Call",
  "Email",
  "WhatsApp",
] as const;

export const BUDGET_OPTIONS = [
  "Below ₹5,000",
  "₹5,000–₹10,000",
  "₹10,000–₹25,000",
  "₹25,000–₹50,000",
  "Above ₹50,000",
  "Not Decided",
] as const;

// --------------------------------------------
// REGEX PATTERNS
// --------------------------------------------

const NAME_REGEX =
  /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u;

const EMAIL_REGEX =
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const PHONE_REGEX =
  /^[6-9]\d{9}$/;

// --------------------------------------------
// FIELD VALIDATION SCHEMAS
// --------------------------------------------

export const enquiryNameSchema = z
  .string()
  .trim()
  .min(3, "Name must contain at least 3 characters.")
  .max(60, "Name cannot exceed 60 characters.")
  .regex(
    NAME_REGEX,
    "Name can contain only letters, spaces, apostrophes, dots, and hyphens."
  );

export const enquiryEmailSchema = z
  .string()
  .trim()
  .min(1, "Email address is required.")
  .max(254, "Email address is too long.")
  .regex(
    EMAIL_REGEX,
    "Please enter a valid email address."
  );

export const enquiryPhoneSchema = z
  .string()
  .trim()
  .transform((phone) => phone.replace(/[\s()-]/g, ""))
  .refine(
    (phone) => PHONE_REGEX.test(phone),
    "Enter a valid 10-digit Indian mobile number."
  );

export const enquiryServiceSchema = z
  .enum(ENQUIRY_SERVICES, {
    errorMap: () => ({
      message: "Please select a valid service.",
    }),
  });

export const enquiryTypeSchema = z
  .enum(ENQUIRY_TYPES, {
    errorMap: () => ({
      message: "Please select a valid enquiry type.",
    }),
  });

export const contactMethodSchema = z
  .enum(CONTACT_METHODS, {
    errorMap: () => ({
      message: "Please select a contact method.",
    }),
  });

export const budgetSchema = z
  .union([
    z.enum(BUDGET_OPTIONS),
    z.literal(""),
  ])
  .optional();

export const enquiryMessageSchema = z
  .string()
  .trim()
  .min(10, "Message must contain at least 10 characters.")
  .max(1000, "Message cannot exceed 1000 characters.");

// --------------------------------------------
// COMPLETE ENQUIRY FORM SCHEMA
// --------------------------------------------

export const enquirySchema = z.object({
  name: enquiryNameSchema,

  email: enquiryEmailSchema,

  phone: enquiryPhoneSchema,

  service: enquiryServiceSchema,

  enquiryType: enquiryTypeSchema,

  contactMethod: contactMethodSchema,

  budget: budgetSchema,

  message: enquiryMessageSchema,

  privacyAccepted: z
    .boolean()
    .refine(
      (accepted) => accepted === true,
      "You must accept the privacy policy."
    ),
});

// --------------------------------------------
// TYPESCRIPT TYPES
// --------------------------------------------

// Input type before transformations
export type EnquiryFormInput = z.input<
  typeof enquirySchema
>;

// Output type uses the canonical EnquiryFormData from @/types
// to avoid duplicate type declarations.
// EnquiryFormData is defined in src/types/index.ts

// --------------------------------------------
// FIELD ERROR TYPE
// --------------------------------------------

export type EnquiryFieldErrors = Partial<
  Record<keyof EnquiryFormInput, string>
>;

// --------------------------------------------
// VALIDATION HELPER
// --------------------------------------------

export function validateEnquiry(
  values: unknown
) {
  const result = enquirySchema.safeParse(values);

  if (result.success) {
    return {
      success: true as const,
      data: result.data,
      errors: {} as EnquiryFieldErrors,
    };
  }

  const errors: EnquiryFieldErrors = {};

  for (const issue of result.error.issues) {
    const field = issue.path[0];

    if (
      typeof field === "string" &&
      field in enquirySchema.shape
    ) {
      const key = field as keyof EnquiryFormInput;

      if (!errors[key]) {
        errors[key] = issue.message;
      }
    }
  }

  return {
    success: false as const,
    data: null,
    errors,
  };
}

// --------------------------------------------
// SINGLE FIELD VALIDATION
// --------------------------------------------

export function validateEnquiryField(
  field: keyof EnquiryFormInput,
  value: unknown
): string | undefined {
  const fieldSchemas = {
    name: enquiryNameSchema,
    email: enquiryEmailSchema,
    phone: enquiryPhoneSchema,
    service: enquiryServiceSchema,
    enquiryType: enquiryTypeSchema,
    contactMethod: contactMethodSchema,
    budget: budgetSchema,
    message: enquiryMessageSchema,
    privacyAccepted: z
      .boolean()
      .refine(
        (accepted) => accepted === true,
        "You must accept the privacy policy."
      ),
  };

  const result = fieldSchemas[field].safeParse(value);

  if (!result.success) {
    return result.error.issues[0]?.message;
  }

  return undefined;
}

// --------------------------------------------
// CHECK WHETHER ENQUIRY DATA IS VALID
// --------------------------------------------

export function isValidEnquiry(
  values: unknown
): values is EnquiryFormInput {
  return enquirySchema.safeParse(values).success;
}

// --------------------------------------------
// DEFAULT EXPORT
// --------------------------------------------

export default enquirySchema;