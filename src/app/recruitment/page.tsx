"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Button, ButtonLink } from "@/components/ui/button";
import { Input, Select, Checkbox } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import {
  Briefcase,
  ArrowRight,
  Check,
  Sparkles,
  Users,
  Code2,
  GraduationCap,
  Headphones,
  TrendingUp,
  MapPin,
  Clock,
  Upload,
  FileCheck,
  Send,
} from "lucide-react";

interface JobOpening {
  id: string;
  title: string;
  category: "Tech & Training" | "BPO & Growth";
  location: string;
  type: string;
  experience: string;
  summary: string;
  skills: string[];
  icon: typeof Code2;
  featured?: boolean;
}

const jobOpenings: JobOpening[] = [
  {
    id: "fullstack-trainer",
    title: "Full-Stack Developer & Student Trainer (React & Python)",
    category: "Tech & Training",
    location: "On-site · Kuzhithurai",
    type: "Full-Time",
    experience: "1–4 Years",
    summary:
      "Build production web applications with React and Python while mentoring and training students through hands-on coding labs, live projects, and interview readiness.",
    skills: ["React.js", "Next.js", "Python", "Django / FastAPI", "Student Mentoring"],
    icon: GraduationCap,
    featured: true,
  },
  {
    id: "fullstack-dev",
    title: "Full-Stack Developer (React & Python)",
    category: "Tech & Training",
    location: "On-site · Kuzhithurai",
    type: "Full-Time",
    experience: "1–3 Years",
    summary:
      "Design, develop, and maintain scalable client web platforms, REST APIs, and responsive user interfaces using React, TypeScript, and Python.",
    skills: ["React.js", "TypeScript", "Python", "REST APIs", "PostgreSQL / MySQL"],
    icon: Code2,
    featured: true,
  },
  {
    id: "bpo-lead-gen",
    title: "BPO Executive — Lead Generation",
    category: "BPO & Growth",
    location: "On-site · Kuzhithurai",
    type: "Full-Time",
    experience: "0–3 Years",
    summary:
      "Drive outbound and inbound lead generation, qualify business prospects, schedule client consultations, and maintain accurate CRM pipelines across RJ GROUPS verticals.",
    skills: ["Lead Generation", "Outbound Calling", "CRM Tracking", "Communication"],
    icon: Headphones,
    featured: true,
  },
  {
    id: "telecalling-support",
    title: "Telecalling & Customer Support Executive",
    category: "BPO & Growth",
    location: "On-site · Kuzhithurai",
    type: "Full-Time",
    experience: "Fresher / 0–2 Years",
    summary:
      "Handle client enquiries across travel, recruitment, and consultancy services, conduct follow-up calls, and ensure timely customer onboarding.",
    skills: ["Voice Support", "Client Follow-up", "Tamil & English", "Customer Care"],
    icon: Users,
  },
  {
    id: "bd-executive",
    title: "Business Development & Client Relations Executive",
    category: "BPO & Growth",
    location: "On-site · Kuzhithurai",
    type: "Full-Time",
    experience: "1–3 Years",
    summary:
      "Convert qualified leads into active accounts, prepare service proposals, coordinate client meetings, and expand corporate partnerships.",
    skills: ["Client Conversion", "B2B Outreach", "Negotiation", "Pipeline Growth"],
    icon: TrendingUp,
  },
  {
    id: "junior-react-python",
    title: "Junior React / Python Developer",
    category: "Tech & Training",
    location: "On-site · Kuzhithurai",
    type: "Full-Time",
    experience: "Fresher / 0–1 Year",
    summary:
      "Support senior engineers on live React and Python web modules, assist in student practical sessions, and participate in code reviews and testing.",
    skills: ["HTML/CSS/JS", "React Basics", "Python", "Git", "Problem Solving"],
    icon: Briefcase,
  },
];

const positionOptions = [
  ...jobOpenings.map((job) => ({ value: job.title, label: job.title })),
  { value: "General Recruitment / Other Opportunities", label: "General Recruitment / Other Opportunities" },
];

interface RecruitmentForm {
  name: string;
  email: string;
  phone: string;
  age: string;
  gender: string;
  qualification: string;
  experience: string;
  position: string;
  skills: string;
  resume: File | null;
  privacyAccepted: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  age?: string;
  gender?: string;
  qualification?: string;
  experience?: string;
  position?: string;
  skills?: string;
  resume?: string;
  privacyAccepted?: string;
}

const genders = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

const qualifications = [
  { value: "10th", label: "10th" },
  { value: "12th", label: "12th" },
  { value: "Diploma", label: "Diploma" },
  { value: "UG", label: "Undergraduate (UG)" },
  { value: "PG", label: "Postgraduate (PG)" },
  { value: "Other", label: "Other" },
];

const experiences = [
  { value: "Fresher", label: "Fresher" },
  { value: "0-1 Years", label: "0–1 Years" },
  { value: "1-3 Years", label: "1–3 Years" },
  { value: "3-5 Years", label: "3–5 Years" },
  { value: "5+ Years", label: "5+ Years" },
];

export default function RecruitmentPage() {
  const [roleFilter, setRoleFilter] = useState<"All" | "Tech & Training" | "BPO & Growth">("All");
  const [formData, setFormData] = useState<RecruitmentForm>({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    qualification: "",
    experience: "",
    position: "",
    skills: "",
    resume: null,
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { notify } = useNotify();
  const formRef = useRef<HTMLFormElement>(null);

  const filteredJobs = jobOpenings.filter((job) =>
    roleFilter === "All" ? true : job.category === roleFilter
  );

  const handleApplyForRole = (roleTitle: string) => {
    setFormData((prev) => ({ ...prev, position: roleTitle }));
    setErrors((prev) => ({ ...prev, position: undefined }));
    const el = document.getElementById("application-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (!/^[A-Za-z.\s-]{3,60}$/.test(formData.name.trim())) {
      newErrors.name = "Enter a valid full name (at least 3 characters)";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    }

    const age = Number(formData.age);
    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (!Number.isInteger(age) || age < 18 || age > 60) {
      newErrors.age = "Age must be between 18 and 60";
    }

    if (!formData.position) newErrors.position = "Please select a position";
    if (!formData.gender) newErrors.gender = "Please select your gender";
    if (!formData.qualification) newErrors.qualification = "Please select qualification";
    if (!formData.experience) newErrors.experience = "Please select experience";

    if (!formData.skills.trim()) {
      newErrors.skills = "Skills are required";
    } else if (formData.skills.trim().length < 2) {
      newErrors.skills = "Enter at least 2 characters";
    }

    if (!formData.resume) {
      newErrors.resume = "Please upload your resume";
    } else {
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(formData.resume.type)) {
        newErrors.resume = "Only PDF, DOC and DOCX files are allowed";
      } else if (formData.resume.size > 5 * 1024 * 1024) {
        newErrors.resume = "Resume size must be less than 5 MB";
      }
    }

    if (!formData.privacyAccepted) {
      newErrors.privacyAccepted = "You must accept the privacy policy";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleResume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, resume: file }));
    setErrors((prev) => ({ ...prev, resume: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Prevent multiple submissions while a request is in flight.
    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);

    // Capture the form element reference (safe pattern, no async release issues).
    const form = formRef.current;

    // Build the WhatsApp message with all candidate details.
    const resumeFileName = formData.resume ? formData.resume.name : "Not uploaded";

    const message = [
      "RJ GROUPS - NEW JOB APPLICATION",
      "",
      "Candidate Details:",
      "",
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Age: ${formData.age}`,
      `Gender: ${formData.gender}`,
      `Qualification: ${formData.qualification}`,
      `Experience: ${formData.experience}`,
      `Position Applied: ${formData.position}`,
      `Skills: ${formData.skills}`,
      `Resume: ${resumeFileName}`,
      "",
      "Cover Letter:",
      "Not provided separately (skills and details above).",
      "",
      "Please review this candidate application.",
      "",
      "Note: Please attach the resume file manually in WhatsApp before sending.",
    ].join("\n");

    const whatsappNumber = "919994465373";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp click-to-chat in a new tab. The candidate must manually press Send.
    window.open(whatsappUrl, "_blank");

    // Reset the form after opening WhatsApp.
    setFormData({
      name: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
      qualification: "",
      experience: "",
      position: "",
      skills: "",
      resume: null,
      privacyAccepted: false,
    });
    setErrors({});
    form?.reset();

    // Notify that WhatsApp opened (not that the application was sent).
    notify({
      type: "info",
      title: "WhatsApp Opened",
      message:
        "WhatsApp has opened with your application details prefilled. Please review and press Send in WhatsApp to complete your application.",
      duration: 8000,
      dismissible: true,
    });

    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section
        className="relative isolate overflow-hidden pt-10 lg:pt-14 pb-12 lg:pb-16"
        style={{ background: "var(--background)" }}
        aria-labelledby="recruitment-hero-heading"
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full mb-5 bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#f3d56f]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#d4af37]" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider">
                Careers &amp; Recruitment — Kuzhithurai Office
              </span>
            </div>

            <h1
              id="recruitment-hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight tracking-tight text-white"
            >
              Build Your Career With <span className="gradient-gold-text">RJ GROUPS</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#b8b8b8]">
              We are actively hiring on-site talent at our Kuzhithurai office for Full-Stack
              Developers, React &amp; Python Student Trainers, and BPO Lead Generation &amp; Client
              Relations roles, alongside our dedicated placement services.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink
                href="#open-positions"
                variant="gold"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                View Open Positions
              </ButtonLink>
              <ButtonLink href="#application-form" variant="outline" size="md">
                Submit Your Resume
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* OPEN POSITIONS SECTION */}
      <section
        id="open-positions"
        className="relative section-padding scroll-mt-20"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="openings-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="We Are Hiring"
            title="Current Job Openings"
            subtitle="All listed openings are full-time, on-site positions at our Kuzhithurai, Tamil Nadu office."
            headingLevel={2}
          />

          {/* Role Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            {(["All", "Tech & Training", "BPO & Growth"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setRoleFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  roleFilter === tab
                    ? "bg-gradient-to-r from-[#d4af37] to-[#f3d56f] text-[#080808] shadow-md"
                    : "bg-[#151515] text-[#b8b8b8] border border-[#d4af37]/25 hover:border-[#d4af37] hover:text-white"
                }`}
              >
                {tab === "All" ? "All Open Roles" : tab}
              </button>
            ))}
          </div>

          {/* Openings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="relative card-hover p-5 lg:p-6 card-light-gold flex flex-col h-full"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center icon-gold-wrapper shrink-0">
                    <job.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#d4af37]/12 border border-[#d4af37]/30 text-[#f3d56f]">
                    {job.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white leading-snug mb-2">{job.title}</h3>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#a8a8a8] mb-3">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#d4af37]" aria-hidden="true" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#d4af37]" aria-hidden="true" />
                    {job.type} · {job.experience}
                  </span>
                </div>

                <p className="text-sm text-[#b8b8b8] leading-relaxed mb-4 flex-1">{job.summary}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#0c0c0c] border border-[#d4af37]/20 text-[#d6d6d6]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleApplyForRole(job.title)}
                  className="service-cta mt-auto cursor-pointer"
                >
                  <span>Apply for this Role</span>
                  <span className="service-cta-arrow">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section
        id="application-form"
        className="relative section-padding scroll-mt-20"
        style={{ background: "var(--background)" }}
        aria-labelledby="application-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <SectionTitle
              badge="Apply Now"
              title="Career & Recruitment Application"
              subtitle="Fill in your details below to apply for an open role or register for recruitment opportunities."
              alignment="center"
              headingLevel={2}
            />
          </div>

          <div className="mt-8 max-w-3xl mx-auto">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 card-gold-gradient p-6 sm:p-8 rounded-2xl"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name *"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  maxLength={60}
                  error={errors.name}
                  required
                />
                <Input
                  label="Email Address *"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@gmail.com"
                  error={errors.email}
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Mobile Number *"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  inputMode="numeric"
                  error={errors.phone}
                  required
                />
                <Input
                  label="Age *"
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter your age (18–60)"
                  min={18}
                  max={60}
                  error={errors.age}
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Select
                  label="Position Applying For *"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  options={positionOptions}
                  placeholder="Select Role / Position"
                  error={errors.position}
                  required
                />
                <Select
                  label="Work Experience *"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  options={experiences}
                  placeholder="Select Experience"
                  error={errors.experience}
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Select
                  label="Gender *"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  options={genders}
                  placeholder="Select Gender"
                  error={errors.gender}
                  required
                />
                <Select
                  label="Qualification *"
                  name="qualification"
                  value={formData.qualification}
                  onChange={handleChange}
                  options={qualifications}
                  placeholder="Select Qualification"
                  error={errors.qualification}
                  required
                />
              </div>

              <Input
                label="Key Skills *"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="e.g., React, Python, Django, Lead Generation, Telecalling"
                maxLength={200}
                error={errors.skills}
                required
                helperText={`${formData.skills.length}/200 characters`}
              />

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-white/90">
                  Upload Resume <span className="text-[#d4af37]">*</span>
                </label>
                <div className="relative">
                  <input
                    type="file"
                    name="resume"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResume}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    aria-describedby="resume-error"
                  />
                  <div
                    className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed transition-colors ${
                      errors.resume
                        ? "border-amber-400 bg-amber-500/5"
                        : formData.resume
                          ? "border-[#d4af37] bg-[#d4af37]/10"
                          : "border-[#d4af37]/30 bg-[#0c0c0c] hover:border-[#d4af37]/60"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl mb-2.5 flex items-center justify-center icon-gold-wrapper">
                      {formData.resume ? (
                        <FileCheck className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Upload className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    {formData.resume ? (
                      <>
                        <p className="text-sm font-semibold text-[#f3d56f]">{formData.resume.name}</p>
                        <p className="text-xs text-[#888888] mt-0.5">
                          Click to replace file ({(formData.resume.size / 1024).toFixed(0)} KB)
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-medium text-white">
                          Drag &amp; drop your resume here, or click to browse
                        </p>
                        <p className="text-xs text-[#888888] mt-1">PDF, DOC, DOCX (Maximum 5 MB)</p>
                      </>
                    )}
                  </div>
                </div>
                {errors.resume && (
                  <p id="resume-error" className="text-xs text-amber-400" role="alert">
                    {errors.resume}
                  </p>
                )}
              </div>

              <Checkbox
                label="I agree to the Privacy Policy and Terms of Service"
                description="By submitting this form, you consent to RJ GROUPS processing your application details."
                name="privacyAccepted"
                checked={formData.privacyAccepted}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, privacyAccepted: e.target.checked }));
                  setErrors((prev) => ({ ...prev, privacyAccepted: undefined }));
                }}
                error={errors.privacyAccepted}
              />

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  fullWidth
                  loading={isSubmitting}
                  rightIcon={<Send className="h-4 w-4" aria-hidden="true" />}
                >
                  {isSubmitting ? "Opening WhatsApp..." : "Submit Application via WhatsApp"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        className="relative section-padding"
        style={{ background: "var(--secondary-bg)" }}
        aria-labelledby="features-heading"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Why Join & Apply With Us"
            title="Career & Recruitment Advantages"
            subtitle="Structured hiring, hands-on engineering & training culture, and transparent guidance."
            headingLevel={2}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
            {[
              {
                icon: Code2,
                title: "Live Production Projects",
                description: "Work on modern React and Python systems with real client impact.",
              },
              {
                icon: GraduationCap,
                title: "Mentorship & Training",
                description: "Collaborate in a teaching-driven engineering environment.",
              },
              {
                icon: Users,
                title: "Growth-Oriented BPO Teams",
                description: "Performance incentives and clear career progression paths.",
              },
              {
                icon: Check,
                title: "Streamlined Hiring",
                description: "Simple application, direct interviews, and fast HR feedback.",
              },
              {
                icon: Sparkles,
                title: "Career Counseling",
                description: "Personalized guidance for freshers and experienced candidates.",
              },
              {
                icon: Briefcase,
                title: "Wide Employer Network",
                description: "Access to diverse roles across IT, BPO, travel, and finance.",
              },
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
