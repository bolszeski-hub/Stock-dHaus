# Stock'dHaus design system: "Set a place"

This replaces the earlier "provisions ledger" direction, which read as a price list. The new site is built around people, not products. Somebody should land on it and think of their own table and the people around it. The beef is how that evening happens, so it comes second.

The colors and the feel come from the Stock'dHaus brand deck: linen pages, ink evenings, cognac warmth, Fraunces headlines. The site is its own thing. It doesn't borrow from the Stock'd Up or WC Wagyu sites.

## The idea in one line

**Cook for your people.** Every page answers two questions: *who are you cooking for?* and *what will make that easier?* People come first and product second. The membership fees appear on the Membership page and nowhere else.

## What this is not

- **Not a price sheet.**
  - No savings arithmetic, no "members pay $X" next to list price, no calculators.
  - Products show one price and a quiet line saying members save.
- **Not an AI template.** These are banned:
  - uppercase eyebrow labels over every heading;
  - three identical icon cards;
  - centered heading, then subtext, then a grid, repeated down the page.
- **Nothing on this list:**
  - Western, cowboy or ranch imagery; rustic kitsch; gold-leaf flash;
  - health or wellness claims;
  - "% OFF" heroes, hype or emoji;
  - anything implying US-raised beef.
- **No generated images of cuts.** Until the January shoot, cuts appear as their *label* (see Label card below), not as a photo.

## Color

The core is the deck's family colors. I added three: candle, sage and clay.

| Token | Hex | Role |
|---|---|---|
| `--linen` | `#F4F0E8` | Default page. Paper, napkins, afternoon light. |
| `--bone` | `#EDE8DC` | Quiet alternate band; form surfaces on linen. |
| `--ink` | `#100E0D` | Text on light. The "evening" bands. |
| `--pine` | `#2A2420` | Deep brown-black band for membership and footer. Softer than ink. |
| `--ember` | `#8A5A35` | Cognac. Links and accents on light; a full band for Room for One More (linen text on it). |
| `--ember-lt` | `#E0A654` | Candlelight accent on dark only: links, times, rules. Never on linen (fails contrast). |
| `--muted` | `#5E554A` | Secondary text on light. |
| `--muted-dk` | `#C9C1B6` | Secondary text on dark. |
| `--rule` | `#CDBFAA` | Hairlines on light. |
| `--candle` *(new)* | `#F3DDB3` | The prompt card's stock and warm highlights. |
| `--sage` *(new)* | `#4F5944` | Herb green for the seasonal band (First Fire, Long Table). Linen text on it. |
| `--clay` *(new)* | `#A2492B` | Used sparingly: the "one more" place setting and the focus ring on light. |

**Contrast** (WCAG ratios, computed):
- ink on linen: 16.9:1
- muted on linen: 6.4:1
- muted on bone: 6.0:1
- ember on linen: 5.1:1
- ember on bone: 4.8:1
- linen on ember: 5.1:1
- linen on sage: 6.5:1
- candle on sage: 5.6:1
- ember-lt on ink: 8.9:1
- ember-lt on pine: 7.1:1
- muted-dk on ink: 10.8:1
- clay on linen: 5.2:1
- ink on candle: 14.5:1
- muted on candle: 5.5:1

**Banned pairings:**
- ember-lt on linen (1.9:1);
- ember on candle (4.4:1), so the prompt card uses ink and muted only;
- ember-lt on sage (3.4:1), so use candle there;
- muted-dk on sage (4.1:1);
- ember on ember-lt (2.7:1).

## Type

- **Fraunces** for display and headings. Variable; use `SOFT 100` and optical size, weight 300–500, and italic for the human moments (times of day, names, the prompt card). Large, light and tightly leaded.
- **DM Sans** for body, UI and numbers. 17–18px body, 1.6 line height.
- These are the deck's typefaces, kept so the site and deck feel like one house. The logo designer may still change them.

| Style | Size | Notes |
|---|---|---|
| Display | clamp(52px, 9vw, 128px) / 0.95 | Fraunces 340, SOFT 100, −0.02em. Hero and closing only. |
| H1 | clamp(42px, 6vw, 84px) / 1.0 | Page openers. |
| H2 | clamp(32px, 4vw, 54px) / 1.05 | Section heads. |
| H3 | 24–28px / 1.2 | Fraunces 420. |
| Lede | clamp(20px, 2vw, 25px) / 1.45 | Fraunces 340, for the opening paragraph of a section. |
| Kicker | 17–19px | **Fraunces italic in ember**, sentence case ("Sunday, 3:30 p.m."). This replaces uppercase eyebrows. |
| Body | 17px (phone) to 18px | DM Sans 400. |
| Fine | 14px | Terms, credits, placeholders. |

## Space, shape, motion

- **Width and spacing:** 1240px max content width. Side padding is clamp(20px, 5vw, 56px). Bands have clamp(72px, 10vw, 144px) of vertical padding.
- **Layouts are editorial and asymmetric:**
  - photos bleed to the edge;
  - text sits off-center;
  - captions hang under photos like a magazine.
- **Shape:**
  - Photos have a 4px radius.
  - Buttons are pills, 999px and 52px tall, as in the deck.
  - Cards have a 6px radius.
  - There's one soft shadow, used for the prompt card and overlays.
- **Motion:** slow rises (600ms, ease-out) as sections enter. Nothing moves when `prefers-reduced-motion` is set.

## Photography

- **People, not product.** Long tables, hands passing plates, the person at the grill, the kitchen that fills up anyway.
- **Stand-ins:** until the January shoot, the site uses **free-license stock photos from Unsplash** (Unsplash License). Every one carries a small "Stand-in photo" credit naming the photographer. The full list is in `images/people/CREDITS.md`.
- **Treatment:**
  - warm and natural, never desaturated;
  - a dark scrim from the bottom-left when text sits on a photo;
  - a crop that keeps faces and hands.
- **Cuts:** cuts are never shown with a stock or generated photo. On the product card and product page they appear as their label until real product photography exists.

## Signature components

1. **The moments.** On Home, a Sunday told in times of day, from Thursday's note to the last story at the table.
   - Each moment pairs an italic time with one sentence and one photo.
   - The bands get darker as the evening goes: linen, then bone, then ink.
2. **The prompt card.** A physical-looking card on candle stock, tilted slightly, with an ember rule.
   - The front has a question for the table. The back has the cooking method in a line.
   - A button turns it over.
   - It appears on Home, The Table, product pages and Gatherings.
3. **The extra place.** A top-down table drawn in SVG: place settings in ink line, and one more in clay with a "+1". It's the mark for Room for One More.
4. **Label card** (the product card).
   - A cut is shown as its label: a colored band for its tier (Black is ink with an ember-lt rule, Gold is cognac/ember, White is bone), the cut name in Fraunces, the papers in one line, and one price.
   - "Members save" sits quietly beneath. There are no member prices.
5. **Seasons row.** Portrait photo cards for the rituals (Sunday Supper, First Fire, Long Table, Holiday Table) that scroll sideways on phones.

## Components

- **Header.** Linen, sticky and slim: the wordmark in Fraunces, five links, and search, account and cart icons. On phones, a full-screen ink menu.
- **Announce bar.** Ink. "Ships Monday to Wednesday from Atlanta. Arrives frozen or partially frozen, or we replace it." On phones it shortens to "Ships Mon–Wed from Atlanta. Arrives frozen, or we replace it." so it stays on two lines.
- **Buttons.**
  - Primary is an ink pill on light and a linen pill on dark.
  - Secondary is outlined.
  - Text links are underlined with an offset.
- **Forms.**
  - 52px fields on bone, a 1px rule border, and a 2px clay focus ring.
  - The join form keeps the auto-renew terms directly above a separate consent box.
- **Accordions.** Native `details`, with a Fraunces summary and a plus that turns.
- **Cart drawer.** One subtotal, ship day, ZIP check, gift note, and the guarantee. Members' savings are applied at checkout and not itemized in the cart.
- **Photo credits.** Plain text under each photo ("Stand-in photo: Name / Unsplash"), not links, so they don't add tab stops. The footer links the full list.
- **Placeholders.** `[placeholder: …]` in italic on a candle highlight, so every gap is visible in review.

## Voice

The voice is warm and plain: a good host, not a salesperson. Short sentences, specific details, and second person.

From the deck:
- "Feeds six if you're generous, four if you're honest."
- "Cook it like this. Rest it longer than you think."
- "Gather well."
- "Cook for your people."
- "The barn is where it's eaten, not where it's raised."
