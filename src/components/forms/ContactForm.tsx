"use client";

import { FormEvent, useState } from "react";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  service: string;
  message: string;
  privacyConsent: boolean;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  service?: string;
  message?: string;
  privacyConsent?: string;
}

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  service: "",
  message: "",
  privacyConsent: false,
};

const serviceOptions = [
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

export default function ContactForm() {
  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // VALIDATION FUNCTION
  const validateForm = (): ContactFormErrors => {
    const newErrors: ContactFormErrors = {};

    // NAME VALIDATION
    const name = formData.name.trim();

    if (!name) {
      newErrors.name = "Full name is required.";
    } else if (name.length < 3) {
      newErrors.name = "Name must contain at least 3 characters.";
    } else if (name.length > 60) {
      newErrors.name = "Name cannot exceed 60 characters.";
    } else if (!/^[\p{L}\p{M} .'-]+$/u.test(name)) {
      newErrors.name = "Name contains invalid characters.";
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

    // SUBJECT VALIDATION
    const subject = formData.subject.trim();

    if (!subject) {
      newErrors.subject = "Subject is required.";
    } else if (subject.length < 5) {
      newErrors.subject =
        "Subject must contain at least 5 characters.";
    } else if (subject.length > 100) {
      newErrors.subject =
        "Subject cannot exceed 100 characters.";
    }

    // SERVICE VALIDATION
    if (!formData.service) {
      newErrors.service = "Please select a service.";
    } else if (!serviceOptions.includes(formData.service)) {
      newErrors.service = "Please select a valid service.";
    }

    // MESSAGE VALIDATION
    const message = formData.message.trim();

    if (!message) {
      newErrors.message = "Message is required.";
    } else if (message.length < 10) {
      newErrors.message =
        "Message must contain at least 10 characters.";
    } else if (message.length > 1000) {
      newErrors.message =
        "Message cannot exceed 1000 characters.";
    }

    // PRIVACY CONSENT VALIDATION
    if (!formData.privacyConsent) {
      newErrors.privacyConsent =
        "Please accept the privacy policy to continue.";
    }

    return newErrors;
  };

  // HANDLE INPUT CHANGE
  const handleChange = (
    event: React.ChangeEvent<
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
  };

  // HANDLE FORM SUBMISSION
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting) return;

    setSuccessMessage("");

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

      // FRONTEND DEMO:
      // Replace this section with your API/backend request.
      const submittedData = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        subject: formData.subject.trim(),
        service: formData.service,
        message: formData.message.trim(),
      };

      console.log("Contact form data:", submittedData);

      setSuccessMessage(
        "Thank you! Your form has passed validation. Connect a backend to receive and store enquiries."
      );

      setFormData(initialFormData);
      setErrors({});
    } catch {
      setSuccessMessage(
        "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // COMMON INPUT STYLE
  const inputStyle =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

  const errorStyle = "mt-1 text-sm text-red-600";

  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-10">

          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Get In Touch
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Contact{" "}
            <span className="text-blue-600">
              RJ-GROUPS
            </span>
          </h2>

          <p className="text-gray-600 mt-4 leading-7 max-w-2xl mx-auto">
            Have questions or need assistance? Complete the
            form below and tell us how we can help you.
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
                {successMessage}
              </div>
            )}

            {/* NAME AND EMAIL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* FULL NAME */}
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
                  className={`${inputStyle} ${
                    errors.name ? "border-red-500" : ""
                  }`}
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
                  className={`${inputStyle} ${
                    errors.email ? "border-red-500" : ""
                  }`}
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
                  className={`${inputStyle} ${
                    errors.phone ? "border-red-500" : ""
                  }`}
                />

                {errors.phone && (
                  <p id="phone-error" className={errorStyle}>
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* SUBJECT */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Subject <span className="text-red-500">*</span>
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Enter your subject"
                  value={formData.subject}
                  onChange={handleChange}
                  maxLength={100}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject
                      ? "subject-error"
                      : undefined
                  }
                  className={`${inputStyle} ${
                    errors.subject ? "border-red-500" : ""
                  }`}
                />

                {errors.subject && (
                  <p id="subject-error" className={errorStyle}>
                    {errors.subject}
                  </p>
                )}
              </div>

            </div>

            {/* SERVICE SELECTION */}
            <div className="mt-6">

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
                className={`${inputStyle} ${
                  errors.service ? "border-red-500" : ""
                }`}
              >
                <option value="">Choose a service</option>

                {serviceOptions.map((service) => (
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

            {/* MESSAGE */}
            <div className="mt-6">

              <div className="flex justify-between items-center mb-2">

                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-700"
                >
                  Your Message{" "}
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
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                maxLength={1000}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "message-error" : undefined
                }
                className={`${inputStyle} resize-none ${
                  errors.message ? "border-red-500" : ""
                }`}
              />

              {errors.message && (
                <p id="message-error" className={errorStyle}>
                  {errors.message}
                </p>
              )}

            </div>

            {/* PRIVACY CONSENT */}
            <div className="mt-6">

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
                  I agree to the processing of my information
                  for responding to my enquiry and accept the{" "}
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
                    Submitting...
                  </>
                ) : (
                  <>
                    Send Message
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>

            </div>

            <p className="text-xs text-gray-500 text-center mt-4">
              Fields marked with * are required.
            </p>

          </form>

        </div>

      </div>
    </section>
  );
}