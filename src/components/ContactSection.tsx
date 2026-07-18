import { personalInfo } from "@/lib/data";
import { Mail, Phone } from "lucide-react";
import MotionWrapper from "./MotionWrapper";
import SectionHeading from "./SectionHeading";

export default function ContactSection() {
  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent("Portfolio inquiry")}`;
  const telHref = `tel:+91${personalInfo.phone}`;

  return (
    <section
      id="contact"
      className="section-surface scroll-mt-16 bg-section-contact-bg py-20 text-section-contact-text md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <MotionWrapper>
          <SectionHeading>Get In Touch</SectionHeading>
        </MotionWrapper>

        <MotionWrapper>
          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-section-contact-text/85 md:text-xl">
            Open to internships, collaborations, and full-stack or data engineering
            opportunities. Reach out directly via email or phone.
          </p>
        </MotionWrapper>

        <div className="grid gap-5 md:grid-cols-2">
          <MotionWrapper delay={0.05}>
            <a
              href={mailtoHref}
              className="group flex min-h-[7.5rem] flex-col justify-between border-2 border-section-contact-text/25 bg-section-contact-text/8 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-section-contact-accent hover:bg-section-contact-text/12"
            >
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-section-contact-accent" aria-hidden="true" />
                <span className="text-sm font-bold uppercase tracking-[0.12em] text-section-contact-text/70">
                  Email
                </span>
              </div>
              <span className="font-display text-xl break-all text-section-contact-text md:text-2xl">
                {personalInfo.email}
              </span>
            </a>
          </MotionWrapper>

          <MotionWrapper delay={0.1}>
            <a
              href={telHref}
              className="group flex min-h-[7.5rem] flex-col justify-between border-2 border-section-contact-text/25 bg-section-contact-text/8 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-section-contact-accent hover:bg-section-contact-text/12"
            >
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-section-contact-accent" aria-hidden="true" />
                <span className="text-sm font-bold uppercase tracking-[0.12em] text-section-contact-text/70">
                  Phone
                </span>
              </div>
              <span className="font-display text-xl text-section-contact-text md:text-2xl">
                +91 {personalInfo.phone}
              </span>
            </a>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
