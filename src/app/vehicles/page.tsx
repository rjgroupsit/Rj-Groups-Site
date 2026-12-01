"use client";

import { useState, FormEvent } from "react";
import { Input, Select, Textarea } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { Car, Bus, Truck, Sparkles, ArrowRight } from "lucide-react";

const vehicleTypes = [
  { value: "Car", label: "Car (Sedan / Hatchback)" },
  { value: "SUV", label: "SUV" },
  { value: "Van", label: "Van (6–8 Seater)" },
  { value: "Tempo Traveller", label: "Tempo Traveller (12–17 Seater)" },
  { value: "Bus", label: "Bus (20+ Seater)" },
];

const rentalTypes = [
  { value: "Self Drive", label: "Self Drive" },
  { value: "With Driver", label: "With Driver" },
  { value: "Outstation", label: "Outstation Trip" },
  { value: "Local", label: "Local / City" },
  { value: "Airport Transfer", label: "Airport Transfer" },
];

export default function VehiclesPage() {
  const { notify } = useNotify();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    notify({
      type: "success",
      title: "Vehicle Enquiry Submitted",
      message: "Our fleet coordinator will get back to you with availability and rates.",
    });
    e.currentTarget.reset();
  };

  return (
    <ServicePageShell
      badge="Vehicle Solutions"
      titleLead="Vehicle"
      titleAccent="Services"
      heroDescription="Reliable vehicle solutions and transportation assistance for local, airport, and outstation travel—from sedans to group coaches."
      heroHeadingId="vehicles-hero-heading"
      formBadge="Book Your Ride"
      formTitle="Vehicle Service Enquiry"
      formSubtitle="Tell us your trip details and we will arrange the right vehicle for your journey."
      formHeadingId="vehicles-heading"
      featuresBadge="Our Fleet"
      featuresTitle="Vehicle Services"
      featuresSubtitle="Comprehensive transportation solutions tailored to individual and group travel needs."
      featuresHeadingId="vehicle-services-heading"
      features={[
        { icon: Car, title: "Car Rentals", description: "Sedans, SUVs, and hatchbacks for city and outstation travel." },
        { icon: Bus, title: "Group Travel", description: "Vans, tempo travellers, and buses for group tours." },
        { icon: Truck, title: "Commercial", description: "Commercial vehicles and fleet logistics support." },
        { icon: Sparkles, title: "Custom Plans", description: "Tailored packages for corporate and family events." },
      ]}
      ctaTitle="Need Transportation?"
      ctaDescription="From airport transfers to outstation trips, we have the right vehicle for your journey."
      ctaHeadingId="vehicles-cta-heading"
    >
      <form onSubmit={handleSubmit} className="space-y-4 card-gold-gradient p-6 sm:p-8 rounded-2xl">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Full Name *" name="name" placeholder="Enter your name" required />
          <Input label="Email Address *" type="email" name="email" placeholder="example@gmail.com" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Mobile Number *" type="tel" name="phone" placeholder="10-digit mobile number" maxLength={10} inputMode="numeric" required />
          <Select label="Vehicle Type *" name="vehicleType" options={vehicleTypes} placeholder="Select vehicle type" defaultValue="" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Select label="Rental Type *" name="rentalType" options={rentalTypes} placeholder="Select rental type" defaultValue="" required />
          <Input label="Pickup Location *" name="pickup" placeholder="Pickup city / address" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Drop Location" name="drop" placeholder="Drop city / address" />
          <Input label="Start Date *" type="date" name="startDate" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="End Date" type="date" name="endDate" />
          <Input label="Number of Passengers *" type="number" name="passengers" min={1} max={50} defaultValue={1} required />
        </div>

        <Textarea label="Additional Requirements" name="requirements" placeholder="Luggage space, driver preference, pickup time, etc." rows={3} />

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
