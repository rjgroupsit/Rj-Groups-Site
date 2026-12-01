"use client";

import { useState, FormEvent } from "react";
import { Input, Select, Textarea } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { Sparkles, Shield, CreditCard, Building2, ArrowRight } from "lucide-react";

const serviceTypes = [
  { value: "Personal Remittance", label: "Personal Remittance" },
  { value: "Business Remittance", label: "Business Remittance" },
  { value: "Education Remittance", label: "Education Remittance" },
  { value: "Family Support", label: "Family Support" },
  { value: "Medical Remittance", label: "Medical Remittance" },
  { value: "Other", label: "Other Remittance Service" },
];

export default function SendMoneyAbroadPage() {
  const { notify } = useNotify();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    notify({
      type: "success",
      title: "Remittance Enquiry Submitted",
      message: "Our remittance desk will contact you with transfer steps and fee details.",
    });
    e.currentTarget.reset();
  };

  return (
    <ServicePageShell
      badge="Send Money Abroad"
      titleLead="Send Money"
      titleAccent="Abroad"
      heroDescription="Secure and fast international money transfer services. Send funds to family, universities, or partners worldwide with competitive rates."
      heroHeadingId="remit-hero-heading"
      formBadge="Money Transfer"
      formTitle="Send Money Abroad Enquiry"
      formSubtitle="Share your remittance requirements and our specialists will guide you through a smooth transfer."
      formHeadingId="remit-heading"
      featuresBadge="Our Expertise"
      featuresTitle="Remittance Services Offered"
      featuresSubtitle="We provide secure, compliant, and fast international money transfer services."
      featuresHeadingId="remit-services-heading"
      features={[
        { icon: CreditCard, title: "Personal Remittance", description: "Send money to family and friends abroad safely." },
        { icon: Building2, title: "Business Remittance", description: "Reliable international payments for business needs." },
        { icon: Shield, title: "Education Remittance", description: "Direct tuition and university fee transfers." },
        { icon: Sparkles, title: "Medical Remittance", description: "Priority transfers for overseas medical needs." },
      ]}
      ctaTitle="Need to Send Money Abroad?"
      ctaDescription="Fast, secure, and transparent international money transfer services. Connect with our team today."
      ctaHeadingId="remit-cta-heading"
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
          <Input label="Destination Country" name="destination" placeholder="e.g., USA, UK, UAE" />
          <Input label="Amount (Optional)" type="number" name="amount" placeholder="e.g., 10000" />
        </div>

        <Textarea label="Requirements & Details *" name="requirements" placeholder="Describe your remittance needs..." rows={4} required />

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
