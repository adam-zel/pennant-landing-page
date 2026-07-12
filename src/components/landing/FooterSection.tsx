import { ASSETS, FOOTER } from "../../siteCopy";
import { AnimatedDisplayTitle } from "./AnimatedDisplayTitle";
import { AppStoreButton } from "./AppStoreButton";
import { QrLink } from "./QrLink";
import { ScrollReveal } from "./ScrollReveal";

export function FooterSection() {
  return (
    <footer className="pennant-footer" aria-labelledby="pennant-footer-heading">
      <div className="pennant-footer__intro">
        <img
          src={ASSETS.stitchingIcon}
          alt=""
          className="pennant-footer__icon"
          width={48}
          height={48}
          aria-hidden
        />
        <AnimatedDisplayTitle
          id="pennant-footer-heading"
          text={FOOTER.headline}
          as="h2"
          variant="footer"
          trigger="inView"
        />
        <AppStoreButton className="pennant-footer__app-store" />
        <QrLink
          imageSrc={ASSETS.qrCode}
          className="pennant-footer__qr"
          variant="footer"
        />
      </div>
      <ScrollReveal>
        <div className="pennant-footer__details">
          <div className="pennant-footer__divider" aria-hidden />
          <div className="pennant-footer__meta">
            <p className="pennant-footer__attribution">{FOOTER.attribution}</p>
            <a href="/privacy" className="pennant-footer__privacy">
              {FOOTER.privacyLabel}
            </a>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
