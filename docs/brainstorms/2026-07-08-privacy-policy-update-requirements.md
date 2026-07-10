---
date: 2026-07-08
topic: privacy-policy-update
title: "Requirements: Privacy policy page update"
---

## Summary

Replace the placeholder privacy policy at `/privacy` with final, app-accurate policy text effective **July 8, 2026**. The policy describes Pennant's minimal data practices — no accounts, local preferences, optional push notifications only — and lists contact at **hello@pnnt.app**.

---

## Problem Frame

The privacy page at `/privacy` still ships placeholder copy that references user accounts, marketing-site server logs, and generic data collection. Pennant's actual product has no sign-up, no analytics, and collects data only when users opt into push notifications. The page must reflect real behavior before public release.

---

## Key Decisions

- **App-only policy** — Content describes the Pennant iOS app, not the marketing site. Remove placeholder references to accounts, marketing-site server logs, and generic usage tracking.
- **Authoritative copy from stakeholder** — Policy text is provided verbatim; this update is a content and rendering change, not a legal rewrite.
- **Contact email** — Questions go to **hello@pnnt.app** via a mailto link in the Contact section.

---

## Requirements

**Policy content**

- R1. The page title is **Privacy Policy**.
- R2. An effective date of **July 8, 2026** appears below the title.
- R3. The policy includes these sections in order: Overview, Data Collection, Local Storage, Push Notifications, Network Requests, Analytics & Tracking, Third Parties, Children's Privacy, Changes to This Policy, Contact.
- R4. Overview states Pennant is a baseball companion app by Adam Zelinski, has no accounts or login, keeps most preferences on-device, and receives data only for optional push notifications the user enables in Settings.
- R5. Data Collection states Pennant does not collect name, email, phone, location, contacts, or other personally identifying information.
- R6. Data Collection states that when push notifications are disabled, no information is received or stored from the device.
- R7. Data Collection states that when push notifications are enabled, Pennant collects and stores: device push token, favourite team, and notification preferences (Game Start and/or Game End alerts). This data is used only to deliver alerts, not for advertising or profiling.
- R8. Local Storage explains team and notification settings are stored locally via standard iOS storage; when notifications are disabled, data never leaves the device; when enabled, favourite team, preferences, and push token are also sent to the notification service.
- R9. Push Notifications states alerts are optional, controllable in Pennant Settings or iOS Settings, limited to Game Start and Game End only, delivered via APNs through Cloudflare at `notifications.pnnt.app`, with no marketing or promotional notifications. Stale tokens are removed when Apple reports them invalid. Notification payloads may include a game identifier so tapping opens the relevant game.
- R10. Network Requests states Pennant fetches public baseball data from the MLB Stats API (`statsapi.mlb.com`) with no personal information, identifiers, or tracking parameters. When notifications are enabled, the app also communicates with `notifications.pnnt.app` to register device and preferences.
- R11. Analytics & Tracking states Pennant uses no analytics, advertising frameworks, or tracking, and does not fingerprint the device or monitor usage.
- R12. Third Parties lists MLB Stats API (public scores/schedules/stats, no personal data sent), Apple Push Notification service (delivers opted-in alerts), and Cloudflare (hosts notification service, stores tokens and preferences for opted-in users). States information is not sold and not shared for advertising.
- R13. Children's Privacy states Pennant does not knowingly collect identifying personal information, push notifications are optional and require iOS permission, and the app is suitable for all ages given no accounts and no identifying collection.
- R14. Changes to This Policy states updates will be posted at this URL with a revised effective date.
- R15. Contact directs questions to Adam Zelinski at **hello@pnnt.app** via a working mailto link.

**Page presentation**

- R16. Section headings, bullet lists, inline emphasis, and hostname references render faithfully — not flattened into undifferentiated paragraphs.
- R17. The page remains reachable at `/privacy` and linked from the site footer.
- R18. Placeholder copy (including "placeholder copy for launch planning") is fully removed.
- R19. Existing page shell styling (title typography, section spacing, back link to home) is preserved unless a small addition is needed for lists or the effective-date line.

**Quality**

- R20. Tests are updated so they assert the new policy content instead of placeholder text.

---

## Scope Boundaries

**Deferred for later**

- Legal counsel review of policy language
- App Store privacy nutrition label or privacy manifest updates in the iOS app repo

**Outside this product's identity**

- Terms of service page
- Cookie policy page
- Marketing-site analytics or server-log disclosures (the app does not collect this; the landing site policy does not need to invent it)

---

## Success Criteria

- A visitor reading `/privacy` sees the complete, accurate policy with effective date **July 8, 2026** and contact **hello@pnnt.app**.
- No placeholder or inaccurate references to accounts, marketing-site logs, or generic usage tracking remain.
- Bullet lists and section structure match the provided policy text.

---

## Sources / Research

- Current placeholder copy: `src/privacyCopy.ts`
- Page component: `src/pages/PrivacyPage.tsx`
- Prior landing redesign deferred legal copy: `docs/brainstorms/2026-07-06-pennant-full-landing-redesign-requirements.md`
