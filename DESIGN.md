# Stock'dHaus design system

The members' provisions house for Southeast home cooks. This file is the source of truth for how every page looks and reads. The same values live as CSS variables at the top of `assets/css/site.css`; pages use the variable names, never raw values.

Status: draft for Lindsey's approval. Type is a proposal; a logo designer will finalize the mark and may change the faces.

---

## Direction: "The provisions ledger"

Evening at the long table, written down like a good purveyor's ledger. Dark, warm surfaces (Hearth black) carry the photography and the mood. Cream "paper" sections carry the facts: the label, the grading chart, the membership math, the guarantee. Thin ruled lines separate rows the way a menu or a butcher's ledger does. Layouts are left-aligned and asymmetric, never a stack of centered blocks.

The signature element is **the papers**: every cut shows its bloodline, score and origin in the same ruled format, from the product card to the label page to the box insert.

### Why these references

The UXKIN library wasn't connected for this pass, so I studied the live sites directly (fetched December 2026: their markup, fonts, colors and page order). The direction comes from what each does well that a member-led meat shop needs. It doesn't copy any one look.

| Reference | What we took | What we left |
| --- | --- | --- |
| **Blackberry Farm Shop** (blackberryfarmshop.com) | Shopping by occasion ("Hosting & Housewarming", seasonal) next to shopping by product; an old-style serif (Sorts Mill Goudy) over a plain sans (Lato) for warmth without fuss; a quiet, earthy accent (#756C55) used sparingly. | The white, catalog-wide layout and the lifestyle-store breadth. |
| **Snake River Farms** (snakeriverfarms.com) | A grading chart on the product page itself, beside the grade selector; the guarantee and shipping terms stated in the header bar, not hidden. | Sale/compare-at pricing, "$25 off" signup offers, Roboto everywhere, reviews-count hero. |
| **Thrive Market membership** (thrivemarket.com/membership) | Membership explained in three steps, and the promise that savings make back the fee, shown as plain arithmetic; a comparison table rather than feature cards. A serif display (DM Serif Display) over a sans (Work Sans). | Averaged savings claims, and the join button with no renewal terms near it. We put the auto-renew terms right next to the button. |
| **Garden & Gun** (gardenandgun.com) | Southern editorial pacing: long-form headlines, story-first sections, events treated as part of the brand (our Gatherings). | Magazine ad slots and the dense section grid. |

White Oak Pastures (whiteoakpastures.com) was also reviewed: useful for how a Southeast producer tells a land-and-people story and states shipping thresholds plainly; we did not take its look.

What none of them do, and we do: member price next to list price on every product, one grading chart used everywhere, a ZIP check with ship days before checkout, and a written arrival guarantee.

---

## Color

Dark-led. The family colors (shared with WC Wagyu and Stock'd Up) plus one Stock'dHaus accent, Cognac. No red, oxblood or green as brand colors; the two status colors below are for form feedback only.

| Token | Value | Role |
| --- | --- | --- |
| `--hearth` | `#100E0D` | Page background (dark-led). Text color on light surfaces. |
| `--hearth-2` | `#1A1715` | Raised dark surface: cards, header when scrolled, drawers. |
| `--hearth-3` | `#24201D` | Inputs and hover fills on dark. |
| `--rule-dark` | `#3A342E` | Ruled lines and borders on dark. Decorative only, never text. |
| `--ivory` | `#F4F0E8` | Primary text on dark. The label/tag paper. |
| `--cream` | `#EDE8DC` | Light "paper" sections: the label, membership math, guarantee, FAQ. |
| `--rule-light` | `#CFC6B6` | Ruled lines on cream and ivory. |
| `--muted` | `#B8AFA3` | Secondary text on dark (8.9:1 on hearth). |
| `--ink-muted` | `#5C534A` | Secondary text on cream (6.2:1). |
| `--gold` | `#E0A654` | Primary action on dark: button fill (hearth text, 8.9:1), links, score marks, focus ring. **Never text on cream, ivory or cognac** (fails contrast). |
| `--cognac` | `#8A5A35` | Stock'dHaus accent. Membership surfaces: the Table tier column, member-price chips, the member band. Always with ivory text on it (5.1:1). |
| `--cognac-deep` | `#6E4527` | Links and small accent text on cream (6.8:1). |
| `--ok` | `#A9BE95` | Form success on dark only (ZIP in range). |
| `--warn` | `#E9A487` | Form error on dark only. |

Contrast checked: ivory on hearth 16.9:1, muted on hearth 8.9:1, hearth on cream 15.8:1, ink-muted on cream 6.2:1, ivory on cognac 5.1:1, cognac-deep on cream 6.8:1. Gold on cognac (2.7:1) and hearth on cognac (3.3:1) are not allowed.

Proportions on a page: roughly 70% hearth, 20% cream, 10% cognac and gold together. Gold is a thread, not a fill: the primary button, links, the score bar.

## Typography

Two Google families, chosen to be warmer and less common than the Fraunces + DM Sans placeholders:

- **Brygada 1918** (display and headings; 500, 600, and 500 italic). A revived early-20th-century book face. It has the warmth of an old-style serif and a slightly rough, cut-by-hand quality that suits a purveyor. It is rare on the web, so it doesn't read as a template.
- **Schibsted Grotesk** (body, UI, numbers; 400, 500, 700). A newspaper grotesk: sturdy, plain, very legible at 16–17px, with good tabular figures for prices and scores.

Fallbacks: `Georgia, serif` and `system-ui, sans-serif`.

| Token | Size (mobile → desktop) | Line height | Use |
| --- | --- | --- | --- |
| `--fs-display` | 40 → 72px | 1.04 | Home hero only. Brygada 500. |
| `--fs-h1` | 34 → 54px | 1.08 | Page titles. Brygada 500. |
| `--fs-h2` | 28 → 40px | 1.14 | Section heads. Brygada 500. |
| `--fs-h3` | 21 → 24px | 1.3 | Card and row titles. Brygada 600. |
| `--fs-lede` | 19 → 21px | 1.55 | Intro paragraphs. Schibsted 400. |
| `--fs-body` | 17px | 1.65 | Body. Schibsted 400. |
| `--fs-small` | 15px | 1.5 | Captions, fine print. |
| `--fs-tag` | 12.5px | 1.3 | Data labels on the papers only: 700, uppercase, +0.08em tracking. |

Rules: headlines are sentences, with a period when they are statements. Italic Brygada is for one short aside per page at most. Body lines run 60–72 characters (`--measure: 66ch`). Prices and scores use `font-variant-numeric: tabular-nums`. No all-caps eyebrow over every heading; small caps labels appear only on data.

## Spacing and layout

8-based scale: `--s1` 4px, `--s2` 8px, `--s3` 12px, `--s4` 16px, `--s5` 24px, `--s6` 32px, `--s7` 48px, `--s8` 64px, `--s9` 96px, `--s10` 128px.

- Section padding: `clamp(64px, 9vw, 128px)` top and bottom.
- Content width: `--wrap: 1180px`, gutters `clamp(20px, 4vw, 40px)`.
- Grid: 12 columns on desktop. Default splits are asymmetric (7/5, 8/4), not halves.
- Mobile first: single column under 760px; the buy box, ZIP check and price pair come before long copy on phones.
- Rows of information are separated by 1px rules, not boxed cards.

## Shape and depth

- Radius: `--r-1: 2px` for buttons, inputs, chips and the tag; `0` for photographs; `--r-pill: 999px` only for the cart count.
- One shadow, for overlays (cart drawer, search): `--shadow-overlay: 0 24px 60px rgba(0,0,0,.45)`. Nothing else floats.
- The tag has a small punched hole (a 10px circle cut-out) at its top-left. That is the only ornament.

## Components

- **Buttons.** Primary: gold fill, hearth text, 2px radius, 48px tall, 500 weight. On cream, primary is hearth fill with ivory text. Secondary: 1px ivory (or hearth on light) outline. Quiet: underlined text link with an arrow only when it leaves the page. Hover darkens the fill 8%; focus is a 2px gold ring offset 3px (on light, cognac-deep ring); disabled is 45% opacity and no pointer.
- **Links.** Gold on dark, cognac-deep on cream, always underlined in body copy (1px, offset 3px).
- **Inputs.** 48px tall, 2px radius, 1px rule border, hearth-3 fill on dark / ivory fill on cream; the label sits above the field, never only a placeholder.
- **The papers (tag).** Ivory paper, hearth text, ruled rows: Cut, Brand and tier, Bloodline, Marble score, Origin, Days on grain, Weight, Serves. Missing data shows `[placeholder]`, never a guess. Compact form on product cards: one ruled line, for example `Gold · 93%+ · MS6–9+ · Australia`.
- **Grading chart.** One chart, rendered from one data source (`SH.grading` in `catalog.js`), used identically on Home, The Label and every WC Wagyu product page: tiers as rows, the AUS-MEAT 0–9+ scale as columns, each tier's range drawn as a gold bar.
- **Price pair.** List price and member price side by side, same size, never a strikethrough: `List $89.00 · Table member $75.65`. The member price sits on a cognac chip. The product page shows all three tiers.
- **ZIP check.** One field and a button. The answer states the ship days (Mon–Wed from Atlanta) and the next ship date. It appears on Home, product pages, the cart and Shipping, not at checkout.
- **Guarantee line.** "Arrives frozen or partially frozen, or we replace it." Set in Brygada italic with a thin gold rule above it, used word for word everywhere.
- **Tier table.** Porch, Table, Hearth as columns; benefits as ruled rows. Table is the cognac column, marked "Most popular". Renewal terms sit directly under the join buttons.
- **Product card.** Photo (4:3, no radius), papers line, name in Brygada, weight and serves, price pair, one action.
- **Navigation.** Text wordmark left ("Stock'dHaus" in Brygada 600; the apostrophe and "Haus" in gold), five links (Shop, Membership, The Table, Gatherings, Gifting), then search, account, cart. Mobile: a full-height menu panel. No mega-menu.
- **Footer.** Hearth; four short columns; the guarantee line; the brand family line ("A Stock'd Up Brands house. Sister to WC Wagyu.").

## Imagery

- Real photographs only, from the January shoot. Until then, use the existing site photos, or a neutral placeholder: a hearth or cream frame with a one-line caption saying what the shot will be (for example "[Photo: long table at dusk, under old oaks]").
- The cook and the cut are the heroes. Candid, never posed to camera. Long tables at dusk going into candlelight; several generations; pines, porches, old oaks.
- Warm, low light; true color on the meat. No heavy filters, no gold-leaf effects, no smoke-and-flames clichés as heroes.
- Never: cowboy or Western imagery, ranch gates, hats and horses; rustic kitsch (mason-jar signage, chalkboard fonts); AI-generated product photos of cuts; anything that suggests the beef is raised in the U.S.
- Icons: a single 1.5px-stroke line set, drawn inline (search, account, cart, close, arrow). No emoji anywhere.

## Voice

Plain, specific, a little dry. Short sentences. The facts do the selling.

- Do: "Set the table. We've got the rest." · "Every cut carries its papers: bloodline, score, origin." · "Members pay $75.65. Everyone else pays $89."
- Don't: hype ("elevate", "unparalleled", "world's best"), "% OFF!" headlines, exclamation marks, emoji, health or wellness claims, "best wagyu in the world", anything implying U.S.-raised beef, the abbreviation for a certain branded Angus program, or other companies' trademarked program wording.
- Unknown facts are written as `[placeholder: what's needed]` so they are easy to find and impossible to ship by accident.

## What makes this not look generated

No centered hero over a gradient; no three identical feature cards with icons; no eyebrow label over every heading; no gradient text, glassmorphism or glow; no stock "smiling family" photos. Ruled rows, real numbers, asymmetric layouts and a single signature component (the papers) carry the design.
