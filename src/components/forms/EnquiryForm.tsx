"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface EnquiryFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  enquiryType: string;
  preferredContact: string;
  budget: string;
  message: string;
  privacyConsent: boolean;
}

interface EnquiryFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  enquiryType?: string;
  preferredContact?: string;
  budget?: string;
  message?: string;
  privacyConsent?: string;
}

const initialFormData: EnquiryFormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  enquiryType: "",
  preferredContact: "",
  budget: "",
  message: "",
  privacyConsent: false,
};

const services = [
  "Recruitment",
  "Tourism",
  "Travel Booking",
  "Accommodation",
  "Vehicle Services",
  "Financial Services",
  "Foreign Currency Exchange",
  "Send Money Abroad",
  "Software Development",
  "Other",
];

const enquiryTypes = [
  "General Enquiry",
  "Service Information",
  "Pricing Information",
  "Booking Enquiry",
  "Business Partnership",
  "Other",
];

const contactMethods = [
  "Phone Call",
  "Email",
  "WhatsApp",
];

const budgetOptions = [
  "Below ₹5,000",
  "₹5,000 - ₹10,000",
  "₹10,000 - ₹25,000",
  "₹25,000 - ₹50,000",
  "Above ₹50,000",
  "Not Decided",
];

export default function EnquiryForm() {
  const [formData, setFormData] =
    useState<EnquiryFormData>(initialFormData);

  const [errors, setErrors] =
    useState<EnquiryFormErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  // FORM VALIDATION
  const validateForm = (): EnquiryFormErrors => {
    const newErrors: EnquiryFormErrors = {};

    // NAME VALIDATION
    const name = formData.name.trim();

    if (!name) {
      newErrors.name = "Full name is required.";
    } else if (name.length < 3) {
      newErrors.name = "Name must contain at least 3 characters.";
    } else if (name.length > 60) {
      newErrors.name = "Name cannot exceed 60 characters.";
    } else if (!/^[\p{L}\p{M} .'-]+$/u.test(name)) {
      newErrors.name = "Please enter a valid name.";
    }

    // EMAIL VALIDATION
    const email = formData.email.trim();

    if (!email) {
      newErrors.email = "Email address is required.";
    } else if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    // PHONE VALIDATION
    const phone = formData.phone.trim();

    if (!phone) {
      newErrors.phone = "Mobile number is required.";
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone =
        "Enter a valid 10-digit Indian mobile number.";
    }

    // SERVICE VALIDATION
    if (!formData.service) {
      newErrors.service = "Please select a service.";
    } else if (!services.includes(formData.service)) {
      newErrors.service = "Please select a valid service.";
    }

    // ENQUIRY TYPE VALIDATION
    if (!formData.enquiryType) {
      newErrors.enquiryType = "Please select an enquiry type.";
    } else if (!enquiryTypes.includes(formData.enquiryType)) {
      newErrors.enquiryType = "Invalid enquiry type.";
    }

    // CONTACT METHOD VALIDATION
    if (!formData.preferredContact) {
      newErrors.preferredContact =
        "Please select your preferred contact method.";
    } else if (!contactMethods.includes(formData.preferredContact)) {
      newErrors.preferredContact =
        "Please select a valid contact method.";
    }

    // BUDGET VALIDATION
    if (
      formData.budget &&
      !budgetOptions.includes(formData.budget)
    ) {
      newErrors.budget = "Please select a valid budget.";
    }

    // MESSAGE VALIDATION
    const message = formData.message.trim();

    if (!message) {
      newErrors.message = "Please enter your enquiry message.";
    } else if (message.length < 10) {
      newErrors.message =
        "Message must contain at least 10 characters.";
    } else if (message.length > 1000) {
      newErrors.message =
        "Message cannot exceed 1000 characters.";
    }

    // PRIVACY CONSENT
    if (!formData.privacyConsent) {
      newErrors.privacyConsent =
        "Please accept the privacy policy to continue.";
    }

    return newErrors;
  };

  // HANDLE INPUT CHANGES
  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = event.target;

    const checked =
      type === "checkbox" &&
      (event.target as HTMLInputElement).checked;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));

    setSuccessMessage("");
    setSubmitError("");
  };

  // HANDLE FORM SUBMISSION
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting) return;

    setSuccessMessage("");
    setSubmitError("");

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(
        validationErrors
      )[0];

      document.getElementById(firstErrorField)?.focus();

      return;
    }

    try {
      setIsSubmitting(true);

      // Prepare validated enquiry data.
      const enquiryData = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        service: formData.service,
        enquiryType: formData.enquiryType,
        preferredContact: formData.preferredContact,
        budget: formData.budget,
        message: formData.message.trim(),
      };

      // DEMO MODE:
      // Replace this section with your backend API request.
      console.log("Enquiry Form Data:", enquiryData);

      setSuccessMessage(
        "Your enquiry has passed validation successfully. Connect a backend to receive and save this enquiry."
      );

      setFormData(initialFormData);
      setErrors({});
    } catch {
      setSubmitError(
        "Unable to process your enquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // COMMON INPUT STYLE
  const inputStyle =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

  const getInputClass = (hasError?: boolean) =>
    `${inputStyle} ${hasError ? "border-red-500 focus:ring-red-200" : ""}`;

  const errorStyle = "mt-1 text-sm text-red-600";

  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-10">

          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Send Your Enquiry
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Enquiry{" "}
            <span className="text-blue-600">
              Form
            </span>
          </h2>

          <p className="text-gray-600 mt-4 leading-7 max-w-2xl mx-auto">
            Tell us what you are looking for. Our team can
            assist you with information about RJ-GROUPS services.
          </p>

        </div>

        {/* FORM CARD */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10">

          <form onSubmit={handleSubmit} noValidate>

            {/* SUCCESS MESSAGE */}
            {successMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-green-700"
              >
                <p className="font-semibold">
                  Enquiry Validation Successful!
                </p>
                <p className="text-sm mt-1">
                  {successMessage}
                </p>
              </div>
            )}

            {/* SUBMISSION ERROR */}
            {submitError && (
              <div
                role="alert"
                className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
              >
                {submitError}
              </div>
            )}

            {/* PERSONAL INFORMATION */}
            <div className="mb-8">

              <h3 className="text-xl font-bold text-gray-900 mb-5">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* NAME */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={60}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "name-error" : undefined
                    }
                    className={getInputClass(Boolean(errors.name))}
                  />

                  {errors.name && (
                    <p id="name-error" className={errorStyle}>
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Email Address{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={254}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "email-error" : undefined
                    }
                    className={getInputClass(Boolean(errors.email))}
                  />

                  {errors.email && (
                    <p id="email-error" className={errorStyle}>
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* PHONE */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Mobile Number{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength={10}
                    inputMode="numeric"
                    autoComplete="tel-national"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "phone-error" : undefined
                    }
                    className={getInputClass(Boolean(errors.phone))}
                  />

                  {errors.phone && (
                    <p id="phone-error" className={errorStyle}>
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* PREFERRED CONTACT */}
                <div>
                  <label
                    htmlFor="preferredContact"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Preferred Contact Method{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="preferredContact"
                    name="preferredContact"
                    value={formData.preferredContact}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.preferredContact)}
                    aria-describedby={
                      errors.preferredContact
                        ? "preferredContact-error"
                        : undefined
                    }
                    className={getInputClass(
                      Boolean(errors.preferredContact)
                    )}
                  >
                    <option value="">Choose contact method</option>

                    {contactMethods.map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </select>

                  {errors.preferredContact && (
                    <p
                      id="preferredContact-error"
                      className={errorStyle}
                    >
                      {errors.preferredContact}
                    </p>
                  )}
                </div>

              </div>
            </div>

            {/* ENQUIRY INFORMATION */}
            <div className="border-t border-gray-200 pt-8">

              <h3 className="text-xl font-bold text-gray-900 mb-5">
                Enquiry Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* SERVICE */}
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Select Service{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? "service-error" : undefined
                    }
                    className={getInputClass(Boolean(errors.service))}
                  >
                    <option value="">Choose a service</option>

                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>

                  {errors.service && (
                    <p id="service-error" className={errorStyle}>
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* ENQUIRY TYPE */}
                <div>
                  <label
                    htmlFor="enquiryType"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Enquiry Type{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="enquiryType"
                    name="enquiryType"
                    value={formData.enquiryType}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.enquiryType)}
                    aria-describedby={
                      errors.enquiryType
                        ? "enquiryType-error"
                        : undefined
                    }
                    className={getInputClass(
                      Boolean(errors.enquiryType)
                    )}
                  >
                    <option value="">Choose enquiry type</option>

                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>

                  {errors.enquiryType && (
                    <p id="enquiryType-error" className={errorStyle}>
                      {errors.enquiryType}
                    </p>
                  )}
                </div>

                {/* BUDGET */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="budget"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Estimated Budget{" "}
                    <span className="text-gray-400 font-normal">
                      (Optional)
                    </span>
                  </label>

                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.budget)}
                    aria-describedby={
                      errors.budget ? "budget-error" : undefined
                    }
                    className={getInputClass(Boolean(errors.budget))}
                  >
                    <option value="">Select your budget</option>

                    {budgetOptions.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>

                  {errors.budget && (
                    <p id="budget-error" className={errorStyle}>
                      {errors.budget}
                    </p>
                  )}
                </div>

                {/* MESSAGE */}
                <div className="md:col-span-2">

                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Describe Your Enquiry{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <span className="text-xs text-gray-500">
                      {formData.message.length}/1000
                    </span>
                  </div>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Please describe your requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={1000}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    className={`${getInputClass(
                      Boolean(errors.message)
                    )} resize-none`}
                  />

                  {errors.message && (
                    <p id="message-error" className={errorStyle}>
                      {errors.message}
                    </p>
                  )}

                </div>

              </div>
            </div>

            {/* PRIVACY CONSENT */}
            <div className="mt-8 border-t border-gray-200 pt-6">

              <div className="flex items-start gap-3">

                <input
                  id="privacyConsent"
                  name="privacyConsent"
                  type="checkbox"
                  checked={formData.privacyConsent}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.privacyConsent)}
                  aria-describedby={
                    errors.privacyConsent
                      ? "privacyConsent-error"
                      : undefined
                  }
                  className="mt-1 h-4 w-4 accent-blue-600"
                />

                <label
                  htmlFor="privacyConsent"
                  className="text-sm text-gray-600 leading-6"
                >
                  I agree to the processing of my personal
                  information for responding to my enquiry and
                  accept the{" "}
                  <a
                    href="/enquiry"
                    className="text-blue-600 font-semibold hover:underline"
                  >
                    Privacy Policy
                  </a>
                  .
                  <span className="text-red-500"> *</span>
                </label>

              </div>

              {errors.privacyConsent && (
                <p
                  id="privacyConsent-error"
                  className={errorStyle}
                >
                  {errors.privacyConsent}
                </p>
              )}

            </div>

            {/* SUBMIT BUTTON */}
            <div className="mt-8">

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span
                      className="h-5 w-5 rounded-full border-2 border-white border-t-transparent animate-spin"
                      aria-hidden="true"
                    />
                    Processing...
                  </>
                ) : (
                  <>
                    Submit Enquiry
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Fields marked with * are required.
              </p>

            </div>

          </form>

        </div>

      </div>
    </section>
  );
}