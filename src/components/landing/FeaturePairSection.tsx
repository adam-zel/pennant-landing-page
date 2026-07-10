import { FeatureBlock, type FeatureBlockData } from "./FeatureBlock";

type FeaturePairSectionProps = {
  left: FeatureBlockData;
  right: FeatureBlockData;
};

export function FeaturePairSection({ left, right }: FeaturePairSectionProps) {
  return (
    <section className="pennant-feature-pair">
      <FeatureBlock feature={left} />
      <FeatureBlock feature={right} />
    </section>
  );
}
