"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { Car, Calendar, Users, MapPin, ChevronRight, ArrowRight, Sparkles, Bus, Truck } from "lucide-react";

const vehicleTypes = [
  { value: "Car", label: "Car (Sedan/Hatchback)" },
  { value: "SUV", label: "SUV" },
  { value: "Van", label: "Van (6-8 Seater)" },
  { value: "Tempo Traveller", label: "Tempo Traveller (12-17 Seater)" },
  { value: "Bus", label: "Bus (20+ Seater)" },
];

const rentalTypes = [
  { value: "Self Drive", label: "Self Drive" },
  { value: "With Driver", label: "With Driver" },
  { value: "Outstation", label: "Outstation Trip" },
  { value: "Local", label: "Local/City" },
  { value: "Airport Transfer", label: "Airport Transfer" },
];

export default function VehiclesPage() {
  const { notify } = useNotify();

  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-32 lg:pt-40 pb-16 lg:pb-20" style={{ background: "var(--background)" }} aria-labelledby="vehicles-hero-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-100px", right: "-100px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "400px", height: "400px", bottom: "-50px", left: "-50px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                background: "rgba(255, 106, 0, 0.15)",
                border: "1px solid rgba(255, 106, 0, 0.3)",
                color: "var(--primary-orange)",
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <motion.span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
              </motion.span>
              <span className="text-sm font-semibold">Vehicle Solutions</span>
            </motion.div>

            <motion.h1
              id="vehicles-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
              style={{ color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Vehicle
              <br />
              <span className="gradient-text-orange block">Services</span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Vehicle solutions and transportation assistance for different travel needs. From cars to buses, we help you find the right vehicle for your journey.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="vehicles-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-2xl mx-auto">
              <SectionTitle
                badge="Book Your Ride"
                title="Vehicle Service Enquiry"
                subtitle="Tell us your requirements and we'll help you find the perfect vehicle for your journey."
                alignment="center"
                headingLevel={2}
              />
            </div>
          </motion.div>

          <VehicleForm />
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="vehicle-services-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "400px", height: "400px", top: "10%", left: "-100px", opacity: 0.08 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              badge="Our Fleet"
              title="Vehicle Services"
              subtitle="We provide comprehensive vehicle solutions for all your transportation needs."
              headingLevel={2}
            />
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {[
              { icon: Car, title: "Car Rentals", description: "Sedans, SUVs and hatchbacks for city and outstation." },
              { icon: Bus, title: "Group Travel", description: "Vans, tempo travellers and buses for groups." },
              { icon: Truck, title: "Commercial", description: "Trucks and commercial vehicles for logistics." },
              { icon: Sparkles, title: "Special Needs", description: "Customized solutions for unique requirements." },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="relative card-hover group p-6"
                style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                </motion.div>
                <motion.h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>{item.title}</motion.h3>
                <motion.p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>{item.description}</motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="vehicles-cta-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.15 }} />
          <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "400px", height: "400px", bottom: "-100px", left: "-100px", opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="relative max-w-3xl mx-auto rounded-3xl p-8 lg:p-16 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(255, 106, 0, 0.15), rgba(255, 140, 50, 0.1))",
              border: "1px solid rgba(255, 106, 0, 0.2)",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <motion.div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
              <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "300px", height: "300px", top: "-100px", right: "-100px", opacity: 0.3 }} />
              <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "200px", height: "200px", bottom: "-50px", left: "-50px", opacity: 0.2 }} />
            </motion.div>

            <motion.h2 className="relative text-2xl sm:text-3xl lg:text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              Need Transportation?
            </motion.h2>

            <motion.p className="relative text-lg max-w-2xl mx-auto mb-8" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              From airport transfers to outstation trips, we have the right vehicle for your journey. Contact us today.
            </motion.p>

            <motion.div className="relative flex flex-col sm:flex-row gap-4 justify-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <ButtonLink href="/contact" variant="gold" size="lg" rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}>
                Contact Us
              </ButtonLink>
              <ButtonLink href="/enquiry" variant="outline" size="lg">
                Get a Quote
              </ButtonLink>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function VehicleForm() {
  return (
    <motion.div
      className="mt-12 max-w-2xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <form className="space-y-6" style={{ background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: "1.5rem", padding: "2.5rem" }}>
        <div className="grid sm:grid-cols-2 gap-6">
          <Input label="Full Name *" name="name" placeholder="Enter your name" required />
          <Input label="Email Address *" type="email" name="email" placeholder="example@gmail.com" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Input label="Mobile Number *" type="tel" name="phone" placeholder="10-digit mobile number" maxLength={10} inputMode="numeric" required />
          <Select label="Vehicle Type *" name="vehicleType" options={vehicleTypes} placeholder="Select vehicle type" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Select label="Rental Type *" name="rentalType" options={rentalTypes} placeholder="Select rental type" required />
          <Input label="Pickup Location *" name="pickup" placeholder="Pickup city/address" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Input label="Drop Location" name="drop" placeholder="Drop city/address" />
          <Input label="Start Date *" type="date" name="startDate" required />
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <Input label="End Date" type="date" name="endDate" />
          <Input label="Number of Passengers *" type="number" name="passengers" min={1} max={50} value={1} required />
        </div>

        <Textarea label="Additional Requirements" name="requirements" placeholder="Special needs, luggage space, driver preference, etc." rows={3} />

        <motion.button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 font-medium py-3 px-5 rounded-xl transition-all duration-300"
          style={{
            background: "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))",
            color: "#fff",
            border: "none",
          }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          Submit Enquiry
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      </form>
    </motion.div>
  );
}