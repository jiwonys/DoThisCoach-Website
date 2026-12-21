---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/home.css", "home.css", "home.js", "footage.html", "assets/beyond-court", "assets/next-game"]
---

# Homepage surface brief — Hit harder. Move faster.

## Scope and authority

- Surface: `/`, Persuade mode, complete local homepage.
- Implementation: `index.html`, `src/home.css` compiled to `home.css`, `home.js`, `footage.html`, and copied public build under `_site/`.
- Audience: adult recreational tennis, basketball, volleyball, pickleball, and soccer athletes who also strength train.
- Intended understanding: workouts, nutrition, and recovery can be organized around the athlete’s sport, confirmed schedule, and goals.
- Primary action: follow the appropriate iPhone App Store route. A website click is not an install and does not itself start the Premium Preview.
- Authority: `PRODUCT.md` for facts and constraints, `DESIGN.md` for the built visual system, and the first body comment in `index.html` plus `docs/design/beyond-the-court/DIRECTION.md` for the selected direction.

The user selected proposal A, Film first, on September 17, 2026 and instructed “Keep going.” This authorized the full local homepage implementation. Publication is still unapproved. The prior homepage and its documentation are historical backups under `docs/design/beyond-the-court/pre-full-homepage/`; they do not describe the current build. This was a pinned, code-led continuation; no generated composition or separate QUALITY BAR card was supplied.

## Built composition

1. The unchanged logo and overlaid navigation lead into a full-width real athlete film. The protected two-line headline reads “Hit harder.” / “Move faster.”, followed by the off-court proposition, one emerald “Build my game” action, iPhone context, Preview disclosure, text-only film control, and a normal anchor into the page.
2. “The work off court. The difference on it.” connects workouts, nutrition, and recovery. Three functional links select the corresponding product view.
3. “Your sport. Your starting point.” introduces six sports and five feature views beside one readable, real app screenshot. The screenshot links to its full-size image in a new tab. The selected example account is labeled explicitly.
4. A second, independently controlled gym film supports “You bring the drive. We help with the plan.” The adjacent Coach link selects that feature.
5. Three ordered onboarding steps explain choosing the athlete’s context, confirming the week, and building the first workout.
6. The Preview and membership area presents exact terms, monthly/yearly controls, the Founding 200 offer, and included capabilities.
7. Six native FAQ disclosures cover experience, sports, Preview, schedule/equipment changes, logging/progress, and iPhone availability.
8. Ruled links retain the training library, comparisons, and partner paths.
9. The photographic closing, “Bring more to your game.”, repeats the selected sport’s App Store action. The footer retains support, privacy, terms, footage credits, and illustrative-stock/example-account disclosure.

The built system uses near-black #0D0D14, dark surface #13131C, warm text #F5F0E8, muted #A7A7BC, emerald #10B981, and fine #2A2A3A rules. Local Archivo Black (`Archivo`) supplies display type; Work Sans (`Work`) supplies the reading and control hierarchy. Copy has protective scrims, content follows native scrolling, and desktop columns stack at 650px. Navigation changes to a native mobile disclosure at 900px. Detailed tokens and geometry live in `DESIGN.md`.

## State, evidence, and acquisition contract

Sport state accepts `general`, `tennis`, `basketball`, `volleyball`, `pickleball`, and `soccer`. Feature state accepts `workout`, `fuel`, `athlete-week`, `coach`, and `progress`. Billing accepts `monthly` or `yearly`. These states use `?sport=`, `?view=`, and `?billing=` with default values omitted when writing history. Invalid values fall back to general/workout/monthly. Reload and history navigation restore state; unrelated page query parameters are preserved in page history but are not forwarded into download links.

All five acquisition actions (header, hero, product, pricing, closing) synchronize to `/app/` for General or `/app/SPORT/` for a named sport. Existing redirect files and verified `ppid` values remain intact; authoritative destinations are in `docs/design/app-store-destinations.json`.

The real screenshot path is `assets/next-game/SPORT-FEATURE.webp`. Selection updates screenshot alt text, example-account caption, explanatory title/body, and full-size link. General uses the example volleyball account. Film mapping is tennis for General/Tennis, basketball for Basketball, soccer for Soccer, and gym for Volleyball/Pickleball. Gym imagery is explicitly described as off-court training, never as footage of those sports. The closing poster follows the same film mapping; the separate training film remains gym footage.

Current anchors include `#main`, `#beyond`, `#your-game`, `#inside`, and `#pricing`. Legacy `#method`, `#sports`, `#features`, and `#free-preview` anchors remain available. Supporting destinations include `/articles/`, `/compare/`, `/partner/`, `/support.html`, `/privacy.html`, `/terms.html`, and `/footage.html`.

## Exact offer and claim limits

The one-time 7-day Premium Preview begins after the first personalized workout is ready. No payment is required, and it does not charge automatically. After it ends, local workouts, logs, and progress remain available; new personalized AI features and cloud sync require Premium.

The Founding 200 promotion is $6.99 per month or $69.99 per year for the first 200 subscriptions in each offer. Yearly billing displays “$69.99 billed yearly. Save $13.89 vs. 12 monthly payments.” No remaining availability or price-lock duration is asserted. The hero is aspirational, not a guarantee of performance or a medical claim. Athletes confirm schedules and training choices; the site does not claim autonomous or guaranteed outcomes.

## Media and fallback behavior

Public films and posters live under `assets/beyond-court/`. The four human-shot Mixkit sources, license evidence, hashes, treatments, and public-build mapping are recorded in `docs/design/beyond-the-court/asset-manifest.json`. Each selected item page explicitly permits commercial/personal use; the restricted volleyball item was rejected. Footage credits are available publicly through `footage.html`. Stock subjects are illustrative and are not customers or endorsers; incidental apparel marks do not imply partnerships. Native screenshot provenance lives in `docs/design/next-game/asset-manifest.json`. Archivo Black and Work Sans licenses live in `assets/fonts/`.

The shared Film class uses normal muted, inline, looping playback. Both hero and gym film retain posters and text-only Play/Pause/Retry labels. Reduced motion removes sources, hides video, and disables playback; save-data starts without fetching video and permits explicit manual opt-in. Offscreen and hidden-document films pause. Failures preserve posters and expose retry. A user-selected pause is not overridden by returning to the section. Without JavaScript, the default headline, posters, General acquisition links, screenshot, monthly offer, disclosures, and navigation remain useful; inactive sport, feature, film, and billing controls are hidden.

## Verification and publication boundary

Recorded browser QA passed 163 checks in Chrome across 360, 390, 768, and 1440 CSS px, including all 30 sport/feature combinations per width, acquisition links, images, state/history, pricing, FAQ, mobile menu, reduced motion, no-JavaScript behavior, and absence of page/resource errors. Axe reported zero violations at those four sizes. WebKit with an iPhone-sized viewport passed 38 checks. Separate fallback checks verified save-data fetch prevention, manual play, poster preservation after failure, and successful retry. These are browser and emulation results, not physical-device testing or an accessibility conformance certification.

The final mobile Lighthouse lab report records 98 performance, 100 accessibility, 100 best practices, and 100 SEO. The parent build checks reported 64 HTML files, 47 articles, and 56 sitemap entries; JPEG provenance scanning reported 4 images and 0 missing records. Lab scores do not establish real-user Core Web Vitals.

Fourteen valid rendered captures are in `output/playwright/beyond-the-court-full/`: full, hero, and pricing at 1440, 390, 360, and 768; practice at 1440 and 390. The finish reviewer verified the captures and resolved the only UI finding by confirming text-only film controls. Its final recorded remaining item was replacement of the obsolete design documentation, completed by this documentation refresh. Evidence lives in `docs/design/beyond-the-court/full/FINISH_REVIEW.md`, `browser-qa.txt`, `webkit-qa.txt`, `media-fallback-qa.txt`, and `lighthouse-mobile-final.json`.

No deployment or live-publication approval is implied by this local build or its checks.

---

## December 20, 2026 current homepage authority

This bounded update supersedes the historical homepage direction, composition, type, state, media and validation descriptions above for the December 20 build only. It does not rewrite another experiment, product facts, redirect destinations or unrelated site surfaces. The current implementation is `index.html`, `src/home.css` compiled to `home.css`, and matching `src/home.js` / `home.js`.

### Selection, scope and conversion

The owner requested a complete professional, inspirational and authentic website remake and publication, with creative judgment delegated to the director. The director selected Between Games (A), the training-film contact-sheet direction assigned index 4 with seed `c93035fe`. No explicit owner A/B vote occurred. The first body comment in `index.html` is the final direction contract. `docs/design/editorial-20261220/DIRECTION_REVIEW.md` records the earlier proposal stage; its pending-choice language is historical. The new complete-reset request supersedes the earlier homepage composition and decorative-picture prohibition. The approved logo and genuine screenshot pixels remain unchanged.

This homepage is Persuade mode: recognize the athlete, explain training around their sport and week, show real app evidence, and lead to the appropriate iPhone App Store destination. The inferred downstream conversion is install followed by onboarding. The site does not measure installs or successful onboarding, and has no newsletter form, email backend or measured lead claim. This documentation pass neither commits nor publishes the website.

### Current built sequence and material

1. A ruled masthead keeps the unchanged brand, three normal section anchors and an explicit iPhone acquisition action.
2. “BETWEEN GAMES.” pairs a short athlete proposition and adjacent one-time Preview disclosure with licensed practice photography and manual film playback. A smaller off-court training print overlaps the main photographic mount. On mobile, the complete copy, action and disclosure come before the image.
3. Six sport buttons follow the practice frame. The opening note links normally to Athlete Week.
4. A cool-chalk Athlete Week chapter shows a substantial real screenshot and its example-account caption.
5. Five feature tabs sit directly above a changing, real product result. The panel pairs explanatory copy, a proportional screenshot, a caption and a full-size original link.
6. Athlete agency is explicit: review Coach guidance and choose what works. Three numbered steps explain sport context, confirming the week and building the first workout.
7. A Preview chapter explains timing, no-payment/no-automatic-charge terms and post-Preview limits. Current prices are reviewed in the app. This build has no billing selector or displayed Founding 200 price offer; PRODUCT.md remains the factual offer authority.
8. Six native FAQ disclosures, resource links, a green closing acquisition chapter and legal/footage-credit footer complete the page.

The root `DESIGN.md` and `.impeccable/design.json` now describe the actual ink/chalk/emerald CSS, Barlow Condensed ExtraBold display and Work Sans body, limited photographic depth, rectangular controls, light chapter fields and responsive geometry. Barlow and Work Sans license files are in `assets/fonts/`. This homepage has an authored dark presentation with explicit light chapters, not a theme toggle. Layout adjusts at 1050px and 720px; the latter stacks chapter columns, hides section-navigation links while preserving the install action, wraps controls and protects reading order. Do not import the older Archivo, pill-action, autoplay, pricing-control or mobile-menu descriptions above into this build.

### Current state, real evidence and route contract

Sport keys are `general`, `tennis`, `basketball`, `volleyball`, `soccer` and `pickleball`. Feature keys are `workout`, `athlete-week`, `coach`, `fuel` (displayed as Nutrition) and `progress`. They are read from `?sport=` and `?view=`; invalid values fall back to General/Workout. Selecting writes `history.pushState`, omitting default values while preserving unrelated query parameters and the current hash. Reload and `popstate` restore the selected state. Billing is not a current state dimension; a pre-existing `billing` parameter is merely preserved as an unrelated parameter.

All six acquisition anchors—header, hero, week, product, Preview and closing—resolve to `/app/` for General or `/app/SPORT/` for a named sport. Queries are not forwarded to those download links. The existing no-index JavaScript redirects, meta-refresh and anchor fallbacks, and verified App Store `ppid` values remain unchanged. Authoritative destinations remain in `docs/design/app-store-destinations.json`. Click handling emits the existing `dothis:cta` CustomEvent with `homepage_app_store_click`, sport and CTA location; this is click semantics, not an install or completed-onboarding signal.

Selection synchronizes Athlete Week evidence, account captions, week explanation, product evidence and copy, full-size image links, accessible text, film scene and acquisition routes. Non-Coach product paths are `assets/next-game/ACCOUNT-FEATURE.webp`; Coach always uses `assets/you-can-too/coach-conversation.webp`, labeled as an example Coach conversation rather than a sport-specific account. General is explicitly a volleyball example. Both evidence links use normal same-tab anchors to the full-size originals; no modal or new-tab behavior is implemented.

Feature tabs provide `aria-selected`, roving `tabindex`, labeled panel, ArrowLeft/ArrowRight wrap and Home/End selection. Sport buttons use `aria-pressed` and normal button keyboard behavior. Current native anchors include `#main`, `#sports`, `#week`, `#method`, `#inside`, `#features`, `#start`, `#pricing` and `#free-preview`; do not assume retired `#beyond` or `#your-game` anchors exist. Supporting article, comparison, partner, legal, support and footage destinations remain native links.

### Current media, fallbacks and claims

General/Tennis map to tennis practice, Basketball to basketball, Soccer to soccer, and Volleyball/Pickleball to off-court gym training. The scene caption identifies that gym material honestly; it does not claim to depict volleyball or pickleball practice. The smaller inset remains gym training. Licensed stock subjects are not customers or endorsers; the footer states this along with example-account and educational-guidance limits.

There is one manual film, initially without a source and with `preload="none"`. Play assigns the selected MP4; Pause, Retry, sport-change source clearing, offscreen pause and hidden-document pause are implemented. Reduced motion removes decorative rotations, transitions and smooth scrolling, and enabling it pauses film; explicit manual playback remains possible. Do not copy the older description that reduced motion disables playback or that two films run automatically. No special save-data branch is present in current source. Failure retains/restores the poster and exposes Retry. Without JavaScript, sport/feature/film controls hide, while the default poster, real General evidence, normal acquisition links, native disclosures and document navigation remain usable.

The one-time 7-day Premium Preview starts after the first personalized workout is ready. It requires no payment and does not charge automatically. Afterward, local saved workouts, logs and progress remain available; new personalized AI features and cloud sync require Premium. Paid subscription renewal is separately disclosed. Copy preserves the athlete's confirmation and review responsibilities. No guaranteed outcome, customer endorsement, award or medical result is asserted.

### Finish evidence and limits

`docs/design/editorial-20261220/FINISH_REVIEW.md` records `disposition: ship` for the scoped local homepage, with no material fixes. It validates `.impeccable/review/desktop.png`, `mobile.png`, `mobile360.png` and `tablet768.png`, the four `confirmed-hero-*` captures, and `confirmed-product-desktop.png`. Earlier invalid capture evidence is excluded. No separate external QUALITY BAR card or approved hero comp was supplied; no external parity or award-caliber claim is established.

The parent completed two bounded QA rounds and reported no horizontal overflow at 360/390/768/1440 CSS px, 320px reflow, functional state/history/query/fallback and keyboard checks, Axe zero violations with 44 passes, and mobile Lighthouse lab scores of 94 performance and 100 accessibility/best practices/SEO with CLS 0. These are reported browser/lab results, not physical-device tests, an accessibility certification, measured leads or real-user conversion evidence. The detector remains explicitly degraded by parser availability; it is not a clean detector result. Its stale-world findings predate this documentation refresh, and the detector was not rerun during documentation.

`ASSET_MANIFEST.json` records 40 active assets. `ACTIVE_RASTER_SCAN.json` records 33 active rasters, zero missing provenance records and preserved raster bytes; unused historical campaigns are outside that active scan. The final documented values come from implementation and supplied finish evidence. No UI source, logo, screenshot, redirect, product facts or publication state was changed by this documentation pass.

The parent also opened settled Subscrr desktop/mobile reference captures on December 20, 2026: `docs/design/editorial-20261220/references/subscrr-confirmed-desktop.png` and `subscrr-confirmed-mobile.png`. Their useful reference qualities are monumental type, a clear install action and immersive photographic context. Earlier blank reference captures are invalid evidence. The implementation does not borrow Subscrr branding, copy, assets or privacy claims, and reference inspection establishes no award or external-quality parity.
