"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { Globe, Plane, Hotel, Car, MapPin, Star, ChevronRight, Sparkles, ArrowRight } from "lucide-react";

interface Destination {
  name: string;
  country: string;
  category: "Domestic" | "International";
  image: string;
  description: string;
  popular: boolean;
}

const destinations: Destination[] = [
  { name: "Ooty", country: "Tamil Nadu, India", category: "Domestic", image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=900&q=85", description: "Experience beautiful hills, tea gardens and peaceful mountain views.", popular: true },
  { name: "Goa", country: "India", category: "Domestic", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=85", description: "Enjoy beautiful beaches, coastal attractions and relaxing holidays.", popular: true },
  { name: "Kerala", country: "India", category: "Domestic", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&q=85", description: "Discover peaceful backwaters, green landscapes and natural beauty.", popular: true },
  { name: "Jaipur", country: "Rajasthan, India", category: "Domestic", image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900&q=85", description: "Explore royal palaces, historic forts and colourful local culture.", popular: false },
  { name: "Dubai", country: "United Arab Emirates", category: "International", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85", description: "Experience modern architecture, shopping and exciting attractions.", popular: true },
  { name: "Singapore", country: "Singapore", category: "International", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900&q=85", description: "Discover beautiful gardens, modern attractions and city experiences.", popular: true },
  { name: "Maldives", country: "Indian Ocean", category: "International", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=85", description: "Relax on tropical islands with crystal-clear waters and beaches.", popular: false },
  { name: "Thailand", country: "Thailand", category: "International", image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=900&q=85", description: "Explore tropical beaches, cultural attractions and local experiences.", popular: true },
];

type FilterType = "All" | "Domestic" | "International";

export default function TourismPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-32 lg:pt-40 pb-16 lg:pb-20" style={{ background: "var(--background)" }} aria-labelledby="tourism-hero-heading">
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
              <span className="text-sm font-semibold">Explore The World</span>
            </motion.div>

            <motion.h1
              id="tourism-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
              style={{ color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Tourism
              <br />
              <span className="gradient-text-orange block">Destinations</span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed"
              style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Discover amazing travel destinations with RJ GROUPS. Explore beautiful places, experience different cultures and plan your next memorable journey.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* DESTINATIONS GRID */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="destinations-heading">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.1 }} />
          <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "300px", height: "300px", bottom: "-100px", left: "-100px", opacity: 0.08 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              badge="Explore The World"
              title="Popular Destinations"
              subtitle="Discover amazing travel destinations with RJ GROUPS. Explore beautiful places, experience different cultures and plan your next memorable journey."
              headingLevel={2}
            />
          </motion.div>

          {/* FILTER BUTTONS */}
          <DestinationFilters />

          <DestinationsGrid destinations={destinations} />

          {/* CTA */}
          <motion.div
            className="relative mt-16 rounded-3xl p-8 lg:p-16 text-center overflow-hidden"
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

            <motion.h3 className="relative text-2xl sm:text-3xl lg:text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              Ready for Your Next Adventure?
            </motion.h3>

            <motion.p className="relative text-lg max-w-2xl mx-auto mb-8" style={{ color: "var(--text-secondary)", lineHeight: 1.7 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              Contact RJ GROUPS and start planning your next travel experience.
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

      {/* WHY CHOOSE US */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="why-tourism-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle
              badge="Why RJ GROUPS"
              title="Why Choose Our Tourism Services"
              subtitle="We make travel planning simple and enjoyable with professional assistance and curated experiences."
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
              { icon: Globe, title: "Curated Destinations", description: "Handpicked locations for memorable experiences." },
              { icon: Plane, title: "Travel Planning", description: "Expert assistance with itinerary and bookings." },
              { icon: Hotel, title: "Accommodation Help", description: "Find the perfect stay for your journey." },
              { icon: Sparkles, title: "Local Experiences", description: "Discover authentic culture and attractions." },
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
    </main>
  );
}

function DestinationFilters() {
  return (
    <motion.div
      className="flex flex-wrap justify-center gap-3 mt-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: 0.2 }}
      aria-label="Filter destinations"
    >
      {(["All", "Domestic", "International"] as FilterType[]).map((filter) => (
        <motion.button
          key={filter}
          type="button"
          className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 flex items-center gap-2 ${
            filter === "All"
              ? "bg-[var(--primary-orange)] text-white"
              : "text-[var(--text-secondary)] hover:text-[var(--primary-orange)]"
          }`}
          style={{
            background: filter === "All"
              ? "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))"
              : "rgba(255, 255, 255, 0.03)",
            border: filter === "All" ? "none" : "1px solid var(--border)",
            boxShadow: filter === "All"
              ? "0 10px 30px -10px rgba(255, 106, 0, 0.4)"
              : "none",
          }}
          whileTap={{ scale: 0.95 }}
          whileHover={{ y: -2 }}
        >
          {filter === "All" ? (
            <>
              <Globe className="h-4 w-4" aria-hidden="true" />
              All Destinations
            </>
          ) : filter === "Domestic" ? (
            <>
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Domestic
            </>
          ) : (
            <>
              <Plane className="h-4 w-4" aria-hidden="true" />
              International
            </>
          )}
        </motion.button>
      ))}
    </motion.div>
  );
}

function DestinationsGrid({ destinations }: { destinations: Destination[] }) {
  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      {destinations.map((destination, index) => (
        <motion.article
          key={destination.name}
          className="relative card-hover group overflow-hidden h-full"
          style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
        >
          <div className="relative h-64 overflow-hidden">
            <img
              src={destination.image}
              alt={`${destination.name} travel destination`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading={index < 4 ? "eager" : "lazy"}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/90 via-transparent to-transparent" />

            <motion.span
              className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold"
              style={{
                background: "rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 106, 0, 0.3)",
                color: "var(--primary-orange)",
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.08 }}
            >
              {destination.category}
            </motion.span>

            {destination.popular && (
              <motion.span
                className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1"
                style={{
                  background: "rgba(255, 106, 0, 0.2)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 106, 0, 0.3)",
                  color: "var(--primary-orange)",
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.08 }}
              >
                <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                Popular
              </motion.span>
            )}

            <motion.div
              className="absolute bottom-5 left-5 right-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.08 }}
            >
              <h3 className="text-xl sm:text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                {destination.name}
              </h3>
              <motion.p className="text-sm flex items-center gap-1 mt-1" style={{ color: "var(--text-secondary)" }}>
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {destination.country}
              </motion.p>
            </motion.div>
          </div>

          <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + index * 0.08 }}>
            <motion.p className="text-sm leading-relaxed min-h-[84px]" style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
              {destination.description}
            </motion.p>

            <motion.div className="mt-5">
              <Link
                href={`/enquiry?destination=${encodeURIComponent(destination.name)}`}
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors group"
                style={{ color: "var(--primary-orange)" }}
                aria-label={`Enquire about ${destination.name}`}
              >
                Enquire Now
                <motion.div
                  className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100"
                  style={{ background: "rgba(255, 106, 0, 0.2)", border: "1px solid rgba(255, 106, 0, 0.3)" }}
                  whileHover={{ scale: 1.1, rotate: 180 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronRight className="h-4 w-4" style={{ color: "var(--primary-orange)" }} aria-hidden="true" />
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </motion.article>
      ))}
    </motion.div>
  );
}