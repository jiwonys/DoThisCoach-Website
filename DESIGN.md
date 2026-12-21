---
name: DoThis — Between Games
description: An athlete-first training-film contact sheet with genuine product evidence.
colors:
  bg: "#0a100d"
  ink: "#f4f7f2"
  muted: "#b6c5bb"
  rule: "#304238"
  green: "#10b981"
  on-green: "#072017"
  chalk: "#edf1e8"
  chalk-ink: "#152b20"
  chalk-muted: "#4c6254"
typography:
  display:
    fontFamily: "Barlow, sans-serif"
    fontSize: "clamp(80px, 7vw, 96px)"
    fontWeight: 800
    lineHeight: 0.89
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow, sans-serif"
    fontSize: "clamp(43px, 4.7vw, 64px)"
    fontWeight: 800
    lineHeight: 0.99
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Barlow, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Work, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  action:
    fontFamily: "Work, sans-serif"
    fontSize: "15px"
    fontWeight: 650
rounded:
  action: "4px"
  navigation: "3px"
  film-control: "2px"
  screenshot: "23px"
spacing:
  compact: "20px"
  standard: "24px"
  broad: "32px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.on-green}"
    rounded: "{rounded.action}"
    padding: "14px 22px"
  button-closing:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.chalk-ink}"
    rounded: "{rounded.action}"
    padding: "14px 22px"
  nav-download:
    rounded: "{rounded.navigation}"
    padding: "9px 15px"
  film-control:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.film-control}"
    padding: "8px 13px"
---

# Design System: DoThis

## Overview

**Creative North Star: "The Training-Film Contact Sheet"**

The Training-Film Contact Sheet brings the work between games into view through documentary practice imagery, compressed athletic lettering and calm, readable product evidence. Deep ink, cool chalk and emerald establish a confident editorial rhythm without inventing a performance story for the athlete.

This is the implemented December 20, 2026 homepage world, extracted from `index.html`, `src/home.css`, `src/home.js` and the matching public `home.js`. Its identity combines purposeful photography with unmodified DoThis screenshots and the unchanged approved logo. It supersedes the former homepage composition and its decorative-picture prohibition under the complete-reset request and delegated director selection. The director chose Between Games (A); no explicit user A/B vote is claimed. Other website surfaces and native app UI are outside this record. Page sequence, acquisition behavior and evidence limits live in the homepage surface brief.

**Key Characteristics:**

- Monumental Barlow Condensed headlines with Work Sans explanations and controls.
- Deep ink chapters alternate with cool chalk; emerald marks actions and selected states.
- Licensed practice imagery, limited photographic overlap and readable genuine app evidence.
- Normal document scrolling, native links and disclosures, and coordinated sport/product state.

## Colors

The palette feels like a dark practice room opening onto a cool, legible field guide. Frontmatter values are the normative extracted primitives; CSS remains the implementation source.

### Primary

- **Training Emerald** (`green`) carries primary acquisition actions, selected-control underlines, highlighted words, focus outlines and text selection. **Deep Action Ink** (`on-green`) keeps action text dark and readable.

### Neutral

- **Deep Practice Ink** (`bg`) grounds the document and film control. The source variable named `ink` is **Cool White**, used for text on this dark ground; it is not the background color.
- **Sage Reading Gray** (`muted`) softens supporting explanations without hiding them. **Court Rule** (`rule`) separates chapters and controls.
- **Cool Chalk** (`chalk`) supports the Athlete Week and ordered-start chapters. **Chalk Reading Ink** (`chalk-ink`) supplies their dark text and closing action text; **Chalk Sage** (`chalk-muted`) carries supporting copy and evidence captions.

Photographic mounts, the product-stage fill and closing green field use local CSS colors rather than additional global accent families. Screenshot-internal colors are product evidence, not website tokens. There is one authored dark presentation with explicit light chapters; no theme switch or automatic light-theme variant exists.

**The Evidence Color Rule.** Do not repaint screenshots or the approved logo to match website colors.

## Typography

**Display Font:** Barlow Condensed ExtraBold, registered locally as `Barlow`, with sans-serif fallback. **Body Font:** Work Sans, registered locally as `Work`, with system sans-serif fallbacks. Both are self-hosted with `font-display: swap`. Their license files are `assets/fonts/LICENSE-Barlow-Condensed.txt` and `assets/fonts/LICENSE-Work-Sans.txt`.

**Character:** Condensed, heavy display type makes the athletic statement; open Work Sans carries the explanation, action and transactional detail. There is no distinct mono face or decorative label type.

### Hierarchy

The frontmatter records desktop display, section heading, base title, body and action styles. The opening lead uses (20px / 1.5); explanatory text is generally (16–17px / 1.8). The selectable product title uses (50px / 1.03), while FAQ heading uses (50px). Evidence captions use (12px / 1.6), distinct from product copy. At the mobile breakpoint, the hero uses (86px / 0.88), the product title (42px), most section headings (49–50px), primary actions (14px) and evidence captions (11px). The closing has its own (55–82px) desktop range and (61px) mobile size. These are local role overrides, not an invented uniform scale.

**The Two Voices Rule.** Use Barlow for the display hierarchy and Work Sans for explanation and interaction; keep technical and purchase terms readable in the body voice.

## Layout

The wrapper caps at (1320px) with (40px) minimum side gutters. At (1050px) and below, gutters become (24px); at (720px) and below, they become (20px). Desktop splits the hero into (0.82fr / 1.18fr) columns with a (64px) gap. Other editorial chapters use balanced or deliberately unequal pairs with generous gaps. Rules and space organize content rather than repeated card grids.

At the middle breakpoint the sport prompt and controls stack while chapters retain their columns. At the mobile breakpoint the hero and chapter grids become a single reading sequence, the logo and install link remain in the header, and the three section-navigation links hide. The opening copy, install action and complete Preview disclosure precede the practice image. Selectors and tabs wrap; the product stage extends to the mobile viewport edges through the wrapper gutters. Footer groups and resource links wrap or stack.

Real app evidence is proportional and normally capped at (330px), reducing to (300px) on mobile. Each screenshot links directly to its full-size original through a normal same-tab anchor. Do not add a modal or new-tab behavior to describe the present implementation. Native document anchors and ordinary scrolling remain the navigation model; smooth scrolling is disabled for reduced motion.

## Elevation & Depth

The page is predominantly flat: tonal chapters, fine rules and breathing room convey structure. The photographic contact sheet rotates slightly, and its smaller training print overlaps the main frame with a soft shadow (`0 14px 30px #0004`). This is a limited photographic depth cue, not a general card-elevation system. The main print rotates (−2deg), or (−1.5deg) on mobile; the inset rotates (7deg). Reduced motion removes both rotations and transition/animation effects.

**The Limited Depth Rule.** Reserve the overlap and soft shadow for photographic material; keep product and reading surfaces quiet.

## Shapes

Mostly square editorial fields meet slightly eased rectangular actions. Primary actions use the frontmatter action radius, navigation and film controls use smaller corners, and the website screenshot containers use the larger screenshot radius. Fine rules identify boundaries and selected controls. Icons are small inline SVG strokes; the FAQ plus rotates when its native disclosure opens. The unchanged app icon retains its own shape and is not a website component to redraw.

## Components

### Acquisition actions and navigation

Emerald actions carry dark text with an inline directional SVG, a (58px) desktop minimum height and (55px) mobile minimum. Hover uses a lighter green (`#50d6ac`) and a (−2px) lift over (0.2s); reduced motion suppresses the lift and transitions. The closing variant uses chalk with dark text. Header acquisition is a quiet outlined link with a (44px) desktop minimum height and (42px) mobile minimum. Plain links use an underlined baseline and SVG arrow. Anchors, buttons and summaries share a (3px) emerald focus outline with (6px) offset; the keyboard skip link appears at the document top when focused.

### Sport controls and feature tabs

Sport buttons form a native button group with `aria-pressed`; selected state changes text and adds an emerald bottom rule. Feature tabs use `role="tab"`, `aria-selected`, a roving tab stop and a labeled product panel. Left/Right arrows wrap through features, and Home/End select the first/last feature. Sport controls remain ordinary keyboard buttons; they do not pretend to be tabs. Full state, route and query semantics are recorded in the surface brief.

### Real product evidence

Athlete Week and the selectable product panel combine short context with unmodified, substantial screenshots and visible example-account captions. The six sport states support five feature views; Coach uses the common supplied example conversation. General uses a volleyball example account. Selection changes the corresponding account evidence, copy, accessible names, scene caption and acquisition routes together. Screenshot UI controls are evidence, not operable website controls.

### Practice contact sheet

The poster is useful before any JavaScript or media download. Film is muted, inline, looping and explicitly opt-in; its source is assigned only after Play. The control exposes Play, Pause and Retry states. Sport changes clear the old film source; hidden or offscreen video pauses, and enabling reduced motion pauses playback. Reduced-motion visitors may still explicitly play the film; there is no automatic prohibition or autoplay. Failures preserve or restore the poster. Human-shot stock practice is illustrative, not customer footage, and scene captions must describe what is actually shown.

### Ordered start and native questions

The three onboarding numbers communicate genuine sequence rather than ornamental section numbering. FAQ rows use native `details` and `summary`, retain keyboard operation without JavaScript, and expose their content through normal document flow. There is no email capture, newsletter field, input library or lead-generation backend on this homepage.

## Do's and Don'ts

### Do:

- **Do** preserve the approved logo and the original pixels and proportions of genuine app evidence.
- **Do** identify stock practice subjects as illustrative and label product example accounts.
- **Do** keep explicit iPhone acquisition actions and their Preview disclosures readable together.
- **Do** preserve visible focus, keyboard tab operation, native anchors and useful non-JavaScript content.
- **Do** retain athlete agency and follow PRODUCT.md for product, Preview and subscription claims.

### Don't:

- **Don't** fabricate app UI, endorsements, measured conversion results, awards or performance guarantees.
- **Don't** convert stock gym footage into an implied depiction of a sport it does not show.
- **Don't** add autoplay, scroll hijacking, delayed entry reveals or motion-dependent content.
- **Don't** extend this homepage's composition into unrelated surfaces without reviewing their authority.

## Sport imagery correction

Volleyball and pickleball now use distinct action photography by daniil kazorin and Jon Matthews. Each source and license is recorded alongside its photograph. The generic weightlifting inset has been removed. Switching to either still removes any prior video, hides playback and changes the example, description and all six install links together. The original selector and redirect contracts remain in effect.
