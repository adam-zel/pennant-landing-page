import { PrivacyRichText } from "../components/privacy/PrivacyRichText";
import {
  PRIVACY_EFFECTIVE_DATE,
  PRIVACY_SECTIONS,
  PRIVACY_TITLE,
} from "../privacyCopy";
import "../styles/landing.css";

export function PrivacyPage() {
  return (
    <main className="pennant-page pennant-page--privacy">
      <div className="pennant-page__inner pennant-page__inner--narrow">
        <div className="pennant-privacy-header">
          <h1 className="pennant-privacy-title">{PRIVACY_TITLE}</h1>
          <p className="pennant-privacy-effective-date">
            Effective Date: {PRIVACY_EFFECTIVE_DATE}
          </p>
        </div>
        {PRIVACY_SECTIONS.map((section) => (
          <section key={section.heading} className="pennant-privacy-section">
            <h2 className="pennant-section-title">{section.heading}</h2>
            {section.blocks.map((block, blockIndex) => {
              if (block.type === "paragraph") {
                return (
                  <p
                    key={`${section.heading}-p-${blockIndex}`}
                    className="pennant-section-body"
                  >
                    <PrivacyRichText segments={block.segments} />
                  </p>
                );
              }

              return (
                <ul
                  key={`${section.heading}-ul-${blockIndex}`}
                  className="pennant-privacy-list pennant-section-body"
                >
                  {block.items.map((item, itemIndex) => (
                    <li key={`${section.heading}-li-${itemIndex}`}>
                      <PrivacyRichText segments={item} />
                    </li>
                  ))}
                </ul>
              );
            })}
          </section>
        ))}
        <div className="pennant-footer__details">
          <div className="pennant-footer__divider" aria-hidden />
          <div className="pennant-footer__meta pennant-privacy-footer__meta">
            <a href="/" className="pennant-footer__privacy">
              Back to Pennant
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
