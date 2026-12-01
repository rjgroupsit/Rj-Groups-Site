"use client";

import { useState, FormEvent } from "react";
import { Input, Select, Textarea } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { Sparkles, Shield, CreditCard, Building2, ArrowRight } from "lucide-react";

const serviceTypes = [
  { value: "Currency Exchange", label: "Currency Exchange" },
  { value: "Forex Card", label: "Forex Card" },
  { value: "Remittance", label: "Remittance" },
  { value: "Travel Currency", label: "Travel Currency" },
  { value: "Business Forex", label: "Business Forex" },
  { value: "Other", label: "Other Forex Service" },
];

const currencyOptions = [
  { value: "USD", label: "USD - US Dollar" },
  { value: "EUR", label: "EUR - Euro" },
  { value: "GBP", label: "GBP - British Pound" },
  { value: "AED", label: "AED - UAE Dirham" },
  { value: "SGD", label: "SGD - Singapore Dollar" },
  { value: "THB", label: "THB - Thai Baht" },
];

export default function ForeignCurrencyExchangePage() {
  const { notify } = useNotify();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    notify({
      type: "success",
      title: "Forex Enquiry Submitted",
      message: "Our currency exchange desk will contact you with today's live rates.",
    });
    e.currentTarget.reset();
  };

  return (
    <ServicePageShell
      badge="Foreign Currency Exchange"
      titleLead="Foreign Currency"
      titleAccent="Exchange"
      heroDescription="Competitive foreign currency exchange services for travel, business, and personal needs. Get reliable rates with secure transactions."
      heroHeadingId="forex-hero-heading"
      formBadge="Forex Services"
      formTitle="Foreign Currency Exchange Enquiry"
      formSubtitle="Share your currency requirements and our forex experts will assist you promptly."
      formHeadingId="forex-heading"
      featuresBadge="Our Expertise"
      featuresTitle="Forex Services Offered"
      featuresSubtitle="We provide comprehensive foreign currency exchange and travel card solutions."
      featuresHeadingId="forex-services-heading"
      features={[
        { icon: CreditCard, title: "Currency Exchange", description: "Competitive rates for major global currencies." },
        { icon: Building2, title: "Forex Card", description: "Prepaid travel cards for international trips." },
        { icon: Shield, title: "Remittance", description: "Secure and compliant cross-border transfers." },
        { icon: Sparkles, title: "Travel Currency", description: "Ready currency for your overseas travel needs." },
      ]}
      ctaTitle="Need Currency Exchange?"
      ctaDescription="Competitive foreign currency exchange for your travel and business needs. Connect with our team today."
      ctaHeadingId="forex-cta-heading"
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
          <Select label="Currency" name="currency" options={currencyOptions} placeholder="Select currency (optional)" defaultValue="" />
          <Input label="Amount (Optional)" type="number" name="amount" placeholder="e.g., 5000" />
        </div>

        <Textarea label="Requirements & Details *" name="requirements" placeholder="Describe your currency exchange needs..." rows={4} required />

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
