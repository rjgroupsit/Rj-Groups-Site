"use client";

import { useState, FormEvent } from "react";
import { Input, Select, Textarea } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { Sparkles, Shield, Laptop, Monitor, ArrowRight } from "lucide-react";

const serviceTypes = [
  { value: "Web Development", label: "Web Development" },
  { value: "Mobile App Development", label: "Mobile App Development" },
  { value: "Custom Software", label: "Custom Software" },
  { value: "E-commerce Development", label: "E-commerce Development" },
  { value: "Software Maintenance", label: "Software Maintenance" },
  { value: "Other", label: "Other Software Service" },
];

export default function SoftwareDevelopmentPage() {
  const { notify } = useNotify();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    notify({
      type: "success",
      title: "Project Enquiry Submitted",
      message: "Our engineering team will review your requirements and contact you shortly.",
    });
    e.currentTarget.reset();
  };

  return (
    <ServicePageShell
      badge="Software Development"
      titleLead="Software"
      titleAccent="Development"
      heroDescription="Custom software development solutions for businesses of all sizes—modern React & Python web applications, mobile apps, and scalable enterprise platforms."
      heroHeadingId="software-hero-heading"
      formBadge="Software Solutions"
      formTitle="Software Development Enquiry"
      formSubtitle="Share your project requirements and our engineering team will assist you with custom software solutions."
      formHeadingId="software-heading"
      featuresBadge="Our Expertise"
      featuresTitle="Software Development Services"
      featuresSubtitle="We build reliable, high-performance digital products tailored to your business."
      featuresHeadingId="software-services-heading"
      features={[
        { icon: Monitor, title: "Web Development", description: "Responsive websites and modern React & Next.js web apps." },
        { icon: Laptop, title: "Mobile App Development", description: "Cross-platform iOS and Android mobile applications." },
        { icon: Shield, title: "Custom Software", description: "Scalable Python backends and enterprise workflows." },
        { icon: Sparkles, title: "E-commerce Solutions", description: "High-converting online stores with secure payments." },
      ]}
      ctaTitle="Need Software Development?"
      ctaDescription="Custom web, mobile, and enterprise software built for performance. Connect with our team today."
      ctaHeadingId="software-cta-heading"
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
          <Input label="Company Name" name="company" placeholder="Your company name" />
          <Input label="Budget (Optional)" name="budget" placeholder="e.g., ₹50,000" />
        </div>

        <Textarea label="Requirements & Details *" name="requirements" placeholder="Describe your software development needs..." rows={4} required />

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
