import { personalInfo } from "@/lib/data";
import {
  BriefcaseBusiness as Linkedin,
  Code2 as Github,
  Mail,
} from "lucide-react";

export default function Footer() {
  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent("Portfolio inquiry")}`;

  return (
    <footer className="section-surface bg-section-skills-bg py-12 text-section-skills-text md:py-16">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-8 border-t-2 border-section-skills-text/25 pt-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-4xl md:text-5xl">{personalInfo.name}</p>
            <a
              href={mailtoHref}
              className="mt-3 inline-block text-base font-semibold text-section-skills-accent transition-colors hover:text-section-skills-text"
            >
              {personalInfo.email}
            </a>
            <p className="mt-2 text-sm font-medium text-section-skills-muted">
              Built with curiosity in Dehradun.
            </p>
            <p className="mt-5 text-xs text-section-skills-muted/80">
              &copy; {new Date().getFullYear()} · All signal, no noise.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={mailtoHref}
              className="inline-flex h-11 w-11 items-center justify-center border border-section-skills-text/35 text-section-skills-text transition-colors hover:border-section-skills-accent hover:bg-section-skills-accent hover:text-section-skills-bg"
              aria-label={`Email ${personalInfo.email}`}
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center border border-section-skills-text/35 text-section-skills-text transition-colors hover:border-section-skills-accent hover:bg-section-skills-accent hover:text-section-skills-bg"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center border border-section-skills-text/35 text-section-skills-text transition-colors hover:border-section-skills-accent hover:bg-section-skills-accent hover:text-section-skills-bg"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
