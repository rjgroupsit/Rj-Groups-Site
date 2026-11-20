"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { MapPin, Star, ChevronRight, Globe, Plane } from "lucide-react";

interface Destination {
  id: number;
  name: string;
  country: string;
  category: "Domestic" | "International";
  image: string;
  description: string;
  popular: boolean;
}

const destinations: Destination[] = [
  {
    id: 1,
    name: "Ooty",
    country: "Tamil Nadu, India",
    category: "Domestic",
    image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=900&q=85",
    description: "Experience beautiful hills, tea gardens and peaceful mountain views.",
    popular: true,
  },
  {
    id: 2,
    name: "Goa",
    country: "India",
    category: "Domestic",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=85",
    description: "Enjoy beautiful beaches, coastal attractions and relaxing holidays.",
    popular: true,
  },
  {
    id: 3,
    name: "Kerala",
    country: "India",
    category: "Domestic",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&q=85",
    description: "Discover peaceful backwaters, green landscapes and natural beauty.",
    popular: true,
  },
  {
    id: 4,
    name: "Jaipur",
    country: "Rajasthan, India",
    category: "Domestic",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900&q=85",
    description: "Explore royal palaces, historic forts and colourful local culture.",
    popular: false,
  },
  {
    id: 5,
    name: "Dubai",
    country: "United Arab Emirates",
    category: "International",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85",
    description: "Experience modern architecture, shopping and exciting attractions.",
    popular: true,
  },
  {
    id: 6,
    name: "Singapore",
    country: "Singapore",
    category: "International",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900&q=85",
    description: "Discover beautiful gardens, modern attractions and city experiences.",
    popular: true,
  },
  {
    id: 7,
    name: "Maldives",
    country: "Indian Ocean",
    category: "International",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=85",
    description: "Relax on tropical islands with crystal-clear waters and beaches.",
    popular: false,
  },
  {
    id: 8,
    name: "Thailand",
    country: "Thailand",
    category: "International",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=900&q=85",
    description: "Explore tropical beaches, cultural attractions and local experiences.",
    popular: true,
  },
];

type FilterType = "All" | "Domestic" | "International";

export default function Destinations() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [failedImages, setFailedImages] = useState<number[]>([]);

  const filteredDestinations = destinations.filter((destination) => {
    if (activeFilter === "All") return true;
    return destination.category === activeFilter;
  });

  const handleImageError = (id: number) => {
    setFailedImages((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="destinations-heading">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="orb-glow" style={{ background: "var(--primary-orange)", width: "500px", height: "500px", top: "-150px", right: "-150px", opacity: 0.1 }} />
        <div className="orb-glow" style={{ background: "var(--secondary-orange)", width: "300px", height: "300px", bottom: "-100px", left: "-100px", opacity: 0.08 }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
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
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 flex items-center gap-2 ${
                activeFilter === filter
                  ? "text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--primary-orange)]"
              }`}
              style={{
                background: activeFilter === filter
                  ? "linear-gradient(135deg, var(--primary-orange), var(--secondary-orange))"
                  : "rgba(255, 255, 255, 0.03)",
                border: activeFilter === filter
                  ? "none"
                  : "1px solid var(--border)",
                boxShadow: activeFilter === filter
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

        {/* DESTINATION CARDS */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {filteredDestinations.map((destination, index) => (
            <motion.article
              key={destination.id}
              className="relative card-hover group overflow-hidden h-full"
              style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
            >
              {/* IMAGE */}
              <div className="relative h-64 overflow-hidden">
                {!failedImages.includes(destination.id) ? (
                  <Image
                    src={destination.image}
                    alt={`${destination.name} travel destination`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={() => handleImageError(destination.id)}
                    priority={index < 4}
                  />
                ) : (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, rgba(255, 106, 0, 0.2), rgba(255, 140, 50, 0.1))" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Globe className="h-12 w-12" style={{ color: "var(--primary-orange)" }} aria-hidden="true" />
                  </motion.div>
                )}

                {/* IMAGE OVERLAY */}
                <motion.div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(8, 8, 8, 0.9) 0%, transparent 60%)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />

                {/* CATEGORY */}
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

                {/* POPULAR BADGE */}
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

                {/* DESTINATION NAME */}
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

              {/* CARD CONTENT */}
              <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + index * 0.08 }}>
                <motion.p className="text-sm leading-relaxed min-h-[84px]" style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  {destination.description}
                </motion.p>

                <motion.div className="mt-5">
                  <Link
                    href={`/tourism?destination=${encodeURIComponent(destination.name)}`}
                    className="inline-flex items-center gap-2 text-sm font-medium transition-colors group"
                    style={{ color: "var(--primary-orange)" }}
                    aria-label={`Explore ${destination.name}`}
                  >
                    Explore Destination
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

        {/* EMPTY STATE */}
        {filteredDestinations.length === 0 && (
          <motion.div className="text-center py-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Globe className="h-12 w-12 mx-auto mb-4" style={{ color: "var(--text-muted)" }} aria-hidden="true" />
            <p className="text-lg" style={{ color: "var(--text-secondary)" }}>No destinations found.</p>
          </motion.div>
        )}

        {/* BOTTOM CTA */}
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
            <ButtonLink href="/tourism" variant="gold" size="lg" rightIcon={<Plane className="h-5 w-5" aria-hidden="true" />}>
              Plan Your Trip
            </ButtonLink>
            <ButtonLink href="/enquiry" variant="outline" size="lg">
              Get a Quote
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}