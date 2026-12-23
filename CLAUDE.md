# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Workflow

**Standing authorization** — granted 2026-08-29 by the site owner (a designer, non-technical). This replaces the previous ask-every-time rule.

**Request → Implement → `npm run build` → Commit → Push to `portfolio-v27` → Vercel preview → Owner reviews preview link → Owner approves → Merge to `main` → Live**

### Pre-approved — do NOT stop to ask
- Editing files
- `git commit`

### Pushing — the owner does this
`gh` is not installed and the macOS installer GitHub ships is unsigned, so Claude has no GitHub
credentials and CANNOT push. Do not attempt `git push`; it fails with "could not read Username".

After committing, tell the owner to open **GitHub Desktop** and click **Push origin**. That is the
only manual step in the loop. Everything before it (edit, build check, commit) and everything after
it (verify the preview, report back) is Claude's job.

### Still requires explicit approval every time
- **Merging to `main` / publishing to adityadahake.com.** The owner approves by looking at the preview link and saying yes. Never merge to `main` on your own initiative.

### Preview URL (stable, does not change between pushes)
https://portfolio-v26-git-portfolio-v27-aditya-dahake-s-projects.vercel.app

Vercel project: `portfolio-v26` (team `aditya-dahake-s-projects`), git-connected to
`adityadahakeux/portfolio-v26`. Previews are behind Vercel Authentication, so Claude CANNOT open
them — only the owner can. Claude verifies by running the site locally instead. The live production
site (adityadahake.com) IS publicly readable, so Claude can and should verify that directly.

### Rules for every change
1. Run `npm run build` before pushing. Never push a failing build.
2. After the preview deploys, open it, verify it visually, and hand the owner the link plus a screenshot.
3. Explain what changed in plain, non-technical language. No jargon. The owner is a designer.
4. Work section by section, one at a time.

### Protected elements — never modify without the owner asking

The v2 redesign (Nov 2026, requested by the owner as a full rebuild) replaced the old hero canvas,
ARC scan-line and motion files. What to keep stable now:

| Element | Location |
|---|---|
| Lenis smooth scroll | `SmoothScroll.jsx` — duration, easing, anchor-intercept logic |
| Colour + type tokens | `globals.css (:root)` — `--paper`, `--ink`, `--signal`, `--night`, fonts |
| Facts in the content files | `content/work.js`, `content/site.js`, `lib/roles.js` — never add a number that isn't true |

---

## Commands

```bash
npm run dev      # start local dev server (http://localhost:3000)
npm run build    # production build
npm run lint     # ESLint
```

No test suite exists. There is no CI configuration.

## Stack

Next.js 14 (App Router), React 18, Framer Motion, Lenis. Fonts are bundled (Geist Sans, Geist Mono
via the `geist` package; Instrument Serif via `@fontsource`) — no Google Fonts request.
`@vercel/analytics` is mounted in `layout.jsx`.

## Project layout (v2 — "The Briefing")

```
app/
  layout.jsx            — fonts, metadata, Nav + StatusBar + CommandBar (Ask) + Analytics
  page.jsx              — homepage → components/HomePage.jsx
  for/[role]/page.jsx   — application links (/for/fintech …), same homepage with a role preset
  work/[slug]/page.jsx  — ONE template for every case study → components/CaseStudy.jsx
  opengraph-image.jsx   — share card
  globals.css           — every style, by section, plus tokens in :root
content/
  work.js               — the five projects: index row data, 60-second read, chapters made of blocks
  site.js               — person, logos, method, archive, engagements, Ask answers
lib/roles.js            — roles: order of projects, map nodes lit, the reply in the opening chat
components/
  Chrome.jsx            — Nav (mix-blend difference) and StatusBar (bottom status line)
  Opening.jsx           — hero: headline, conversation, system map
  WorkIndex.jsx         — big-type project index, re-orders by role, cursor preview
  Proof.jsx             — night section: before/after factsheet + pinned horizontal screen reel
  Sections.jsx          — Credentials, Method, Archive, Engagements, Closing
  CaseStudy.jsx         — case-study template and its block types
  ui.jsx                — Em (*word* → serif italic), Reveal, MaskLines, frames, Compare, CountUp
  RoleContext.jsx, CommandBar.jsx, SmoothScroll.jsx
```

### How content works
- Words wrapped in `*asterisks*` in any title render in the italic serif (`Em` in ui.jsx).
- A case study is a list of chapters; each chapter is a list of blocks. Block types:
  `text, image, phones, steps, signals, gap, credit, quote, stats, record, logos, compare`.
- To add a project: add an entry to `content/work.js` and its slug to `DEFAULT_ORDER` and each
  role's `order` in `lib/roles.js`.
- Picking a role rewrites the URL to `/for/<role>` so Vercel Web Analytics counts it (Hobby plan has
  no custom events). Role is remembered in localStorage key `ad-role`.

### Known issues

- `@emailjs/browser` is installed but unused — no contact form has been implemented yet.

## Indian touch, recruiter pass and share cards (branch `fintech-cases`)
Rule: quiet everywhere, loud in three places — the railway board (`components/desi/Journey.jsx`, data in `JOURNEY` in `content/site.js`), the cutting chai typing indicator in the opening chat (`components/desi/Chai.jsx`), and "Email OK Please" in Contact (`components/desi/Horn.jsx`). Small touches: "Namaste" greeting, ₹ lakh ↔ thousand toggle on the LAS hero, 404 "wrong local train" (`app/not-found.jsx`). No IST status line (owner said no). Journey starts at Yavatmal, no college/city stop.
- 30-second strip under the hero: `components/desi/QuickFacts.jsx`.
- "In plain words" line on the MoneyWare One and LAS heroes (`plain` prop of AskHero) for international recruiters.
- Share cards (WhatsApp/LinkedIn/Slack): `lib/og.jsx`, rendered by `opengraph-image.jsx` files in `app/`, `app/work/moneyware-one`, `app/work/las`, `app/work/[slug]`. Uses Geist from node_modules.
- Image placeholders (`ImageSlot` in `components/ui.jsx`). To fill them:
  - "One screen, rebuilt": set `REBUILT` in `components/Proof.jsx` to the LAS before/after paths.
  - Reel items with `slot`: add `src`, remove `slot` (`components/Proof.jsx`).
  - Work list previews and case heroes: in `content/work.js` set `thumb` (and `cover.src`) and delete `slot` / `cover.slot` for gamma, las, arc, trumac, saksham.
- Hero map: the original ring map (owner rejected the transit line map — keep this one). Hovering a domain shows where that experience comes from (`where` in `NODES`, `lib/roles.js`). 30-second strip is a platform ticket with a cutting-chai stub. Journey keeps the pan-Indian yellow board (with a Hindi line) and shows company logos. The Mumbai diamond board (`components/desi/StationBoard.jsx`) is used only on the 404 page. Owner's rule: Indian touch, subtle, not Mumbai-cliché; Mumbai appears once.
- Next (owner request): case studies should describe the real challenges he faced (ARC, the fintech revamps), from his actual history; never invented.

## Final pass (Nov 2026)
- Gamma is now **MoneyWare One** (public name). Route `/work/moneyware-one`; `/work/gamma` redirects (next.config.js). Component file is still `GammaCase.jsx`. Logo: `public/moneyware/logo.png`. Hero camera zooms the live dashboard (`public/gamma/dashboard-after.png`); zoom spots in `SPOTS`.
- Web screens show in a laptop mockup (`Laptop` in `components/ui.jsx`); phones in `PhoneFrame`.
- Fintech case pages have a chapter rail on the right (`components/fintech/Rail.jsx`) with "All work" always visible.
- Glance rules: challenge rows `{ p, f }` (problem → fix), 60-second read one line each, long body text clamps to two lines with "More".
- Blur client names, IDs, phone numbers and addresses in every new screenshot before adding it.

## Mockups v2 + Hero B (Nov 25)
- `Laptop` (components/ui.jsx) now measures the screenshot and sets the screen to its own shape, so images fill the glass with no cropping. Tall pages show their top and scroll on hover. Phones have island + side buttons. Never hard-code 16:10 again.
- Case-study heroes with a cover are two columns on desktop (text left, device right) so the device is above the fold.
- `/hero-b` = alternative first screen (designer's canvas, `components/desi/HeroCanvas.jsx`). Homepage `/` still uses the ring map. To switch, change `app/page.jsx` to `<HomePage hero="canvas" />`.
- Chat card in the hero: header, "Tap one" nudge, pulsing first chip. INDHI hero images are used in the homepage reel.

## Hero + ticket (dark sections)
- Default hero is `desk` (components/desi/HeroDesk.jsx): dark desk with laptop, phone (public/gamma/home-phone.png, original blue), notebook, chai, flip-able EBIXCash badge. Role pick lifts the matching object (fintech=laptop, enterprise=notebook, operations=badge, mobile=phone). Older heroes still reachable via `Opening variant="board|canvas|map"`.
- Dark is scoped to `.opening.is-night` and `.tkt` (components/desi/QuickFacts.jsx = the platform ticket). Everything else stays light.
- Credentials marquee uses pre-processed dark logos in public/logos/m/ with per-logo heights in content/site.js (`h`).
- Work hover preview is a monitor (`.mon-*` in globals.css).
- "AD-2026" and the barcodes are decorative; the badge face is an emoji.

## Journey ticket (Yavatmal → Mumbai)
`components/desi/JourneyTicket.jsx` is the Journey section heading itself (h2 "From the Cotton City / to Mumbai fintech."), set as a compact railway ticket on the LEFT of `.journey-head`, beside the yellow EBIXCASH board (untouched). shaded SVG cotton boll (Yavatmal) and cartoon vada pav (Mumbai; Gateway of India rejected, read as a dargah) joined by one continuous track with a small muted steam train (owner: keep the train modest, smaller than the icons), "Boarded" stamp, dashed perforations with half-circle ticket cut-outs at the edges, footer row with "Fare · Paid in learning" as a highlighted pill. Styles: `.jt*` at the end of globals.css. Facts only. Pending: Samarth/Saksham YouTube proof-of-work links (titles not yet fetched).

## Proof-of-work videos
`components/ProofVideo.jsx`: pill chip, hover/focus shows the YouTube thumbnail (i.ytimg.com/vi/<id>/hqdefault.jpg), click plays in a lightbox (youtube-nocookie embed) with "Open on YouTube". Used in the SAKSHAM case ("My part" chapter, block `{type:'video'}` in content/work.js, id z1P204ZJZNs) and the Samarth archive row (`video` field in ARCHIVE, id h5Xekw8Yl8s). Owner gave two links without saying which is which; mapping assumed in the order he named them (Samarth first, SAKSHAM second). Swap the two ids if wrong.

## Hero (merged 2026-11-26, approved as a prototype first)
- Headline is a fill-in blank: `components/desi/HeroHeadline.jsx`. Words come from the site's own copy (people, relationship managers, HNI clients, banks, investors, borrowers, field agents, field teams, merchants, job seekers), each with its own colour. Idle: one pass through the list, then rests on "people". Hover a chip = preview, pick = locked. Full sentence is in the markup (`.sr-only`) for SEO/AEO.
- Desk: `components/desi/HeroDesk.jsx` (markup) + `components/desi/deskEngine.js` (drag, tap-to-flip screens, per-role layouts, showreel for "Just looking", scroll drift). Screens are in `public/hero/`. Per-role screens and notebook lines are in deskEngine.js (LAYOUT, POOLS, NOTES, REEL); every screen is real work, keep it true.
- Header line is "Senior Product Designer · designing in Mumbai" (no years). Owner confirmed Senior Product Designer is his EBIXCash title (Dec 23, 2026); earlier roles keep their own titles. "4 years" (owner, Dec 2026) stays only on the back of the ID badge and in the quick facts, SEO text and link previews.
- Chat pill and chip hover use dark text on orange (white failed contrast). Chai is now a kettle pour (2.7 s).
- Images must not be draggable inside the desk or the browser cancels our drag (handled by a dragstart guard).

## Senior pass (Dec 2026)
- Main work list is five projects: MoneyWare One, LAS, ARC, INDHI, TruMac (`DEFAULT_ORDER` in lib/roles.js). SAKSHAM and Secure Debt are `MORE_WORK`: shown as a small "More shipped work" row under the list (WorkIndex.jsx); their pages stay live. Never call that row the archive.
- Case-study counter and "Next project" loop over the five main projects only (CaseStudy.jsx).
- Homepage before/after (Proof.jsx) has `PRINCIPLES`: each fix tied to a Nielsen heuristic.
- Method (content/site.js `METHOD`) is written as "the only designer": six stages, each backed by a case study.
- Every main case study has "Key decisions" (decision, why, trade-off, principle) and "Interview stories" (question → the part that answers it). Shared components in components/Decisions.jsx; block types `decisions` and `ask` in work.js; MoneyWare One and LAS use them as chapters 07–08 and 08–09. Trade-off lines must stay true; the owner checks them.
- Logos and all other homepage sections untouched in this pass.

## Visual pass (Dec 2026, second round)
- ARC is five chapters (~2 min): The problem → The loop → In the product (tabs + phones) → Key decisions → Interview stories.
- "Key decisions" are pinned on real screens (components/Decisions.jsx `Decisions`): each item has `shot: { src, kind: 'browser'|'phone', x, y }` (pin in % of the image) or `shot: { note: [...] }` when no screen fits. Only existing screenshots are used.
- "What's true today" (`TrueToday`): big-type outcomes from facts already on the site; `truth` on a work.js entry, a chapter on MoneyWare One and LAS. Never add a number the owner hasn't confirmed.
- Tooltips for Indian and finance terms: list in content/glossary.js, rendered by `Glossed`/`Term` (components/Term.jsx) in case-study body text, steps, hard rows, decisions, interview answers and screen captions.
- Speed: hero headline uses a CSS rise (`.hl-rise`) instead of a JS fade; Compare and Laptop images lazy-load; 36 PNGs losslessly recompressed (pixel-identical). Mobile Lighthouse: home 63 → 79, ARC 75 → 89.
- Method side is slightly smaller (`.method-h`). The tools list is now an interactive toolkit (components/ToolBox.jsx): tap or lift the lid, tools spring out, drag them (they snap back), tap one for its `use` line (content/site.js TOOLS), mark "I use it too" for a shared-tools count; the line adapts to the visitor's role.
- Journey: the ticket sits close to the EBIXCASH board (`.journey-head` gap); the train runs Yavatmal → Mumbai on a CSS loop (`jt-run`), off with reduced motion.

## Hero right side: "every dot is a real pixel" (Dec 2026, approved as a preview first)
- Default hero (`Opening variant="desk"`) now renders `components/desi/HeroSystem.jsx` + `components/desi/systemEngine.js` (WebGL2). The old desk is still reachable as `variant="desk-classic"`.
- Real screens in `public/hero/sys/` (from the case-study images), three per project, layered in depth (`SCENES` in systemEngine.js: x/y/w as shares of the scene box, z in px). Keep every screen real.
- Dots swarm in and rebuild into the role's lead project (role.order[0]); hovering a chip previews it; "Just looking" runs a 5.6 s reel. Hover a screen = 220% lens on the sharp texture; drag = 3D turn; click = ripple; on touch a tap drops the lens.
- Loose dots take the headline blank's colour: HeroHeadline dispatches `hl-word` with the colour.
- Reduced motion or no WebGL2: plain crossfade of the composed screens. Styles: `.sy-*` at the end of globals.css.
