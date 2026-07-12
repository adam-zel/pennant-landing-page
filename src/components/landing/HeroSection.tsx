import { ASSETS, HERO_BODY_COPY, HERO_HEADLINE } from "../../siteCopy";
import { AnimatedDisplayTitle } from "./AnimatedDisplayTitle";
import { AppStoreButton } from "./AppStoreButton";
import { HeroLoadAnimation } from "./HeroLoadAnimation";
import { TIMING } from "./heroLoadStoryboard";
import { QrLink } from "./QrLink";

export function HeroSection() {
  return (
    <HeroLoadAnimation>
      <AnimatedDisplayTitle
        id="pennant-hero-heading"
        text={HERO_HEADLINE}
        initialDelayMs={TIMING.headlineStart}
      />
      <p className="pennant-hero-body">{HERO_BODY_COPY}</p>
      <AppStoreButton className="pennant-hero__app-store" />
      <QrLink
        imageSrc={ASSETS.qrCode}
        className="pennant-hero__qr"
        variant="hero"
      />
    </HeroLoadAnimation>
  );
}
