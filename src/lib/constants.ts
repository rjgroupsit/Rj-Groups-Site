// ============================================
// RJ-GROUPS - APPLICATION CONSTANTS
// File: src/lib/constants.ts
// ============================================

// --------------------------------------------
// TYPES
// --------------------------------------------

export interface CompanyInfo {
  name: string;
  shortName: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  website: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: string;
}

export interface SocialLink {
  name: string;
  url: string;
}

export interface SelectOption {
  label: string;
  value: string;
}

// --------------------------------------------
// COMPANY INFORMATION
// --------------------------------------------

export const COMPANY_INFO: Readonly<CompanyInfo> = {
  name: "RJ GROUPS",
  shortName: "RJ",
  description:
    "Professional solutions for recruitment, tourism, travel, accommodation, vehicles, and financial services.",
  email: "rjgroups2025@gmail.com",
  phone: "+91 94436 79373",
  address: "Enrich Point, 13/4/A3, Opposite Venkateshwara Jewellery, Tritapuram, Kuzhithurai Post – 629163, Kanyakumari District, Tamil Nadu, India",
  website: "https://www.rj-groups.com",
};

// --------------------------------------------
// APPLICATION CONFIGURATION
// --------------------------------------------

export const APP_CONFIG = {
  appName: "RJ GROUPS",
  appDescription:
    "Your trusted partner for professional services.",
  defaultLanguage: "en",
  currency: "INR",
  currencySymbol: "₹",
  countryCode: "IN",
  countryDialCode: "+91",
  timezone: "Asia/Kolkata",
  itemsPerPage: 10,
  animationDuration: 300,
  scrollThreshold: 300,
} as const;

// --------------------------------------------
// ROUTE CONSTANTS
// --------------------------------------------

export const ROUTES = {
  HOME: "/",
  SERVICES: "/services",
  RECRUITMENT: "/recruitment",
  TOURISM: "/tourism",
  TRAVEL_BOOKING: "/travel-booking",
  ACCOMMODATION: "/accommodation",
  VEHICLES: "/vehicles",
  FINANCIAL_SERVICES: "/financial-services",
  FOREIGN_CURRENCY: "/foreign-currency-exchange",
  SEND_MONEY: "/send-money-abroad",
  SOFTWARE_DEVELOPMENT: "/software-development",
  CONTACT: "/contact",
  ENQUIRY: "/enquiry",
} as const;

// --------------------------------------------
// NAVIGATION MENU
// --------------------------------------------

export const NAVIGATION: readonly NavigationItem[] = [
  {
    label: "Home",
    href: ROUTES.HOME,
  },
  {
    label: "Services",
    href: ROUTES.SERVICES,
    children: [
      {
        label: "Recruitment",
        href: ROUTES.RECRUITMENT,
      },
      {
        label: "Tourism",
        href: ROUTES.TOURISM,
      },
      {
        label: "Travel Booking",
        href: ROUTES.TRAVEL_BOOKING,
      },
      {
        label: "Accommodation",
        href: ROUTES.ACCOMMODATION,
      },
      {
        label: "Vehicle Services",
        href: ROUTES.VEHICLES,
      },
      {
        label: "Financial Services",
        href: ROUTES.FINANCIAL_SERVICES,
      },
    ],
  },
  {
    label: "Contact",
    href: ROUTES.CONTACT,
  },
  {
    label: "Enquiry",
    href: ROUTES.ENQUIRY,
  },
];

// --------------------------------------------
// SERVICE INFORMATION
// --------------------------------------------

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "recruitment",
    title: "Recruitment",
    description:
      "Connecting talented candidates with suitable career opportunities.",
    href: ROUTES.RECRUITMENT,
    icon: "users",
  },
  {
    id: "tourism",
    title: "Tourism",
    description:
      "Explore destinations and enjoy memorable travel experiences.",
    href: ROUTES.TOURISM,
    icon: "globe",
  },
  {
    id: "travel-booking",
    title: "Travel Booking",
    description:
      "Convenient travel planning and booking solutions.",
    href: ROUTES.TRAVEL_BOOKING,
    icon: "plane",
  },
  {
    id: "accommodation",
    title: "Accommodation",
    description:
      "Comfortable accommodation options for different travel needs.",
    href: ROUTES.ACCOMMODATION,
    icon: "hotel",
  },
  {
    id: "vehicles",
    title: "Vehicles",
    description:
      "Transportation and vehicle solutions for your journeys.",
    href: ROUTES.VEHICLES,
    icon: "car",
  },
  {
    id: "financial-services",
    title: "Financial Services",
    description:
      "Financial service information and assistance.",
    href: ROUTES.FINANCIAL_SERVICES,
    icon: "briefcase",
  },
  {
    id: "foreign-currency-exchange",
    title: "Foreign Currency Exchange",
    description:
      "Competitive foreign currency exchange for travel and business needs.",
    href: ROUTES.FOREIGN_CURRENCY,
    icon: "dollar-sign",
  },
  {
    id: "send-money-abroad",
    title: "Send Money Abroad",
    description:
      "Secure and fast international money transfer services.",
    href: ROUTES.SEND_MONEY,
    icon: "send",
  },
  {
    id: "software-development",
    title: "Software Development",
    description:
      "Custom software development solutions for businesses of all sizes.",
    href: ROUTES.SOFTWARE_DEVELOPMENT,
    icon: "code-2",
  },
];

// --------------------------------------------
// CONTACT INFORMATION
// --------------------------------------------

export const PHONE_NUMBERS = [
  "+91 94436 79373",
  "+91 94433 82573",
  "+91 94430 74373",
  "+91 99944 65373",
] as const;

export const PRIMARY_PHONE = PHONE_NUMBERS[0];

export const PHONE_LINKS = PHONE_NUMBERS.map((phone) => `tel:${phone.replace(/\s/g, "")}`);

export const EMAIL = "rjgroups2025@gmail.com";

export const EMAIL_LINK = `mailto:${EMAIL}`;

export const OFFICE_ADDRESS =
  "Enrich Point, 13/4/A3, Opposite Venkateshwara Jewellery, Tritapuram, Kuzhithurai Post – 629163, Kanyakumari District, Tamil Nadu, India";

export const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(OFFICE_ADDRESS)}`;

export const CONTACT_INFO = {
  email: EMAIL,
  phone: PRIMARY_PHONE,
  phones: PHONE_NUMBERS,
  phoneLinks: PHONE_LINKS,
  emailLink: EMAIL_LINK,
  address: OFFICE_ADDRESS,
  mapsLink: GOOGLE_MAPS_LINK,
  workingHours: {
    weekdays: "Monday - Saturday",
    timing: "9:00 AM - 6:00 PM",
    sunday: "Closed",
  },
} as const;

// --------------------------------------------
// SOCIAL MEDIA LINKS
// Replace placeholder URLs with official profiles.
// --------------------------------------------

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/",
  },
];

// --------------------------------------------
// FORM VALIDATION LIMITS
// --------------------------------------------

export const VALIDATION_LIMITS = {
  NAME_MIN: 3,
  NAME_MAX: 60,

  EMAIL_MAX: 254,

  PHONE_LENGTH: 10,

  PASSWORD_MIN: 8,
  PASSWORD_MAX: 128,

  SUBJECT_MIN: 5,
  SUBJECT_MAX: 100,

  MESSAGE_MIN: 10,
  MESSAGE_MAX: 1000,

  SEARCH_MIN: 2,
  SEARCH_MAX: 100,
} as const;

// --------------------------------------------
// REGEX PATTERNS
// --------------------------------------------

export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,

  PHONE: /^[6-9]\d{9}$/,

  NAME: /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u,

  PASSWORD:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=])[A-Za-z\d@$!%*?&#^()_\-+=]+$/,

  NUMBERS: /^\d+$/,

  LETTERS: /^[\p{L}\p{M}\s]+$/u,
} as const;

// --------------------------------------------
// SERVICE DROPDOWN OPTIONS
// --------------------------------------------

export const SERVICE_OPTIONS: readonly SelectOption[] = [
  { label: "Select a service", value: "" },
  { label: "Recruitment", value: "Recruitment" },
  { label: "Tourism", value: "Tourism" },
  { label: "Travel Booking", value: "Travel Booking" },
  { label: "Accommodation", value: "Accommodation" },
  { label: "Vehicle Services", value: "Vehicle Services" },
  { label: "Financial Services", value: "Financial Services" },
  { label: "Foreign Currency Exchange", value: "Foreign Currency Exchange" },
  { label: "Send Money Abroad", value: "Send Money Abroad" },
  { label: "Software Development", value: "Software Development" },
  { label: "Other", value: "Other" },
];

// --------------------------------------------
// ENQUIRY TYPE OPTIONS
// --------------------------------------------

export const ENQUIRY_TYPES: readonly SelectOption[] = [
  { label: "Select enquiry type", value: "" },
  { label: "General Enquiry", value: "General Enquiry" },
  { label: "Service Information", value: "Service Information" },
  { label: "Pricing Information", value: "Pricing Information" },
  { label: "Booking Enquiry", value: "Booking Enquiry" },
  { label: "Business Partnership", value: "Business Partnership" },
  { label: "Other", value: "Other" },
];

// --------------------------------------------
// CONTACT METHOD OPTIONS
// --------------------------------------------

export const CONTACT_METHODS: readonly SelectOption[] = [
  { label: "Select contact method", value: "" },
  { label: "Phone Call", value: "Phone Call" },
  { label: "Email", value: "Email" },
  { label: "WhatsApp", value: "WhatsApp" },
];

// --------------------------------------------
// BUDGET OPTIONS
// --------------------------------------------

export const BUDGET_OPTIONS: readonly SelectOption[] = [
  { label: "Select your budget", value: "" },
  { label: "Below ₹5,000", value: "Below ₹5,000" },
  { label: "₹5,000–₹10,000", value: "₹5,000–₹10,000" },
  { label: "₹10,000–₹25,000", value: "₹10,000–₹25,000" },
  { label: "₹25,000–₹50,000", value: "₹25,000–₹50,000" },
  { label: "Above ₹50,000", value: "Above ₹50,000" },
  { label: "Not Decided", value: "Not Decided" },
];

// --------------------------------------------
// FOOTER LINKS
// --------------------------------------------

export const FOOTER_LINKS = {
  quickLinks: [
    { label: "Home", href: ROUTES.HOME },
    { label: "Services", href: ROUTES.SERVICES },
    { label: "Recruitment", href: ROUTES.RECRUITMENT },
    { label: "Tourism", href: ROUTES.TOURISM },
    { label: "Travel Booking", href: ROUTES.TRAVEL_BOOKING },
    { label: "Contact Us", href: ROUTES.CONTACT },
    { label: "Enquiry", href: ROUTES.ENQUIRY },
  ],

  serviceLinks: SERVICES.map((service) => ({
    label: service.title,
    href: service.href,
  })),

  legalLinks: [],
} as const;

// --------------------------------------------
// UI CONFIGURATION
// --------------------------------------------

export const UI_CONFIG = {
  navbarHeight: 80,
  mobileBreakpoint: 1024,
  toastDuration: 4000,
  loaderDelay: 300,
  scrollToTopThreshold: 300,
  cardBorderRadius: "rounded-2xl",
  buttonBorderRadius: "rounded-lg",
} as const;

// --------------------------------------------
// ERROR MESSAGES
// --------------------------------------------

export const ERROR_MESSAGES = {
  REQUIRED: "This field is required.",
  INVALID_EMAIL: "Please enter a valid email address.",
  INVALID_PHONE: "Enter a valid 10-digit Indian mobile number.",
  INVALID_NAME: "Please enter a valid name.",
  INVALID_PASSWORD: "Please enter a valid password.",
  INVALID_URL: "Please enter a valid URL.",
  INVALID_FORM: "Please correct the errors in the form.",
  SUBMISSION_FAILED:
    "Something went wrong. Please try again.",
  NETWORK_ERROR:
    "Network error. Please check your internet connection.",
};

// --------------------------------------------
// SUCCESS MESSAGES
// --------------------------------------------

export const SUCCESS_MESSAGES = {
  CONTACT_SUBMITTED:
    "Your message has been submitted successfully.",
  ENQUIRY_SUBMITTED:
    "Your enquiry has been submitted successfully.",
  FORM_RESET:
    "Form has been reset successfully.",
};

// --------------------------------------------
// RUNTIME CONSTANT VALIDATION
// --------------------------------------------

export function validateConstants(): boolean {
  const errors: string[] = [];

  // Validate company information.
  if (
    !COMPANY_INFO.name.trim() ||
    !COMPANY_INFO.shortName.trim()
  ) {
    errors.push("Company name is required.");
  }

  if (!REGEX.EMAIL.test(COMPANY_INFO.email)) {
    errors.push("Company email is invalid.");
  }

  if (
    !Number.isInteger(APP_CONFIG.itemsPerPage) ||
    APP_CONFIG.itemsPerPage <= 0
  ) {
    errors.push("Invalid items per page configuration.");
  }

  if (
    !Number.isFinite(APP_CONFIG.scrollThreshold) ||
    APP_CONFIG.scrollThreshold < 0
  ) {
    errors.push("Invalid scroll threshold configuration.");
  }

  // Validate navigation items.
  NAVIGATION.forEach((item) => {
    if (!item.label.trim() || !item.href.startsWith("/")) {
      errors.push(
        `Invalid navigation item: ${item.label}`
      );
    }

    item.children?.forEach((child) => {
      if (
        !child.label.trim() ||
        !child.href.startsWith("/")
      ) {
        errors.push(
          `Invalid navigation child: ${child.label}`
        );
      }
    });
  });

  // Validate services.
  SERVICES.forEach((service) => {
    if (
      !service.id.trim() ||
      !service.title.trim() ||
      !service.description.trim() ||
      !service.href.startsWith("/")
    ) {
      errors.push(
        `Invalid service configuration: ${service.id}`
      );
    }
  });

  // Validate social links.
  SOCIAL_LINKS.forEach((social) => {
    try {
      const url = new URL(social.url);

      if (
        !social.name.trim() ||
        !["http:", "https:"].includes(url.protocol)
      ) {
        errors.push(
          `Invalid social link: ${social.name}`
        );
      }
    } catch {
      errors.push(
        `Invalid social URL: ${social.name}`
      );
    }
  });

  // Report errors.
  if (errors.length > 0) {
    console.error(
      "RJ-GROUPS constants validation failed:",
      errors
    );

    return false;
  }

  return true;
}

// --------------------------------------------
// EXPORT DEFAULT CONFIGURATION
// --------------------------------------------

const constants = {
  COMPANY_INFO,
  APP_CONFIG,
  ROUTES,
  NAVIGATION,
  SERVICES,
  CONTACT_INFO,
  SOCIAL_LINKS,
  VALIDATION_LIMITS,
  REGEX,
  SERVICE_OPTIONS,
  ENQUIRY_TYPES,
  CONTACT_METHODS,
  BUDGET_OPTIONS,
  FOOTER_LINKS,
  UI_CONFIG,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  validateConstants,
};

export default constants;