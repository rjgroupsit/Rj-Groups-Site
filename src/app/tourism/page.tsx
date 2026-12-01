"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { ButtonLink } from "@/components/ui/button";
import { Globe, Plane, Hotel, MapPin, Star, ChevronRight, Sparkles, ArrowRight } from "lucide-react";

interface Destination {
  name: string;
  country: string;
  category: "Domestic" | "International";
  image: string;
  description: string;
  popular: boolean;
}

const destinations: Destination[] = [
  { name: "Ooty", country: "Tamil Nadu, India", category: "Domestic", image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=900&q=85", description: "Experience scenic hills, tea gardens, and peaceful mountain views.", popular: true },
  { name: "Goa", country: "India", category: "Domestic", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=85", description: "Enjoy vibrant beaches, coastal attractions, and relaxing holidays.", popular: true },
  { name: "Kerala", country: "India", category: "Domestic", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=900&q=85", description: "Discover tranquil backwaters, lush landscapes, and natural beauty.", popular: true },
  { name: "Jaipur", country: "Rajasthan, India", category: "Domestic", image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900&q=85", description: "Explore royal palaces, historic forts, and rich cultural heritage.", popular: false },
  { name: "Dubai", country: "United Arab Emirates", category: "International", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900&q=85", description: "Experience modern architecture, shopping, and iconic attractions.", popular: true },
  { name: "Singapore", country: "Singapore", category: "International", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=900&q=85", description: "Discover world-class gardens, attractions, and city experiences.", popular: true },
  { name: "Maldives", country: "Indian Ocean", category: "International", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900&q=85", description: "Relax on tropical islands with crystal-clear turquoise waters.", popular: false },
  { name: "Thailand", country: "Thailand", category: "International", image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=900&q=85", description: "Explore tropical beaches, cultural landmarks, and island tours.", popular: true },
];

type FilterType = "All" | "Domestic" | "International";

export default function TourismPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const filteredDestinations = destinations.filter((d) =>
    activeFilter === "All" ? true : d.category === activeFilter
  );

  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section
        className="relative isolate overflow-hidden pt-10 lg:pt-14 pb-10 lg:pb-12"
        style={{ background: "var(--background)" }}
        aria-labelledby="tourism-hero-heading"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="orb-glow orb-gold" style={{ opacity: 0.14 }} />
          <div className="orb-glow orb-gold-2" style={{ opacity: 0.1 }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-4 bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#f3d56f]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider">Explore The World</span>
            </div>

            <h1
              id="tourism-hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight text-white"
            >
              Tourism <span className="gradient-gold-text">Destinations</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
              Discover amazing domestic and international destinations with RJ GROUPS and plan your
              next memorable holiday.
            </p>
          </motion.div>
        </div>
      </section>

      {/* DESTINATIONS GRID */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="destinations-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Explore The World"
            title="Popular Destinations"
            subtitle="Filter between domestic and international packages tailored to your travel goals."
            headingLevel={2}
          />

          {/* FILTER BUTTONS */}
          <div className="flex flex-wrap justify-center gap-3 mt-8" aria-label="Filter destinations">
            {(["All", "Domestic", "International"] as FilterType[]).map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={active}
                  className={`px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-[#d4af37] to-[#f3d56f] text-[#080808] shadow-[0_8px_24px_-8px_rgba(212,175,55,0.5)]"
                      : "bg-[#151515] text-[#b8b8b8] border border-[#d4af37]/25 hover:border-[#d4af37] hover:text-white"
                  }`}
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
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {filteredDestinations.map((destination, index) => (
              <article
                key={destination.name}
                className="relative card-hover group overflow-hidden h-full card-light-gold flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={destination.image}
                    alt={`${destination.name} travel destination`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority={index < 4}
                  />

                  <div
                    className="absolute inset-0"
                    style={{
                      background: "linear-gradient(to top, rgba(8, 8, 8, 0.92) 0%, rgba(8, 8, 8, 0.25) 55%, transparent 100%)",
                    }}
                  />

                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#0c0c0c]/85 backdrop-blur-md border border-[#d4af37]/35 text-[#f3d56f]">
                    {destination.category}
                  </span>

                  {destination.popular && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 bg-[#d4af37]/90 text-[#080808]">
                      <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                      Popular
                    </span>
                  )}

                  <div className="absolute bottom-3.5 left-4 right-4">
                    <h3 className="text-lg font-bold text-white">{destination.name}</h3>
                    <p className="text-xs flex items-center gap-1 mt-0.5 text-white/80">
                      <MapPin className="h-3 w-3 text-[#d4af37]" aria-hidden="true" />
                      {destination.country}
                    </p>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs sm:text-sm leading-relaxed text-[#b8b8b8] flex-1">
                    {destination.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#d4af37]/15">
                    <Link
                      href={`/enquiry?destination=${encodeURIComponent(destination.name)}`}
                      className="inline-flex items-center justify-between w-full text-xs sm:text-sm font-semibold text-[#f3d56f] hover:text-white transition-colors"
                      aria-label={`Enquire about ${destination.name}`}
                    >
                      <span>Enquire Now</span>
                      <ChevronRight className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div
            className="relative mt-12 rounded-2xl p-6 sm:p-8 lg:p-10 text-center overflow-hidden border border-[#d4af37]/30"
            style={{
              background:
                "linear-gradient(135deg, rgba(212, 175, 55, 0.14) 0%, rgba(20, 20, 20, 0.96) 60%, rgba(212, 175, 55, 0.08) 100%)",
            }}
          >
            <h3 className="text-2xl sm:text-3xl font-display font-bold mb-2.5 text-white">
              Ready for Your Next Adventure?
            </h3>
            <p className="text-sm sm:text-base max-w-xl mx-auto mb-6 text-[#b8b8b8] leading-relaxed">
              Contact RJ GROUPS and start planning your next domestic or international trip.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <ButtonLink
                href="/contact"
                variant="gold"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Contact Us
              </ButtonLink>
              <ButtonLink href="/enquiry" variant="outline" size="md">
                Get a Quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        className="relative section-padding"
        style={{ background: "var(--background)" }}
        aria-labelledby="why-tourism-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Why RJ GROUPS"
            title="Why Choose Our Tourism Services"
            subtitle="We make travel planning simple and enjoyable with professional assistance and curated itineraries."
            headingLevel={2}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {[
              { icon: Globe, title: "Curated Destinations", description: "Handpicked locations for memorable experiences." },
              { icon: Plane, title: "Travel Planning", description: "Expert assistance with itineraries and bookings." },
              { icon: Hotel, title: "Accommodation Help", description: "Find the ideal stay for your journey." },
              { icon: Sparkles, title: "Local Experiences", description: "Discover authentic culture and attractions." },
            ].map((item) => (
              <div key={item.title} className="p-5 lg:p-6 card-light-gold">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3.5 icon-gold-wrapper">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold mb-1.5 text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#b8b8b8]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
