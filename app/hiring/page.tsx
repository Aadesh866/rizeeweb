"use client";

import { useState, useRef, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const positions = [
  {
    id: "developer",
    title: "AI Front-End Developer",
    type: "Full-Time / Contract",
    location: "Remote (India)",
    description: "Join our team building cutting-edge AI-powered web applications with Next.js, React, and modern front-end technologies.",
    requirements: [
      "2+ years of experience with React and Next.js",
      "Strong understanding of TypeScript",
      "Experience with AI integrations (OpenAI, Anthropic, etc.)",
      "Proficiency in Tailwind CSS and modern CSS",
      "Experience with GSAP or Framer Motion animations",
      "Knowledge of RESTful APIs and async operations",
      "Portfolio showcasing modern, performant websites",
    ],
    responsibilities: [
      "Build custom web applications with AI features",
      "Create smooth, premium UI/UX experiences",
      "Optimize website performance and Core Web Vitals",
      "Collaborate with clients on technical requirements",
      "Write clean, maintainable, and scalable code",
    ],
  },
  {
    id: "sales",
    title: "Sales Representative",
    type: "Full-Time / Commission-based",
    location: "Remote (India)",
    description: "Help us grow by connecting with potential clients and closing premium web development projects.",
    requirements: [
      "Excellent English communication skills (written & verbal)",
      "1+ years of sales experience (B2B preferred)",
      "Understanding of web development services",
      "Self-motivated and target-driven",
      "Experience with CRM tools (preferred)",
      "Ability to understand client needs and position solutions",
    ],
    responsibilities: [
      "Generate leads and build client relationships",
      "Conduct product demos and consultations",
      "Close deals and meet monthly sales targets",
      "Maintain client relationships post-sale",
      "Collaborate with development team on proposals",
    ],
  },
];

export default function HiringPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedPosition, setSelectedPosition] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  useGSAP(
    () => {
      gsap.from(".hero-content > *", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".job-card").forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%" },
        });
      });

      gsap.from(".form-section", {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".form-section", start: "top 85%" },
      });
    },
    { scope: heroRef }
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);

    // Validate resume file
    const resume = formData.get("resume") as File;
    if (!resume || resume.size === 0) {
      setErrorMessage("Please upload your resume");
      setIsSubmitting(false);
      setSubmitStatus("error");
      return;
    }

    if (resume.size > 5 * 1024 * 1024) {
      setErrorMessage("Resume file size must be less than 5MB");
      setIsSubmitting(false);
      setSubmitStatus("error");
      return;
    }

    if (!resume.type.includes("pdf")) {
      setErrorMessage("Resume must be a PDF file");
      setIsSubmitting(false);
      setSubmitStatus("error");
      return;
    }

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit application");
      }

      setSubmitStatus("success");
      formRef.current?.reset();
      setSelectedPosition("");

      // Track in Google Analytics
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", "application_submitted", {
          position: formData.get("position"),
        });
      }

      // Scroll to success message
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 500);
    } catch (error) {
      console.error("Application error:", error);
      setSubmitStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-black min-h-screen" ref={heroRef}>
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-black to-[#111]" />
          <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[120px]" />
        </div>

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="hero-content max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <Image src="/logo.png" alt="RIZEEWEB" width={150} height={45} className="object-contain" />
              <span className="text-white/40 text-2xl">×</span>
              <span className="text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-[0.3em] text-white/70">
                Careers
              </span>
            </div>

            <h1
              className="font-[family-name:var(--font-inter)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-white leading-[0.95] mb-8"
              style={{ letterSpacing: "-0.02em" }}
            >
              Join Our Team
            </h1>

            <p className="text-lg md:text-xl text-white/80 leading-relaxed font-[family-name:var(--font-inter)] mb-6">
              We're building the future of web development. If you're passionate about creating
              premium digital experiences or connecting clients with solutions they love, we want
              to hear from you.
            </p>

            <div className="flex items-center gap-6 text-sm font-[family-name:var(--font-inter)] text-white/60">
              <span>🌍 Remote-First</span>
              <span>⚡ Fast-Growing Startup</span>
              <span>💰 Competitive Compensation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <h2 className="font-[family-name:var(--font-inter)] text-3xl md:text-4xl font-semibold text-black mb-16">
            Open Positions ({positions.length})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {positions.map((job) => (
              <div
                key={job.id}
                className="job-card bg-[#fafafa] border border-black/10 p-8 hover:border-black/30 transition-all"
              >
                <h3 className="font-[family-name:var(--font-inter)] text-2xl md:text-3xl font-semibold text-black mb-3">
                  {job.title}
                </h3>
                <div className="flex flex-wrap gap-3 mb-6">
                  <span className="text-xs font-[family-name:var(--font-inter)] text-black/60 border border-black/20 px-3 py-1">
                    {job.type}
                  </span>
                  <span className="text-xs font-[family-name:var(--font-inter)] text-black/60 border border-black/20 px-3 py-1">
                    {job.location}
                  </span>
                </div>

                <p className="text-base font-[family-name:var(--font-inter)] text-black/70 mb-6 leading-relaxed">
                  {job.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-[family-name:var(--font-inter)] font-semibold uppercase tracking-widest text-black mb-3">
                    Requirements
                  </h4>
                  <ul className="space-y-2">
                    {job.requirements.slice(0, 4).map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm font-[family-name:var(--font-inter)] text-black/70">
                        <span className="text-black/30 shrink-0">—</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setSelectedPosition(job.title);
                    document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full bg-black text-white px-6 py-4 text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest hover:bg-[#333] transition-colors"
                >
                  Apply for this role
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="form-section py-20 md:py-32 bg-black">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          {submitStatus === "success" ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-[family-name:var(--font-inter)] text-3xl font-semibold text-white mb-4">
                Application Submitted! 🎉
              </h3>
              <p className="text-white/70 font-[family-name:var(--font-inter)] mb-8">
                Thank you for applying. We'll review your application and get back to you within 2-3 business days.
              </p>
              <button
                onClick={() => router.push("/")}
                className="inline-block bg-white text-black px-8 py-4 text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest hover:bg-[#ddd] transition-colors"
              >
                Back to Home
              </button>
            </div>
          ) : (
            <>
              <h2 className="font-[family-name:var(--font-inter)] text-3xl md:text-4xl font-semibold text-white mb-4">
                Submit Your Application
              </h2>
              <p className="text-white/70 font-[family-name:var(--font-inter)] mb-12">
                Fill out the form below and we'll be in touch soon.
              </p>

              {submitStatus === "error" && (
                <div className="bg-red-500/10 border border-red-500/30 p-4 mb-8">
                  <p className="text-red-400 font-[family-name:var(--font-inter)] text-sm">{errorMessage}</p>
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-[family-name:var(--font-inter)] text-white/70 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-[family-name:var(--font-inter)] text-white/70 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-[family-name:var(--font-inter)] text-white/70 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors"
                    placeholder="+91 99999 99999"
                  />
                </div>

                <div>
                  <label className="block text-sm font-[family-name:var(--font-inter)] text-white/70 mb-2">
                    Position *
                  </label>
                  <select
                    name="position"
                    required
                    value={selectedPosition}
                    onChange={(e) => setSelectedPosition(e.target.value)}
                    className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors"
                  >
                    <option value="">Select a position...</option>
                    {positions.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-[family-name:var(--font-inter)] text-white/70 mb-2">
                    Resume (PDF, max 5MB) *
                  </label>
                  <input
                    type="file"
                    name="resume"
                    accept=".pdf"
                    required
                    className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-white file:text-black file:font-[family-name:var(--font-inter)] file:text-sm file:font-medium"
                  />
                </div>

                <div>
                  <label className="block text-sm font-[family-name:var(--font-inter)] text-white/70 mb-2">
                    Portfolio / LinkedIn URL
                  </label>
                  <input
                    type="url"
                    name="portfolio_url"
                    className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors"
                    placeholder="https://yourportfolio.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-[family-name:var(--font-inter)] text-white/70 mb-2">
                    Cover Letter / Why should we hire you? *
                  </label>
                  <textarea
                    name="cover_letter"
                    required
                    rows={6}
                    className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors resize-none"
                    placeholder="Tell us about yourself, your experience, and why you'd be a great fit..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white text-black px-8 py-4 text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest hover:bg-[#ddd] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </button>

                <p className="text-xs text-white/40 font-[family-name:var(--font-inter)] text-center">
                  By submitting this form, you agree to our processing of your data for recruitment purposes.
                </p>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
