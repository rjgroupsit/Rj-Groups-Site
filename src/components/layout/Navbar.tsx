"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, Users, Globe, Ticket, Bus, Landmark, Home, Info, MapPin, Briefcase, Hotel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const mainLinks = [
  { name: "Home", href: "/", icon: Home },
  { name: "About Us", href: "/about", icon: Info },
  { name: "Services", href: "/services", icon: Briefcase, isDropdown: true },
  { name: "Careers", href: "/recruitment", icon: Users },
  { name: "Contact", href: "/contact", icon: MapPin },
];

const serviceLinks = [
  { name: "All Services", href: "/services", icon: Briefcase },
  { name: "Recruitment", href: "/recruitment", icon: Users },
  { name: "Tourism", href: "/tourism", icon: Globe },
  { name: "Travel Booking", href: "/travel-booking", icon: Ticket },
  { name: "Accommodation", href: "/accommodation", icon: Hotel },
  { name: "Vehicles", href: "/vehicles", icon: Bus },
  { name: "Financial Services", href: "/financial-services", icon: Landmark },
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
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
    setDesktopServicesOpen(false);
  };

  const closeDropdowns = () => {
    setServicesOpen(false);
    setDesktopServicesOpen(false);
  };

  const handleDesktopServicesClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDesktopServicesOpen(!desktopServicesOpen);
    if (!desktopServicesOpen) {
      servicesButtonRef.current?.focus();
    }
  };

  const handleMobileServicesClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setServicesOpen(!servicesOpen);
  };

  const handleServiceLinkClick = () => {
    closeDropdowns();
    closeMenu();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      if (desktopServicesOpen) {
        e.preventDefault();
        setDesktopServicesOpen(false);
        servicesButtonRef.current?.focus();
      } else if (servicesOpen) {
        e.preventDefault();
        setServicesOpen(false);
        mobileServicesButtonRef.current?.focus();
      } else {
        closeMenu();
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (desktopServicesOpen && servicesButtonRef.current && dropdownRef.current) {
        if (!servicesButtonRef.current.contains(e.target as Node) && !dropdownRef.current.contains(e.target as Node)) {
          setDesktopServicesOpen(false);
        }
      }
    };

    if (desktopServicesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [desktopServicesOpen]);

  useEffect(() => {
    const handleMobileClickOutside = (e: MouseEvent) => {
      if (servicesOpen && mobileServicesButtonRef.current && mobileDropdownRef.current) {
        if (!mobileServicesButtonRef.current.contains(e.target as Node) && !mobileDropdownRef.current.contains(e.target as Node)) {
          setServicesOpen(false);
        }
      }
    };

    if (servicesOpen) {
      document.addEventListener("mousedown", handleMobileClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleMobileClickOutside);
  }, [servicesOpen]);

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

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 navbar-floating ${scrolled ? "scrolled" : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 lg:h-20">
            {/* LOGO */}
            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center gap-3 z-10"
              aria-label="RJ GROUPS - Home"
            >
              <motion.div
                className="flex items-center justify-center rounded-xl"
                style={{
                  background: "linear-gradient(135deg, var(--gold), var(--gold-light))",
                  width: "44px",
                  height: "44px",
                }}
                whileHover={{ scale: 1.05, rotate: 3 }}
                whileTap={{ scale: 0.95 }}
                aria-hidden="true"
              >
                <span className="font-bold text-xl text-[#080808]">RJ</span>
              </motion.div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-lg" style={{ color: "var(--text-primary)" }}>
                  RJ GROUPS
                </h1>
                <p className="text-xs -mt-0.5" style={{ color: "var(--gold)" }}>
                  Multi-Service Partner
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden lg:flex lg:items-center lg:gap-1">
              {mainLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  {link.isDropdown ? (
                    <div className="relative" ref={dropdownRef}>
                      <button
                        ref={servicesButtonRef}
                        type="button"
                        onClick={handleDesktopServicesClick}
                        aria-haspopup="true"
                        aria-expanded={desktopServicesOpen}
                        aria-controls="services-dropdown"
                        aria-label="Services menu"
                        className={`dropdown-trigger relative ${desktopServicesOpen || serviceLinks.some((l) => isActive(l.href)) ? "text-[var(--gold)]" : "text-[var(--text-secondary)] hover:text-[var(--gold)]"}`}
                        style={{
                          background: desktopServicesOpen || serviceLinks.some((l) => isActive(l.href)) ? "rgba(212, 175, 55, 0.1)" : "transparent",
                        }}
                      >
                        <span className="flex items-center gap-1.5">
                          <link.icon className="h-4 w-4" aria-hidden="true" />
                          {link.name}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${desktopServicesOpen ? "rotate-180" : ""}`}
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
                            transition={{ duration: 0.2 }}
                          >
                            <div className="glass-strong rounded-2xl p-2 shadow-2xl" style={{ border: "1px solid rgba(212, 175, 55, 0.3)" }}>
                              {serviceLinks.map((sl, i) => (
                                <motion.div
                                  key={sl.href}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.05 * i, duration: 0.2 }}
                                >
                                  <Link
                                    href={sl.href}
                                    onClick={handleServiceLinkClick}
                                    className={`dropdown-item ${isActive(sl.href) ? "active" : ""}`}
                                    style={{
                                      background: isActive(sl.href) ? "rgba(212, 175, 55, 0.1)" : "transparent",
                                    }}
                                  >
                                    <span className="h-5 w-5 flex items-center justify-center" style={{ color: isActive(sl.href) ? "var(--gold)" : "var(--text-muted)" }}>
                                      <sl.icon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    {sl.name}
                                  </Link>
                                </motion.div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className={`navbar-link ${isActive(link.href) ? "active" : ""}`}
                      style={{
                        background: isActive(link.href) ? "rgba(212, 175, 55, 0.1)" : "transparent",
                      }}
                    >
                      <span className="flex items-center gap-1.5">
                        <link.icon className="h-4 w-4" aria-hidden="true" />
                        {link.name}
                      </span>
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            {/* RIGHT ACTIONS */}
            <div className="hidden lg:flex lg:items-center lg:gap-3">
              <ThemeToggle />
              <motion.div whileTap={{ scale: 0.98 }} style={{ display: "inline-flex" }}>
                <a
                  href="/enquiry"
                  className="btn-gold-lg"
                >
                  Get a Quote
                  <motion.div
                    className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full"
                    style={{ background: "rgba(212, 175, 55, 0.2)", border: "1px solid rgba(212, 175, 55, 0.3)" }}
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </motion.div>
                </a>
              </motion.div>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden p-2 rounded-xl transition-colors z-10"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid var(--border)",
                color: "var(--text-primary)",
              }}
            >
              {menuOpen ? <X className="h-7 w-7" aria-hidden="true" /> : <Menu className="h-7 w-7" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed top-20 left-0 right-0 lg:hidden overflow-hidden z-50"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ background: "var(--background)", borderBottom: "1px solid var(--border)" }}
          >
            <div className="px-4 py-6 space-y-4">
              {mainLinks.map((link) => (
                link.isDropdown ? (
                  <div key={link.href} className="border-t pt-4" style={{ borderColor: "var(--border)" }}>
                    <button
                      ref={mobileServicesButtonRef}
                      type="button"
                      onClick={handleMobileServicesClick}
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                      aria-controls="mobile-services"
                      aria-label="Services menu"
                      className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all"
                      style={{
                        color: servicesOpen || serviceLinks.some((l) => isActive(l.href)) ? "var(--gold)" : "var(--text-secondary)",
                        background: servicesOpen || serviceLinks.some((l) => isActive(l.href)) ? "rgba(212, 175, 55, 0.1)" : "transparent",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <link.icon className="h-5 w-5" aria-hidden="true" />
                        {link.name}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          id="mobile-services"
                          ref={mobileDropdownRef}
                          className="mt-3 space-y-1 pl-2"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {serviceLinks.map((sl, i) => (
                            <motion.div
                              key={sl.href}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.03 * i, duration: 0.2 }}
                            >
                              <Link
                                href={sl.href}
                                onClick={handleServiceLinkClick}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive(sl.href) ? "text-[var(--gold)]" : "text-[var(--text-secondary)]"}`}
                                style={{ background: isActive(sl.href) ? "rgba(212, 175, 55, 0.1)" : "transparent" }}
                              >
                                <span className="h-5 w-5 flex items-center justify-center" style={{ color: isActive(sl.href) ? "var(--gold)" : "var(--text-muted)" }}>
                                  <sl.icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                {sl.name}
                              </Link>
                            </motion.div>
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
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${isActive(link.href) ? "text-[var(--gold)]" : "text-[var(--text-secondary)]"}`}
                    style={{ background: isActive(link.href) ? "rgba(212, 175, 55, 0.1)" : "transparent" }}
                  >
                    <link.icon className="h-5 w-5" aria-hidden="true" />
                    {link.name}
                  </Link>
                )
              ))}

              {/* MOBILE ACTIONS */}
              <div className="flex flex-col gap-3 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                <ThemeToggle />
                <Button
                  variant="gold"
                  size="lg"
                  fullWidth
                  onClick={closeMenu}
                  rightIcon={<ChevronDown className="h-4 w-4" aria-hidden="true" />}
                >
                  Get a Quote
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop for mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            aria-hidden="true"
            style={{ background: "rgba(0, 0, 0, 0.5)" }}
          />
        )}
      </AnimatePresence>
    </>
  );
}