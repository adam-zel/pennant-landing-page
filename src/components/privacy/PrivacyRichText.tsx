import type { PrivacyInlineSegment } from "../../privacyCopy";

type PrivacyRichTextProps = {
  segments: PrivacyInlineSegment[];
};

export function PrivacyRichText({ segments }: PrivacyRichTextProps) {
  return (
    <>
      {segments.map((segment, index) => {
        switch (segment.type) {
          case "text":
            return <span key={index}>{segment.value}</span>;
          case "strong":
            return <strong key={index}>{segment.value}</strong>;
          case "code":
            return <code key={index}>{segment.value}</code>;
          case "link":
            return (
              <a key={index} href={segment.href} className="pennant-privacy-link">
                {segment.label}
              </a>
            );
        }
      })}
    </>
  );
}
