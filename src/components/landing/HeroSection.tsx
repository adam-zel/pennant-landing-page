import { ASSETS, HERO_BODY_COPY, HERO_HEADLINE } from "../../siteCopy";
import { AnimatedDisplayTitle } from "./AnimatedDisplayTitle";
import { QrLink } from "./QrLink";

export function HeroSection() {
  return (
    <section className="pennant-hero" aria-labelledby="pennant-hero-heading">
      <img
        src={ASSETS.stitchingIcon}
        alt=""
        className="pennant-hero__icon"
        width={48}
        height={48}
        aria-hidden
      />
      <div className="pennant-hero__title-block">
        <AnimatedDisplayTitle id="pennant-hero-heading" text={HERO_HEADLINE} />
        <p className="pennant-hero-body">{HERO_BODY_COPY}</p>
        <QrLink
          imageSrc={ASSETS.qrCode}
          className="pennant-hero__qr"
          variant="hero"
        />
        <div className="pennant-hero__mockup-shell" aria-hidden>
          <img
            src={ASSETS.heroPhone}
            alt=""
            className="pennant-hero__phone"
            width={1024}
            height={656}
          />
        </div>
      </div>
    </section>
  );
}
