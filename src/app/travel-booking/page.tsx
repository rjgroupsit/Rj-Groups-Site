"use client";

import { useState, FormEvent } from "react";
import { Input, Select, Textarea } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { Plane, Calendar, Users, MapPin, ArrowRight } from "lucide-react";

const travelTypes = [
  { value: "Domestic Flight", label: "Domestic Flight" },
  { value: "International Flight", label: "International Flight" },
  { value: "Train", label: "Train" },
  { value: "Bus", label: "Bus" },
  { value: "Car Rental", label: "Car Rental" },
];

const travelClasses = [
  { value: "Economy", label: "Economy" },
  { value: "Premium Economy", label: "Premium Economy" },
  { value: "Business", label: "Business" },
  { value: "First Class", label: "First Class" },
];

export default function TravelBookingPage() {
  const { notify } = useNotify();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    notify({
      type: "success",
      title: "Booking Request Received",
      message: "Our travel desk will contact you shortly with the best itinerary options.",
    });
    e.currentTarget.reset();
  };

  return (
    <ServicePageShell
      badge="Convenient Booking"
      titleLead="Travel Booking"
      titleAccent="Assistance"
      heroDescription="Convenient travel planning and booking assistance. Our team helps you with flight, train, bus, and car rental bookings for a smooth journey."
      heroHeadingId="travel-hero-heading"
      formBadge="Book Your Journey"
      formTitle="Travel Booking Request"
      formSubtitle="Fill in your travel details and our team will assist you with the best options and pricing."
      formHeadingId="booking-heading"
      featuresBadge="Our Services"
      featuresTitle="Travel Booking Services"
      featuresSubtitle="We provide comprehensive booking assistance for all your travel needs."
      featuresHeadingId="travel-services-heading"
      features={[
        { icon: Plane, title: "Flight Bookings", description: "Domestic and international flight reservations." },
        { icon: Calendar, title: "Schedule Planning", description: "Optimized itineraries for your journey." },
        { icon: Users, title: "Group Bookings", description: "Special rates for family and corporate travel." },
        { icon: MapPin, title: "Multi-City Trips", description: "Complex itineraries handled seamlessly." },
      ]}
      ctaTitle="Ready to Plan Your Trip?"
      ctaDescription="Let our team handle the details while you enjoy the journey. Contact us for personalized travel assistance."
      ctaHeadingId="travel-cta-heading"
    >
      <form onSubmit={handleSubmit} className="space-y-4 card-gold-gradient p-6 sm:p-8 rounded-2xl">
        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Full Name *" name="name" placeholder="Enter your name" required />
          <Input label="Email Address *" type="email" name="email" placeholder="example@gmail.com" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Mobile Number *" type="tel" name="phone" placeholder="10-digit mobile number" maxLength={10} inputMode="numeric" required />
          <Select label="Travel Type *" name="travelType" options={travelTypes} placeholder="Select travel type" defaultValue="" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Select label="Travel Class *" name="travelClass" options={travelClasses} placeholder="Select class" defaultValue="" required />
          <Input label="Departure City *" name="from" placeholder="Departure city" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Destination *" name="to" placeholder="Destination city" required />
          <Input label="Travel Date *" type="date" name="travelDate" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Return Date" type="date" name="returnDate" />
          <Input label="Number of Travelers *" type="number" name="travelers" min={1} max={10} defaultValue={1} required />
        </div>

        <Textarea label="Special Requirements" name="requirements" placeholder="Any specific preferences or special requests..." rows={3} />

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 font-semibold py-3 px-5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f3d56f] text-[#080808] hover:shadow-[0_12px_30px_-10px_rgba(212,175,55,0.55)] transition-all cursor-pointer disabled:opacity-60"
        >
          <span>{submitting ? "Submitting..." : "Submit Booking Request"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </ServicePageShell>
  );
}
