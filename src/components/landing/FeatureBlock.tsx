import { ScrollReveal } from "./ScrollReveal";

export type FeatureBlockData = {
  title: string;
  body: string;
  imageSrc: string;
};

type FeatureBlockProps = {
  feature: FeatureBlockData;
};

export function FeatureBlock({ feature }: FeatureBlockProps) {
  return (
    <ScrollReveal>
      <article className="pennant-feature-block">
        <div className="pennant-feature-block__copy">
          <h2 className="pennant-section-title">{feature.title}</h2>
          <p className="pennant-section-body">{feature.body}</p>
        </div>
        <img
          src={feature.imageSrc}
          alt=""
          className="pennant-feature-block__mockup"
          width={472}
          height={400}
          aria-hidden
        />
      </article>
    </ScrollReveal>
  );
}
