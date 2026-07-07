# Concepts

> Shared domain vocabulary for this project — entities, named processes, and status concepts with project-specific meaning. Seeded with core domain vocabulary, then accretes as ce-compound and ce-compound-refresh process learnings; direct edits are fine. Glossary only, not a spec or catch-all.

## Landing page

### Landing page
The Pennant marketing site served at `/` — a static React page with a hero, feature sections, pitch-by-pitch content, and footer. Distinct from the in-app experience; optimized for App Store conversion.

### Hero section
The above-fold area of the landing page: stitching icon, display headline, body copy, phone mockup, and QR link. The primary first-impression surface.

### Feature section
A below-fold content block pairing copy with a phone mockup screenshot. Each block describes one product capability.

## Motion

### Hero load sequence
The choreographed animation that plays once when the landing page first loads: phone rise, headline word stagger, body copy fade, icon drop-bounce. Completes in a fixed window and then settles to a static state.

### Load storyboard
The single module that defines all hero load sequence timing and motion constants. Downstream components read from it rather than hardcoding delays.

### Scroll reveal
A below-fold entrance pattern: content fades and translates into place the first time it enters the viewport. Fires once per element; lighter than the hero load sequence.
