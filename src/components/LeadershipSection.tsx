import { leadership } from "@/lib/data";
import MotionWrapper from "./MotionWrapper";
import SectionHeading from "./SectionHeading";

export default function LeadershipSection() {
  return (
    <section id="leadership" className="section-surface scroll-mt-16 bg-section-leadership-bg py-20 text-section-leadership-text md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <MotionWrapper>
          <SectionHeading>Leadership & Extracurricular</SectionHeading>
        </MotionWrapper>

        <div className="divide-y divide-section-leadership-text/15 border-y-2 border-section-leadership-text/20">
          {leadership.map((item, index) => (
            <MotionWrapper key={item} delay={index * 0.04}>
              <div className="flex gap-4 py-5 md:py-6">
                <span
                  className="mt-2 h-2 w-2 shrink-0 bg-section-leadership-accent"
                  aria-hidden="true"
                />
                <p className="text-base leading-relaxed text-section-leadership-muted md:text-lg">{item}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
