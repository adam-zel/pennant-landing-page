export const PRIVACY_TITLE = "PRIVACY POLICY";

export const PRIVACY_EFFECTIVE_DATE = "July 8, 2026";

export type PrivacyInlineSegment =
  | { type: "text"; value: string }
  | { type: "strong"; value: string }
  | { type: "code"; value: string }
  | { type: "link"; label: string; href: string };

export type PrivacyBlock =
  | { type: "paragraph"; segments: PrivacyInlineSegment[] }
  | { type: "list"; items: PrivacyInlineSegment[][] };

export type PrivacySection = {
  heading: string;
  blocks: PrivacyBlock[];
};

const t = (value: string): PrivacyInlineSegment => ({ type: "text", value });
const strong = (value: string): PrivacyInlineSegment => ({ type: "strong", value });
const code = (value: string): PrivacyInlineSegment => ({ type: "code", value });
const link = (label: string, href: string): PrivacyInlineSegment => ({
  type: "link",
  label,
  href,
});
const p = (...segments: PrivacyInlineSegment[]): PrivacyBlock => ({
  type: "paragraph",
  segments,
});
const ul = (...items: PrivacyInlineSegment[][]): PrivacyBlock => ({
  type: "list",
  items,
});

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    heading: "Overview",
    blocks: [
      p(
        t(
          "Pennant is a baseball companion app built by Adam Zelinski. We keep data collection to a minimum. Pennant has no accounts, no sign-up, and no login. Most of your preferences stay on your device. The only information we receive is what's needed to send optional push notifications you turn on in Settings.",
        ),
      ),
    ],
  },
  {
    heading: "Data Collection",
    blocks: [
      p(
        t(
          "Pennant does not collect your name, email address, phone number, location, contacts, or any other information that identifies you personally.",
        ),
      ),
      p(
        t("If you "),
        strong("do not"),
        t(
          " enable push notifications, we do not receive or store any information from your device.",
        ),
      ),
      p(t("If you "), strong("enable"), t(" push notifications, we collect and store:")),
      ul(
        [
          t("Your "),
          strong("device push token"),
          t(
            " — a unique identifier Apple assigns to your device so alerts can be delivered",
          ),
        ],
        [
          t("Your "),
          strong("favourite team"),
          t(" — the MLB team you selected in the app"),
        ],
        [
          t("Your "),
          strong("notification preferences"),
          t(" — whether you want Game Start and/or Game End alerts"),
        ],
      ),
      p(
        t(
          "This information is sent to our notification service so we can alert you when your team's game starts or ends. We do not use it for advertising or to build a profile of you.",
        ),
      ),
    ],
  },
  {
    heading: "Local Storage",
    blocks: [
      p(
        t(
          "Your selected team and notification settings are stored locally on your device using standard iOS storage.",
        ),
      ),
      p(t("If push notifications are disabled, this data never leaves your device.")),
      p(
        t(
          "If push notifications are enabled, your favourite team and notification preferences are also sent to our notification service so alerts can be delivered correctly. Your device push token is stored there as well.",
        ),
      ),
    ],
  },
  {
    heading: "Push Notifications",
    blocks: [
      p(
        t(
          "Push notifications are optional. You can enable or disable them at any time in Pennant's Settings or in iOS Settings.",
        ),
      ),
      p(t("When enabled, Pennant sends two types of alerts only:")),
      ul(
        [strong("Game Start"), t(" — when your team's game begins")],
        [strong("Game End"), t(" — when your team's game finishes")],
      ),
      p(
        t("We do not send marketing, promotional, or advertising notifications."),
      ),
      p(
        t("Notifications are delivered through "),
        strong("Apple's Push Notification service (APNs)"),
        t(". Our notification service runs on "),
        strong("Cloudflare"),
        t(" at "),
        code("notifications.pnnt.app"),
        t("."),
      ),
      p(
        t(
          "If you turn notifications off, change your favourite team, or delete the app, we stop sending new alerts to your device. Stale device tokens are removed from our systems when Apple reports they are no longer valid.",
        ),
      ),
      p(
        t(
          "Tapping a notification may open the relevant game in the app. Notification payloads include a game identifier for this purpose only.",
        ),
      ),
    ],
  },
  {
    heading: "Network Requests",
    blocks: [
      p(
        t("Pennant fetches publicly available baseball data from the MLB Stats API ("),
        code("statsapi.mlb.com"),
        t(
          "). These requests contain no personal information, identifiers, or tracking parameters.",
        ),
      ),
      p(
        t("If you enable push notifications, Pennant also communicates with our notification service at "),
        code("notifications.pnnt.app"),
        t(
          " to register your device and preferences. These requests include your device push token, favourite team, and notification settings as described above.",
        ),
      ),
    ],
  },
  {
    heading: "Analytics & Tracking",
    blocks: [
      p(
        t(
          "Pennant does not use analytics, advertising frameworks, or tracking of any kind. We do not fingerprint your device or monitor your usage.",
        ),
      ),
    ],
  },
  {
    heading: "Third Parties",
    blocks: [
      p(t("Pennant uses the following third-party services:")),
      ul(
        [
          strong("MLB Stats API"),
          t(
            " — provides publicly available scores, schedules, and stats. No personal information is sent.",
          ),
        ],
        [
          strong("Apple Push Notification service (APNs)"),
          t(
            " — delivers push notifications when you have opted in. Apple processes your device push token to deliver alerts.",
          ),
        ],
        [
          strong("Cloudflare"),
          t(
            " — hosts our notification service and stores device tokens and notification preferences for users who have enabled notifications.",
          ),
        ],
      ),
      p(
        t(
          "We do not sell your information. We do not share your information with third parties for advertising.",
        ),
      ),
    ],
  },
  {
    heading: "Children's Privacy",
    blocks: [
      p(
        t(
          "Pennant does not knowingly collect personal information such as name, email, or location from anyone. Push notifications are optional and require explicit permission through iOS. Because Pennant has no accounts and collects no identifying personal information, it is suitable for users of all ages.",
        ),
      ),
    ],
  },
  {
    heading: "Changes to This Policy",
    blocks: [
      p(
        t(
          "If this policy changes, the updated version will be posted at this URL with a revised effective date.",
        ),
      ),
    ],
  },
  {
    heading: "Contact",
    blocks: [
      p(
        t("If you have questions about this policy, you can reach out at "),
        link("hello@pnnt.app", "mailto:hello@pnnt.app"),
        t("."),
      ),
    ],
  },
];
