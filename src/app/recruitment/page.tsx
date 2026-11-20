"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select, Checkbox } from "@/components/ui/input";
import { useNotify } from "@/components/ui/notification";
import { Briefcase, ArrowRight, Check, Sparkles, Users } from "lucide-react";

interface RecruitmentForm {
  name: string;
  email: string;
  phone: string;
  age: string;
  gender: string;
  qualification: string;
  experience: string;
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
  { value: "UG", label: "Undergraduate" },
  { value: "PG", label: "Postgraduate" },
  { value: "Other", label: "Other" },
];

const experiences = [
  { value: "Fresher", label: "Fresher" },
  { value: "0-1 Years", label: "0-1 Years" },
  { value: "1-3 Years", label: "1-3 Years" },
  { value: "3-5 Years", label: "3-5 Years" },
  { value: "5+ Years", label: "5+ Years" },
];

export default function RecruitmentPage() {
  const [formData, setFormData] = useState<RecruitmentForm>({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    qualification: "",
    experience: "",
    skills: "",
    resume: null,
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { notify } = useNotify();

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (!/^[A-Za-z\s]{3,50}$/.test(formData.name.trim())) {
      newErrors.name = "Name must contain 3-50 letters only";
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

    if (!formData.gender) newErrors.gender = "Please select your gender";
    if (!formData.qualification) newErrors.qualification = "Please select qualification";
    if (!formData.experience) newErrors.experience = "Please select experience";

    if (!formData.skills.trim()) {
      newErrors.skills = "Skills are required";
    } else if (formData.skills.trim().length < 2) {
      newErrors.skills = "Enter at least 2 characters";
    } else if (formData.skills.trim().length > 200) {
      newErrors.skills = "Skills cannot exceed 200 characters";
    } else if (!/^[A-Za-z0-9+#.,\s-]+$/.test(formData.skills.trim())) {
      newErrors.skills = "Enter valid skills";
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
  };

  const handleResume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, resume: file }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Recruitment Form:", formData);

    notify({
      type: "success",
      title: "Application Submitted",
      message: "Your application has been submitted successfully! We will contact you soon.",
      duration: 5000,
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      age: "",
      gender: "",
      qualification: "",
      experience: "",
      skills: "",
      resume: null,
      privacyAccepted: false,
    });
    setErrors({});
    e.currentTarget.reset();
    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen flex flex-col" style={{ background: "var(--background)" }}>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden pt-32 lg:pt-40 pb-16 lg:pb-20" style={{ background: "var(--background)" }} aria-labelledby="recruitment-hero-heading">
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
              <span className="text-sm font-semibold">Career Opportunities</span>
            </motion.div>

            <motion.h1
              id="recruitment-hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
              style={{ color: "var(--text-primary)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Recruitment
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
              Professional recruitment and employment support connecting candidates with opportunities. Submit your application and let us help you find the right career path.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="relative section-padding" style={{ background: "var(--secondary-bg)" }} aria-labelledby="application-heading">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="max-w-2xl mx-auto">
              <SectionTitle
                badge="Apply Now"
                title="Recruitment Application"
                subtitle="Fill in your details below and our team will review your application. All fields marked with * are required."
                alignment="center"
                headingLevel={2}
              />
            </div>
          </motion.div>

          <motion.div
            className="mt-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6" style={{ background: "var(--card-bg)", border: "1px solid var(--border)", borderRadius: "1.5rem", padding: "2.5rem" }}>
              <Input
                label="Full Name *"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                maxLength={50}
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
                placeholder="Enter your age"
                min={18}
                max={60}
                error={errors.age}
                required
              />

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

              <Input
                label="Skills *"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, Java, Python, Node.js"
                maxLength={200}
                error={errors.skills}
                required
                helperText={`${formData.skills.length}/200 characters`}
              />

              <div className="space-y-2">
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                  Upload Resume *
                </label>
                <div className="relative">
                  <input
                    type="file"
                    name="resume"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResume}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    aria-describedby="resume-error"
                  />
                  <div className={`flex flex-col items-center justify-center p-8 rounded-xl border-2 border-dashed transition-all duration-300 ${errors.resume ? "border-[var(--primary-orange)]" : "border-[var(--border)]"}`}
                    style={{ background: "rgba(255, 255, 255, 0.03)", color: "var(--text-secondary)" }}
                  >
                    <motion.div className="w-12 h-12 rounded-xl mb-3 flex items-center justify-center" style={{ background: "rgba(255, 106, 0, 0.15)", color: "var(--primary-orange)" }}>
                      <Briefcase className="h-6 w-6" aria-hidden="true" />
                    </motion.div>
                    <p className="font-medium">Drag & drop your resume here</p>
                    <p className="text-sm text-[var(--text-muted)]">or click to browse</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">PDF, DOC, DOCX (Maximum 5 MB)</p>
                  </div>
                </div>
                {errors.resume && (
                  <motion.p id="resume-error" className="text-sm" style={{ color: "var(--primary-orange)" }} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} role="alert">
                    {errors.resume}
                  </motion.p>
                )}
              </div>

              <Checkbox
                label="I agree to the Privacy Policy and Terms of Service"
                description="By submitting this form, you consent to us processing your personal data in accordance with our privacy policy."
                name="privacyAccepted"
                checked={formData.privacyAccepted}
                onChange={(e) => setFormData((prev) => ({ ...prev, privacyAccepted: e.target.checked }))}
              />

              <motion.div
                className="pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  fullWidth
                  loading={isSubmitting}
                  rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative section-padding" style={{ background: "var(--background)" }} aria-labelledby="features-heading">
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
              badge="Why Apply With Us"
              title="Benefits of Our Recruitment Service"
              subtitle="We provide comprehensive support throughout your job search journey."
              headingLevel={2}
            />
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {[
              { icon: Briefcase, title: "Wide Network", description: "Access to diverse job opportunities across industries." },
              { icon: Users, title: "Expert Guidance", description: "Professional support from experienced recruiters." },
              { icon: Check, title: "Streamlined Process", description: "Simplified application and interview coordination." },
              { icon: Sparkles, title: "Career Counseling", description: "Personalized advice for career growth and development." },
              { icon: ArrowRight, title: "Fast Response", description: "Quick turnaround on applications and feedback." },
              { icon: Briefcase, title: "Confidentiality", description: "Your information is handled with strict privacy." },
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