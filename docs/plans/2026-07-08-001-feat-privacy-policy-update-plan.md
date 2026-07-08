---
date: 2026-07-08
topic: privacy-policy-update
type: feat
title: "Plan: Privacy policy page update"
origin: docs/brainstorms/2026-07-08-privacy-policy-update-requirements.md
---

## Summary

Replace placeholder privacy copy at `/privacy` with the final app-accurate policy (effective July 8, 2026), extend the page renderer to support lists and inline emphasis/links, and update tests. Contact: **hello@pnnt.app**.

---

## Problem Frame

The privacy page still ships placeholder text that mentions accounts, marketing-site server logs, and generic usage tracking. Pennant has no sign-up, no analytics, and collects data only when users opt into push notifications. The page must match real product behavior before public release (see origin).

---

## Requirements

Requirements trace to origin R-IDs.

- R1. Page title is **Privacy Policy**. (origin R1)
- R2. Effective date **July 8, 2026** appears below the title. (origin R2)
- R3. Ten policy sections appear in the specified order: Overview, Data Collection, Local Storage, Push Notifications, Network Requests, Analytics & Tracking, Third Parties, Children's Privacy, Changes to This Policy, Contact. (origin R3)
- R4–R15. Section body copy matches the stakeholder-provided policy text, including push-notification data practices, third-party services, children's privacy, change policy, and Contact with **hello@pnnt.app** mailto link. (origin R4–R15)
- R16. Headings, bullet lists, inline emphasis, and hostname references render faithfully. (origin R16)
- R17. Page remains at `/privacy` with footer link unchanged. (origin R17)
- R18. All placeholder copy is removed. (origin R18)
- R19. Existing page shell styling (title typography, section spacing, back link) is preserved; add only minimal styles needed for effective date and lists. (origin R19)
- R20. Tests assert new policy content instead of placeholder text. (origin R20)

---

## Key Technical Decisions

- **Structured copy blocks in `privacyCopy.ts`** — Extend the copy model from flat `paragraphs[]` to a discriminated `blocks[]` per section (`paragraph` | `list`), with inline content as typed segments (`text`, `strong`, `code`, `link`). Keeps all policy text in the existing copy module pattern used elsewhere (`siteCopy.ts`) and avoids embedding JSX in the copy file.

- **Small `PrivacyRichText` renderer** — Map inline segments to semantic elements (`strong`, `code`, `a`) in a dedicated helper used by `PrivacyPage`. Contact mailto uses `link` segments with `href: "mailto:hello@pnnt.app"`.

- **No markdown parser dependency** — Policy content is static and bounded; a typed segment model is simpler than adding a markdown dependency for one page.

- **Effective date as copy constant** — Export `PRIVACY_EFFECTIVE_DATE` alongside `PRIVACY_TITLE` rather than hardcoding in the component.

---

## Implementation Units

### U1. Policy copy data model and full text

**Goal:** Replace placeholder sections with the complete final policy content in a structure the renderer can consume.

**Requirements:** R1–R15, R18

**Dependencies:** None

**Files:**
- `src/privacyCopy.ts` (modify)

**Approach:** Define TypeScript types for `PrivacyInlineSegment`, `PrivacyBlock`, and `PrivacySection`. Export `PRIVACY_EFFECTIVE_DATE = "July 8, 2026"`. Replace `PRIVACY_SECTIONS` with all ten sections and their blocks — paragraphs and bullet lists per the origin policy. Use `strong` segments for emphasized terms (e.g., device push token, favourite team), `code` for hostnames (`notifications.pnnt.app`, `statsapi.mlb.com`), and a `link` segment for the Contact mailto.

**Patterns to follow:** Const-export copy pattern in `src/siteCopy.ts`; existing `PRIVACY_TITLE` export shape.

**Test scenarios:**
- Happy path: `PRIVACY_SECTIONS` has 10 entries with headings matching origin section order.
- Happy path: Contact section includes a link segment with `href` mailto for hello@pnnt.app.
- Edge case: sections with both paragraph and list blocks (Data Collection, Push Notifications, Third Parties) include non-empty `items` arrays.

**Verification:** TypeScript compiles; no placeholder strings remain in the file.

---

### U2. Page renderer and list styling

**Goal:** Render structured policy blocks with faithful typography and semantics.

**Requirements:** R2, R16, R19

**Dependencies:** U1

**Files:**
- `src/components/privacy/PrivacyRichText.tsx` (create)
- `src/pages/PrivacyPage.tsx` (modify)
- `src/styles/global.css` (modify)

**Approach:** Add `PrivacyRichText` to render segment arrays. Update `PrivacyPage` to show effective date below the h1, map each section's `blocks` to `<p>` or `<ul>/<li>` elements, and reuse `pennant-section-body` for text. Add minimal CSS: `.pennant-privacy-effective-date` (muted, below title), `.pennant-privacy-list` (indented ul with spacing consistent with body copy), `code` styling within privacy body (monospace, subtle contrast). Preserve back link and section heading classes.

**Patterns to follow:** Semantic HTML in `PrivacyPage`; typography tokens from `src/styles/typography.css` (`.pennant-section-title`, `.pennant-section-body`).

**Test scenarios:**
- Happy path: rendered page shows effective date text.
- Happy path: Data Collection section renders a list with at least three items.
- Happy path: Contact section renders a link with `href="mailto:hello@pnnt.app"`.
- Happy path: hostname references appear as `<code>` elements in the document.

**Verification:** Visual spot-check at `/privacy` in dev; lists and mailto link present.

---

### U3. Test updates

**Goal:** Lock in the new policy content and remove placeholder assertions.

**Requirements:** R20

**Dependencies:** U2

**Files:**
- `src/pages/PrivacyPage.test.tsx` (modify)

**Approach:** Replace placeholder assertion with checks for stable policy markers: effective date, a distinctive section heading (e.g., "Analytics & Tracking"), absence of "placeholder copy", and presence of contact email link. Keep existing main landmark and h1 checks.

**Patterns to follow:** Existing Vitest + Testing Library style in `src/pages/PrivacyPage.test.tsx` and `src/components/landing/FooterSection.test.tsx`.

**Test scenarios:**
- Happy path: main landmark and Privacy Policy heading render.
- Happy path: effective date "July 8, 2026" is visible.
- Happy path: `/placeholder copy/i` does not match any element.
- Happy path: mailto link for hello@pnnt.app is present.

**Verification:** `npm test` passes.

---

## Scope Boundaries

**Deferred for later** (from origin — not in this plan)

- Legal counsel review of policy language
- App Store privacy nutrition label or privacy manifest updates in the iOS app repo
- Terms of service or cookie policy pages

**Outside this product's identity**

- Marketing-site analytics or server-log disclosures

---

## Sources & Research

- Origin: `docs/brainstorms/2026-07-08-privacy-policy-update-requirements.md`
- Current placeholder: `src/privacyCopy.ts`, `src/pages/PrivacyPage.tsx`
- Copy module convention: `src/siteCopy.ts`
- Privacy styles: `src/styles/global.css`, `src/styles/typography.css`
