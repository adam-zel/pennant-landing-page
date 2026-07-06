import { PRIVACY_SECTIONS, PRIVACY_TITLE } from "../privacyCopy";
import "../styles/landing.css";

export function PrivacyPage() {
  return (
    <main className="pennant-page pennant-page--privacy">
      <div className="pennant-page__inner pennant-page__inner--narrow">
        <h1 className="pennant-privacy-title">{PRIVACY_TITLE}</h1>
        {PRIVACY_SECTIONS.map((section) => (
          <section key={section.heading} className="pennant-privacy-section">
            <h2 className="pennant-section-title">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="pennant-section-body">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <p className="pennant-privacy-back">
          <a href="/" className="pennant-privacy-link">
            Back to Pennant
          </a>
        </p>
      </div>
    </main>
  );
}
