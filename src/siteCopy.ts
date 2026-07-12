/**
 * Marketing copy for the landing page. Keep `index.html` `<meta name="description">`
 * and `og:description` in sync with `HERO_BODY_COPY`.
 */
export const SITE_TITLE = "Pennant: Live Baseball Scores";

export const HERO_HEADLINE = "Baseball\nWithout the noise";

export const HERO_BODY_COPY =
  "Pennant is your new companion for following your team's journey through the baseball season.";

export const APP_STORE_LINK_LABEL = "Download on the App Store";

export const APP_STORE_BUTTON_LABEL = "Open App Store";

export const FEATURES = {
  daily: {
    title: "Your team, every day",
    body: "Baseball happens every day. Last night's final score, tonight's first pitch, tomorrow's probable starter. One club, the whole 162.",
    imageSrc: "/images/mockup-daily.webp",
  },
  matchups: {
    title: "Pitching matchups",
    body: "Size up the duel before first pitch. Both starting pitchers record, strikeouts, innings, ERA and WHIP.",
    imageSrc: "/images/mockup-matchups.webp",
  },
  standings: {
    title: "Follow the race",
    body: "Division and Wild Card standings for both leagues, with the cutoff, so you know what tonight's game is worth.",
    imageSrc: "/images/mockup-standings.webp",
  },
  boxScores: {
    title: "Box scores",
    body: "How baseball has told its stories for a century. Inning by inning, with a summary of how every run came home.",
    imageSrc: "/images/mockup-boxscore.webp",
  },
} as const;

export const PITCH_BY_PITCH = {
  headline: "Pitch by pitch",
  bodyCopy:
    "Follow each at bat as it happens. Every pitch is plotted on the strike zone with its type and speed, from first pitch to the final out.",
  imageSrc: "/images/mockup-pitch-tilted.webp",
  grid: [
    {
      iconSrc: "/images/feature-notifications.png",
      lead: "Quiet notifications.",
      body: "Two moments matter: first pitch and final out. Those are the only notifications Pennant sends.",
    },
    {
      iconSrc: "/images/feature-zone.png",
      lead: "Every pitch on the zone,",
      body: "its type and velocity, against the batter's averages across the plate.",
    },
    {
      iconSrc: "/images/feature-ball-in-play.png",
      lead: "The ball in play.",
      body: "When the ball comes off the bat, follow its flight across the field and see how the at bat ended.",
    },
    {
      iconSrc: "/images/feature-between-at-bats.png",
      lead: "Between at bats.",
      body: "Know who's due up and how the defence is aligned.",
    },
  ],
} as const;

export const FOOTER = {
  headline: "Welcome to Pennant.\nPresent your ticket",
  attribution: "Created by a Mariners fan in Melbourne, Australia.",
  privacyLabel: "Privacy",
} as const;

export const ASSETS = {
  stitchingIcon: "/images/icon-stitching.svg",
  heroPhone: "/images/hero-phone.webp",
  qrCode: "/images/qr-code.png",
} as const;
