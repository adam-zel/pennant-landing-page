import { PITCH_BY_PITCH } from "../../siteCopy";
import { AnimatedDisplayTitle } from "./AnimatedDisplayTitle";
import { FeatureGrid } from "./FeatureGrid";
import { ScrollReveal } from "./ScrollReveal";

export function PitchByPitchSection() {
  return (
    <section
      className="pennant-pitch-section"
      aria-labelledby="pennant-pitch-heading"
    >
      <div className="pennant-pitch-section__intro">
        <AnimatedDisplayTitle
          id="pennant-pitch-heading"
          text={PITCH_BY_PITCH.headline}
          as="h2"
          variant="pitch"
          trigger="inView"
        />
        <p className="pennant-hero-body pennant-pitch-section__body">
          {PITCH_BY_PITCH.bodyCopy}
        </p>
      </div>
      <ScrollReveal>
        <div className="pennant-pitch-section__mockup-shell" aria-hidden>
          <img
            src={PITCH_BY_PITCH.imageSrc}
            alt=""
            className="pennant-pitch-section__phone"
            width={1024}
            height={656}
          />
        </div>
      </ScrollReveal>
      <FeatureGrid />
    </section>
  );
}
