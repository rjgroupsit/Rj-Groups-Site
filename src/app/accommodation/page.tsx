"use client";

import { useState, FormEvent } from "react";
import { Input, Select, Textarea } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { Hotel, Calendar, Sparkles, Bed, ArrowRight } from "lucide-react";

const accommodationTypes = [
  { value: "Hotel", label: "Hotel" },
  { value: "Resort", label: "Resort" },
  { value: "Guest House", label: "Guest House" },
  { value: "Apartment", label: "Apartment" },
  { value: "Homestay", label: "Homestay" },
];

const budgetRanges = [
  { value: "Budget", label: "Budget (₹1,000 – ₹3,000/night)" },
  { value: "Mid-Range", label: "Mid-Range (₹3,000 – ₹8,000/night)" },
  { value: "Luxury", label: "Luxury (₹8,000+/night)" },
  { value: "Flexible", label: "Flexible" },
];

export default function AccommodationPage() {
  const { notify } = useNotify();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    notify({
      type: "success",
      title: "Accommodation Enquiry Sent",
      message: "Our stay specialists will share verified options matching your dates shortly.",
    });
    e.currentTarget.reset();
  };

  return (
    <ServicePageShell
      badge="Comfortable Stays"
      titleLead="Accommodation"
      titleAccent="Assistance"
      heroDescription="Accommodation assistance for comfortable and convenient stays. We help you find the ideal hotel, resort, or homestay for your trip."
      heroHeadingId="accommodation-hero-heading"
      formBadge="Find Your Stay"
      formTitle="Accommodation Enquiry"
      formSubtitle="Tell us your preferences and we will help you find the best accommodation for your stay."
      formHeadingId="accommodation-heading"
      featuresBadge="Our Services"
      featuresTitle="Accommodation Services"
      featuresSubtitle="We provide comprehensive assistance for all your stay and booking needs."
      featuresHeadingId="accommodation-services-heading"
      features={[
        { icon: Hotel, title: "Hotel Bookings", description: "Wide range of verified stays from budget to luxury." },
        { icon: Calendar, title: "Flexible Dates", description: "Assistance with check-in and check-out flexibility." },
        { icon: Bed, title: "Room Preferences", description: "Rooms matched closely to your group and comfort needs." },
        { icon: Sparkles, title: "Special Requests", description: "Coordinate special arrangements and amenities." },
      ]}
      ctaTitle="Find Your Perfect Stay"
      ctaDescription="Let us help you discover comfortable and convenient accommodation options for your next trip."
      ctaHeadingId="accommodation-cta-heading"
    >
      <form onSubmit={handleSubmit} className="space-y-4 card-gold-gradient p-6 sm:p-8 rounded-2xl">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Full Name *" name="name" placeholder="Enter your name" required />
          <Input label="Email Address *" type="email" name="email" placeholder="example@gmail.com" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Mobile Number *" type="tel" name="phone" placeholder="10-digit mobile number" maxLength={10} inputMode="numeric" required />
          <Select label="Accommodation Type *" name="accType" options={accommodationTypes} placeholder="Select type" defaultValue="" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Destination *" name="destination" placeholder="City or area" required />
          <Select label="Budget Range *" name="budget" options={budgetRanges} placeholder="Select budget" defaultValue="" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Check-in Date *" type="date" name="checkIn" required />
          <Input label="Check-out Date *" type="date" name="checkOut" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Number of Guests *" type="number" name="guests" min={1} max={20} defaultValue={1} required />
          <Input label="Number of Rooms *" type="number" name="rooms" min={1} max={10} defaultValue={1} required />
        </div>

        <Textarea label="Special Requirements" name="requirements" placeholder="Amenities needed, accessibility, meal plans, etc." rows={3} />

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
