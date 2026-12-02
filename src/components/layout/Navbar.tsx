"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Users,
  Globe,
  Ticket,
  Bus,
  Landmark,
  Home,
  Info,
  MapPin,
  Briefcase,
  Hotel,
  DollarSign,
  Send,
  Code2,
  ArrowRight,
} from "lucide-react";
import Logo from "@/components/ui/Logo";

const mainLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "About Us", href: "/about", icon: Info },
  { name: "Services", href: "/services", icon: Briefcase, isDropdown: true },
  { name: "Careers", href: "/recruitment", icon: Users },
  { name: "Contact", href: "/contact", icon: MapPin },
];

const serviceLinks = [
  { name: "All Services", href: "/services", icon: Briefcase },
  { name: "Recruitment & Careers", href: "/recruitment", icon: Users },
  { name: "Tourism", href: "/tourism", icon: Globe },
  { name: "Travel Booking", href: "/travel-booking", icon: Ticket },
  { name: "Accommodation", href: "/accommodation", icon: Hotel },
  { name: "Vehicles", href: "/vehicles", icon: Bus },
  { name: "Financial Services", href: "/financial-services", icon: Landmark },
  { name: "Foreign Currency Exchange", href: "/foreign-currency-exchange", icon: DollarSign },
  { name: "Send Money Abroad", href: "/send-money-abroad", icon: Send },
  { name: "Software Development", href: "/software-development", icon: Code2 },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);

  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileServicesButtonRef = useRef<HTMLButtonElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setDesktopServicesOpen(false);
  };

  const handleDesktopServicesClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDesktopServicesOpen((prev) => !prev);
  };

  const handleMobileServicesClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setServicesOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (desktopServicesOpen && dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopServicesOpen(false);
      }
    };
    if (desktopServicesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [desktopServicesOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (desktopServicesOpen) {
          e.preventDefault();
          setDesktopServicesOpen(false);
          servicesButtonRef.current?.focus();
        } else if (servicesOpen) {
          e.preventDefault();
          setServicesOpen(false);
          mobileServicesButtonRef.current?.focus();
        } else if (menuOpen) {
          closeMenu();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [desktopServicesOpen, servicesOpen, menuOpen]);

  const servicesActive = serviceLinks.some((l) => l.href !== "/recruitment" && isActive(l.href));

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 navbar-floating ${scrolled ? "scrolled" : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-20">
            {/* LEFT: LOGO + COMPANY NAME */}
            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center shrink-0 z-10 focus:outline-none"
              aria-label="RJ GROUPS - Home"
            >
              <Logo variant="navbar" />
            </Link>

            {/* CENTER: DESKTOP NAVIGATION */}
            <div className="hidden lg:flex items-center justify-center gap-1 xl:gap-2">
              {mainLinks.map((link) =>
                link.isDropdown ? (
                  <div key={link.href} className="relative" ref={dropdownRef}>
                    <button
                      ref={servicesButtonRef}
                      type="button"
                      onClick={handleDesktopServicesClick}
                      className={`dropdown-trigger cursor-pointer navbar-btn-hover ${
                        desktopServicesOpen || servicesActive ? "text-[#f3d56f] bg-[#d4af37]/12" : ""
                      }`}
                      aria-haspopup="true"
                      aria-expanded={desktopServicesOpen}
                      aria-controls="services-dropdown"
                      aria-label="Services menu"
                    >
                      <link.icon className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${desktopServicesOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {desktopServicesOpen && (
                        <motion.div
                          id="services-dropdown"
                          className="dropdown-menu"
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18 }}
                        >
                          <div className="glass-strong rounded-2xl p-2 shadow-2xl border border-[#d4af37]/30">
                            {serviceLinks.map((sl) => (
                              <Link
                                key={sl.href}
                                href={sl.href}
                                onClick={closeMenu}
                                className={`dropdown-item ${isActive(sl.href) ? "active" : ""}`}
                              >
                                <span
                                  className="h-7 w-7 rounded-lg flex items-center justify-center shrink-0"
                                  style={{
                                    background: isActive(sl.href)
                                      ? "rgba(212, 175, 55, 0.2)"
                                      : "rgba(212, 175, 55, 0.08)",
                                    color: "var(--gold)",
                                  }}
                                >
                                  <sl.icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <span className="truncate">{sl.name}</span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`navbar-link ${isActive(link.href) ? "active" : ""}`}
                  >
                    <link.icon className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                    <span>{link.name}</span>
                  </Link>
                )
              )}
            </div>

            {/* RIGHT: CTA BUTTON */}
            <div className="hidden lg:flex items-center shrink-0">
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap bg-gradient-to-r from-[#d4af37] to-[#f3d56f] text-[#080808] shadow-md hover:shadow-[0_10px_25px_-6px_rgba(212,175,55,0.55)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden p-2 rounded-xl border border-[#d4af37]/30 bg-[#141414] text-white hover:border-[#d4af37] transition-colors z-10"
            >
              {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed top-20 left-0 right-0 lg:hidden overflow-y-auto max-h-[calc(100vh-5rem)] z-50 bg-[#0b0b0b]/98 backdrop-blur-xl border-b border-[#d4af37]/25"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="px-4 py-5 space-y-2">
              {mainLinks.map((link) =>
                link.isDropdown ? (
                  <div key={link.href} className="pt-1">
                    <button
                      ref={mobileServicesButtonRef}
                      type="button"
                      onClick={handleMobileServicesClick}
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                      aria-controls="mobile-services"
                      aria-label="Services menu"
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        servicesOpen || servicesActive
                          ? "text-[#f3d56f] bg-[#d4af37]/12"
                          : "text-[#b8b8b8]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <link.icon className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                        {link.name}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          id="mobile-services"
                          ref={mobileDropdownRef}
                          className="mt-1.5 space-y-1 pl-3 border-l border-[#d4af37]/25 ml-4"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {serviceLinks.map((sl) => (
                            <Link
                              key={sl.href}
                              href={sl.href}
                              onClick={closeMenu}
                              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                                isActive(sl.href)
                                  ? "text-[#f3d56f] bg-[#d4af37]/10"
                                  : "text-[#b8b8b8] hover:text-white"
                              }`}
                            >
                              <sl.icon className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                              {sl.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive(link.href)
                        ? "text-[#f3d56f] bg-[#d4af37]/12"
                        : "text-[#b8b8b8] hover:text-white"
                    }`}
                  >
                    <link.icon className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                    {link.name}
                  </Link>
                )
              )}

              {/* MOBILE ACTIONS */}
              <div className="pt-3 border-t border-[#d4af37]/20">
                <Link
                  href="/enquiry"
                  onClick={closeMenu}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#d4af37] to-[#f3d56f] text-[#080808]"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop for mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden bg-black/60 backdrop-blur-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
}
