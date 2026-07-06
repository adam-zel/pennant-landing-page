import { PITCH_BY_PITCH } from "../../siteCopy";
import { AnimatedDisplayTitle } from "./AnimatedDisplayTitle";
import { FeatureGrid } from "./FeatureGrid";

export function PitchByPitchSection() {
  return (
    <section
      className="pennant-pitch-section"
      aria-labelledby="pennant-pitch-heading"
    >
      <AnimatedDisplayTitle
        id="pennant-pitch-heading"
        text={PITCH_BY_PITCH.headline}
        as="h2"
        variant="pitch"
        trigger="inView"
      />
      <div className="pennant-pitch-section__mockup-shell" aria-hidden>
        <img
          src={PITCH_BY_PITCH.imageSrc}
          alt=""
          className="pennant-pitch-section__phone"
          width={1024}
          height={656}
        />
      </div>
      <FeatureGrid />
    </section>
  );
}
