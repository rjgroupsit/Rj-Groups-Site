"use client";

import { useState, FormEvent } from "react";
import { Input, Select, Textarea } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { Shield, CreditCard, Building2, Sparkles, ArrowRight } from "lucide-react";

const serviceTypes = [
  { value: "Financial Consultation", label: "Financial Consultation" },
  { value: "Business Financial Support", label: "Business Financial Support" },
  { value: "Investment Advisory", label: "Investment Advisory" },
  { value: "Tax Planning", label: "Tax Planning" },
  { value: "Insurance Advisory", label: "Insurance Advisory" },
  { value: "Loan Assistance", label: "Loan Assistance" },
  { value: "Other", label: "Other Financial Service" },
];

const budgetRanges = [
  { value: "Below ₹50,000", label: "Below ₹50,000" },
  { value: "₹50,000 - ₹1,00,000", label: "₹50,000 – ₹1,00,000" },
  { value: "₹1,00,000 - ₹5,00,000", label: "₹1,00,000 – ₹5,00,000" },
  { value: "₹5,00,000 - ₹10,00,000", label: "₹5,00,000 – ₹10,00,000" },
  { value: "Above ₹10,00,000", label: "Above ₹10,00,000" },
  { value: "Not Decided", label: "Not Decided / Consultation Only" },
];

export default function FinancialServicesPage() {
  const { notify } = useNotify();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    notify({
      type: "success",
      title: "Consultation Request Sent",
      message: "Our financial advisory team will reach out to discuss your enquiry.",
    });
    e.currentTarget.reset();
  };

  return (
    <ServicePageShell
      badge="Financial Expertise"
      titleLead="Financial"
      titleAccent="Services"
      heroDescription="Financial service information and consultation enquiries. Professional guidance for your financial planning, investment, and business support needs."
      heroHeadingId="financial-hero-heading"
      formBadge="Financial Guidance"
      formTitle="Financial Services Enquiry"
      formSubtitle="Share your requirements and our financial experts will assist you with personalized guidance."
      formHeadingId="financial-heading"
      featuresBadge="Our Expertise"
      featuresTitle="Financial Services Offered"
      featuresSubtitle="Comprehensive financial consultation and assistance services."
      featuresHeadingId="financial-services-heading"
      features={[
        { icon: CreditCard, title: "Consultation", description: "Expert financial advice tailored to your goals." },
        { icon: Building2, title: "Business Support", description: "Structured financial planning for business growth." },
        { icon: Shield, title: "Risk Management", description: "Insurance and investment risk assessment." },
        { icon: Sparkles, title: "Tax Planning", description: "Compliant tax strategy optimization." },
      ]}
      ctaTitle="Need Financial Guidance?"
      ctaDescription="Professional financial consultation for your personal and business needs. Connect with our team today."
      ctaHeadingId="financial-cta-heading"
    >
      <form onSubmit={handleSubmit} className="space-y-4 card-gold-gradient p-6 sm:p-8 rounded-2xl">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Full Name *" name="name" placeholder="Enter your name" required />
          <Input label="Email Address *" type="email" name="email" placeholder="example@gmail.com" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Mobile Number *" type="tel" name="phone" placeholder="10-digit mobile number" maxLength={10} inputMode="numeric" required />
          <Select label="Service Type *" name="serviceType" options={serviceTypes} placeholder="Select service" defaultValue="" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Select label="Budget Range" name="budget" options={budgetRanges} placeholder="Select budget (optional)" defaultValue="" />
          <Input label="Preferred Contact Time" name="contactTime" placeholder="e.g., Weekday mornings" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="City / Location" name="location" placeholder="Your city" />
          <Select
            label="Contact Method"
            name="contactMethod"
            options={[
              { value: "Phone Call", label: "Phone Call" },
              { value: "Email", label: "Email" },
              { value: "WhatsApp", label: "WhatsApp" },
              { value: "In-Person", label: "In-Person Meeting" },
            ]}
            placeholder="Preferred contact method"
            defaultValue=""
          />
        </div>

        <Textarea label="Requirements & Details *" name="requirements" placeholder="Describe your financial needs or questions..." rows={4} required />

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 font-semibold py-3 px-5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f3d56f] text-[#080808] hover:shadow-[0_12px_30px_-10px_rgba(212,175,55,0.55)] transition-all cursor-pointer disabled:opacity-60"
        >
          <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </ServicePageShell>
  );
}
