import { awards } from "@/lib/data";
import MotionWrapper from "./MotionWrapper";
import SectionHeading from "./SectionHeading";

export default function AwardsSection() {
  return (
    <section id="awards" className="section-surface scroll-mt-16 bg-section-awards-bg py-20 text-section-awards-text md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <MotionWrapper>
          <SectionHeading>Achievements & Recognition</SectionHeading>
        </MotionWrapper>

        <div className="divide-y divide-section-awards-text/20 border-y-2 border-section-awards-text/30">
          {awards.map((award, index) => (
            <MotionWrapper key={award.name + award.date} delay={index * 0.04}>
              <div className="grid gap-3 py-5 md:grid-cols-[1fr_auto] md:items-center md:gap-8 md:py-6">
                <div className="min-w-0">
                  <h3 className="font-display text-lg text-section-awards-text md:text-xl">{award.name}</h3>
                  <p className="mt-0.5 text-sm text-section-awards-muted">
                    {award.issuer}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm md:justify-end">
                  <span className="font-semibold text-section-awards-muted">{award.type}</span>
                  <span className="font-semibold tabular-nums text-section-awards-muted">
                    {award.date}
                  </span>
                  <span className="bg-section-awards-accent px-3 py-1.5 font-bold text-section-awards-bg md:min-w-40 md:text-center">
                    {award.position}
                  </span>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
