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
          "Pennant is a baseball companion app. There are no accounts, no sign-up, and no login. Most preferences stay on your device. The only information we receive is what we need to send optional push notifications you turn on in Settings.",
        ),
      ),
    ],
  },
  {
    heading: "Data Collection",
    blocks: [
      p(
        t(
          "Pennant does not collect your name, email address, phone number, location, contacts, or other information that identifies you by name.",
        ),
      ),
      p(
        t(
          "If you do not enable push notifications, we do not receive or store information from your device.",
        ),
      ),
      p(t("If you enable push notifications, we collect and store:")),
      ul(
        [
          strong("Device push token"),
          t(" — an identifier Apple assigns so alerts can be delivered"),
        ],
        [
          strong("Favourite team"),
          t(" — the MLB team you selected in the app"),
        ],
        [
          strong("Notification preferences"),
          t(" — whether you want Game Start and/or Game End alerts"),
        ],
      ),
      p(
        t(
          "This information is used only to deliver those alerts. We do not use it for advertising or to build a profile of you.",
        ),
      ),
    ],
  },
  {
    heading: "Local Storage",
    blocks: [
      p(
        t(
          "Your selected team, notification settings, and other in-app preferences (such as app icon) are stored locally on your device using standard iOS storage.",
        ),
      ),
      p(
        t(
          "If push notifications are disabled, this information stays on your device.",
        ),
      ),
      p(
        t(
          "If push notifications are enabled, your favourite team, notification preferences, and device push token are also sent to our notification service so alerts can be delivered correctly.",
        ),
      ),
    ],
  },
  {
    heading: "Push Notifications",
    blocks: [
      p(
        t(
          "Push notifications are optional. You can turn them on or off anytime in Pennant Settings or iOS Settings.",
        ),
      ),
      p(t("When enabled, Pennant sends only:")),
      ul(
        [strong("Game Start"), t(" — when your team's game begins")],
        [strong("Game End"), t(" — when your team's game finishes")],
      ),
      p(
        t("We do not send marketing, promotional, or advertising notifications."),
      ),
      p(
        t(
          "Notifications are delivered through Apple's Push Notification service (APNs). Our notification service runs on Cloudflare at ",
        ),
        link("notifications.pnnt.app", "https://notifications.pnnt.app"),
        t("."),
      ),
      p(
        t(
          "If you turn notifications off or change your favourite team, we update or remove your registration so alerts match your settings. Uninstalling the app may not immediately notify us; we remove device tokens when Apple reports they are no longer valid.",
        ),
      ),
      p(
        t(
          "Tapping a notification may open the relevant game in the app. Notification payloads include a game identifier for that purpose only.",
        ),
      ),
    ],
  },
  {
    heading: "Network Requests",
    blocks: [
      p(
        t("Pennant fetches publicly available baseball data from the MLB Stats API ("),
        link("statsapi.mlb.com", "https://statsapi.mlb.com"),
        t(
          "). Those requests do not include personal information, device push tokens, or tracking parameters.",
        ),
      ),
      p(
        t("If you enable push notifications, Pennant also communicates with "),
        link("notifications.pnnt.app", "https://notifications.pnnt.app"),
        t(
          " to register your device and preferences. Those requests include your device push token, favourite team, and notification settings as described above.",
        ),
      ),
    ],
  },
  {
    heading: "Analytics & Tracking",
    blocks: [
      p(
        t(
          "Pennant does not use analytics, advertising frameworks, or tracking of any kind. We do not fingerprint your device or monitor how you use the app.",
        ),
      ),
    ],
  },
  {
    heading: "Third Parties",
    blocks: [
      p(t("Pennant uses:")),
      ul(
        [
          strong("MLB Stats API"),
          t(
            " — public scores, schedules, and stats. No personal information is sent.",
          ),
        ],
        [
          strong("Apple Push Notification service (APNs)"),
          t(
            " — delivers alerts when you opt in. Apple processes your device push token to deliver them.",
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
          "Pennant does not knowingly collect names, emails, phone numbers, or location from anyone, including children. Optional push notifications use a device token and team preference as described above, and require your permission in iOS. Pennant has no accounts.",
        ),
      ),
    ],
  },
  {
    heading: "Changes",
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
        t("Questions: "),
        link("hello@pnnt.app", "mailto:hello@pnnt.app"),
      ),
    ],
  },
];
