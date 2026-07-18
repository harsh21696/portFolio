import { skills } from "@/lib/data";
import MotionWrapper from "./MotionWrapper";
import SectionHeading from "./SectionHeading";

export default function SkillsSection() {
  return (
    <section id="skills" className="section-surface scroll-mt-16 bg-section-skills-bg py-20 text-section-skills-text md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <MotionWrapper>
          <SectionHeading>Skills</SectionHeading>
        </MotionWrapper>

        <div className="divide-y divide-section-skills-text/20 border-y-2 border-section-skills-text/30">
          {skills.map(({ label, items }, index) => (
            <MotionWrapper key={label} delay={index * 0.05}>
              <div className="grid gap-2 py-5 md:grid-cols-[180px_1fr] md:gap-8 md:py-6">
                <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-section-skills-accent">
                  {label}
                </h3>
                <ul className="flex flex-wrap gap-x-3 gap-y-2 font-display text-lg leading-tight text-section-skills-text md:text-xl">
                  {items.map((skill) => (
                    <li
                      key={skill}
                      className="whitespace-nowrap after:ml-3 after:text-section-skills-accent after:content-['•'] last:after:hidden"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
