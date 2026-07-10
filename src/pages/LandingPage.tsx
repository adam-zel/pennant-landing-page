import { FooterSection } from "../components/landing/FooterSection";
import { FeaturePairSection } from "../components/landing/FeaturePairSection";
import { HeroSection } from "../components/landing/HeroSection";
import { PitchByPitchSection } from "../components/landing/PitchByPitchSection";
import { FEATURES } from "../siteCopy";
import "../styles/landing.css";

export function LandingPage() {
  return (
    <main className="pennant-page">
      <div className="pennant-page__inner">
        <HeroSection />
        <FeaturePairSection
          left={FEATURES.daily}
          right={FEATURES.matchups}
        />
        <PitchByPitchSection />
        <FeaturePairSection
          left={FEATURES.standings}
          right={FEATURES.boxScores}
        />
        <FooterSection />
      </div>
    </main>
  );
}
