import { PITCH_BY_PITCH } from "../../siteCopy";
import { ScrollReveal } from "./ScrollReveal";

export function FeatureGrid() {
  return (
    <div className="pennant-feature-grid">
      {PITCH_BY_PITCH.grid.map((item, index) => (
        <ScrollReveal key={item.lead} staggerIndex={index}>
          <div className="pennant-feature-grid__item">
            <img
              src={item.iconSrc}
              alt=""
              className="pennant-feature-grid__icon"
              width={56}
              height={56}
              aria-hidden
            />
            <p className="pennant-feature-grid__text">
              <span className="pennant-feature-grid__lead">{item.lead}</span>{" "}
              <span className="pennant-feature-grid__body">{item.body}</span>
            </p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  );
}
