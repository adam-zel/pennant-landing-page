import { siteConfig } from "../../siteConfig";
import { APP_STORE_LINK_LABEL } from "../../siteCopy";

type QrLinkProps = {
  imageSrc: string;
  className?: string;
  variant?: "hero" | "footer";
};

export function QrLink({
  imageSrc,
  className = "",
  variant = "hero",
}: QrLinkProps) {
  return (
    <a
      href={siteConfig.appStoreUrl}
      className={`pennant-qr pennant-qr--${variant} ${className}`.trim()}
      aria-label={APP_STORE_LINK_LABEL}
    >
      <img
        src={imageSrc}
        alt=""
        className="pennant-qr__image"
        width={variant === "footer" ? 112 : 104}
        height={variant === "footer" ? 112 : 104}
      />
    </a>
  );
}
