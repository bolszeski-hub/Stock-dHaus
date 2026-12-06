# Stock'dHaus design system: "Set a place", hospitality edition

The site is built around people, not products. Somebody should land on it and think of their own table and the people around it. The beef is how that evening happens, so it comes second.

The colors come from the Stock'dHaus brand deck. The presentation borrows from four hospitality brands Lindsey pointed to:
- **Blackberry Farm:** barn dinners, and a place-led brand that extends into a shop.
- **White Oak Pastures:** provenance and a plain-spoken, farm-to-door voice.
- **Outstanding in the Field:** the long-table format.
- **Serenbe:** chef's-table community dinners.

What we took from them, and what we didn't, is listed under **References** below. The site doesn't copy any of them, and it doesn't borrow from the Stock'd Up or WC Wagyu sites.

## The idea in one line

**Cook for your people.** Every page answers two questions: *who are you cooking for?* and *what will make that easier?* People come first and product second. The membership fees appear on the Membership page and nowhere else.

## References

| From | What we took | What we left |
|---|---|---|
| Blackberry Farm | Thin capital headlines with small italic joining words. Tiny spaced capital labels. Square outlined buttons. Photo collages with a thin frame. A dark footer with a big spaced wordmark. The shop as "bring the evening home." | The resort and luxury register. |
| Outstanding in the Field | A full-bleed long table as the hero. Staggered photo collages. Events listed by date, place and seats. | Their wording ("the table arrives…") and their script logo. |
| Serenbe | Centered wordmark with the menu underneath. A panel laid over the edge of a photo. Event pages that read like a ticket: date, time, seats, one button. | The wellness positioning. We make no health or wellness claims. |
| White Oak Pastures | Photo tiles with a small black label. A plain FAQ voice for shipping. Provenance said once, simply. | Farm and pasture imagery. Our beef isn't raised on a farm we can show, and WC Wagyu is Australian. **For us, the place is the table, not a farm.** |

## What this is not

- **Not a price sheet.**
  - No savings arithmetic, no "members pay $X" next to list price, no calculators.
  - Products show one price and a quiet line saying members save.
- **Not an AI template.**
  - Labels, collages and frames vary from section to section, so no layout repeats.
  - No three identical icon cards.
- **Nothing on this list:**
  - Western, cowboy, ranch or pasture imagery; rustic kitsch; gold-leaf flash;
  - health or wellness claims;
  - "% OFF" heroes, hype or emoji;
  - anything implying US-raised beef.
- **No generated images of cuts.** Until the January shoot, cuts appear as their *label* (see Label card below), not as a photo.

## Color

The deck's family colors, with no red and no green. Pages are cream; sections alternate with bone and with solid dark bands in black, dark brown and cognac. Gold is the one bright accent, and it only appears on dark.

| Token | Hex | Role |
|---|---|---|
| `--linen` (`--paper` is the same value) | `#F4F0E8` | Default page. Text on dark bands. |
| `--bone` | `#EDE8DC` | Alternate light band (`.band--bone`); light panels, label bands, the cart footer, placeholder photo blocks. |
| `--ink` | `#100E0D` | Headings. Primary buttons. Black tier labels. Solid black bands (`.band--ink`) and the announce bar. |
| `--text` | `#3A342E` | Body copy on light. |
| `--pine` | `#2A2420` | Dark brown. Footer, the join band, the membership and "Host your own" panels, the Shop opener, the product "for the table" band. |
| `--ember` | `#8A5A35` | Cognac. Small capital labels and link underlines on light; the Gold tier band; the prompt-card block; the guarantee callout; season tags; the "Our pick" flag; selected states; focus ring on light. |
| `--ember-lt` | `#E0A654` | Gold. Italic words in headlines on dark bands and photos ("Gather *well*"), labels on dark, "Haus" in the wordmark on dark. Never on linen or bone. |
| `--muted` | `#5E554A` | Secondary text on light. |
| `--muted-dk` | `#C9C1B6` | Secondary text on dark. |
| `--rule` | `#D9CFBF` | Decorative hairlines only. |
| `--field` | `#857867` | Borders on fields, chips and other controls, at 3:1 or better. |
| `--candle` | `#F3DDB3` | The prompt card's stock; placeholder highlights; focus ring on dark. |

**Where the dark bands go:**
- Home: "What a good night looks like" is black; Room for One More is a photo under a cognac tint; the membership panel is dark brown.
- Gatherings: "Find your seat" is black; "Host your own" is a dark-brown panel.
- Shop: the opener's text panel is dark brown.
- Product: "It comes with something to talk about" is dark brown.
- The Table: the Host Kits band is cognac.
- Shipping: the guarantee is a cognac callout.
- Every page ends with the "Gather *well*" photo band and the dark-brown footer.

**Contrast** (WCAG ratios, computed):
- ink on linen: 16.9:1
- text on linen: 10.8:1; on bone: 10.0:1
- muted on linen: 6.4:1; on bone: 6.0:1
- ember on linen: 5.1:1; on bone: 4.8:1
- linen on ink: 16.9:1; on pine: 13.5:1; on ember: 5.1:1
- muted-dk on ink: 10.8:1; on pine: 8.6:1
- ember-lt on ink: 8.9:1; on pine: 7.1:1
- ink on candle: 14.5:1
- field on linen: 3.8:1; on bone: 3.5:1

**Banned pairings:**
- ember-lt on linen or bone (1.9:1);
- ember-lt on ember (2.7:1), so text on cognac is linen;
- ember or candle text on each other (4.4:1);
- rule for any control border (1.5:1), so use field.

## Type

- **Cormorant** for display and headings: a fine, high-contrast serif in the Blackberry Farm register. Use weights 300–600, with italics.
  - **Capitals style** (`.caps`): light capitals with small lowercase italic joining words, e.g. "COOK *for* YOUR PEOPLE". It's for heroes and the main section titles.
  - **Mixed case** (Serenbe and Outstanding in the Field style) for page openers, card titles and statements.
- **DM Sans** for body, UI, numbers and the small spaced capital labels.
- This replaces Fraunces from the deck. The deck can follow, or the logo designer can choose a final pair.

| Style | Size | Notes |
|---|---|---|
| Hero H1 (`.caps`) | clamp(42px, 7vw, 104px) / 0.96 | Cormorant 300, capitals, +0.015em. Italic joining words at 400. |
| H1 | clamp(42px, 5.8vw, 82px) / 1.0 | Cormorant 400, mixed case. |
| H2 | clamp(34px, 4vw, 58px) / 1.04 | Mixed case, or capitals with `.caps`. |
| H3 | 25–30px / 1.15 | Cormorant 500. |
| Lede | clamp(22px, 2.1vw, 27px) / 1.4 | Cormorant 400. |
| Statement | clamp(30px, 3.4vw, 48px) / 1.18 | Cormorant 400, with an italic close. |
| Label (`.eyebrow`) | 12px / 700 / +0.18em | DM Sans capitals in ember on light, gold on dark bands and photos. One per section, above the title. |
| Body | 16.5px (phone) to 17px / 1.7 | DM Sans 400 in `--text`. |
| Buttons and text links | 12.5px / 700 / +0.16em | DM Sans capitals. |
| Fine | 14px | Terms, credits, placeholders. |

## Space, shape, motion

- **Width and spacing:** 1280px max content width. Side padding is clamp(20px, 5vw, 64px). Bands have clamp(80px, 11vw, 160px) of vertical padding, generous like the references.
- **Shape:** square throughout.
  - Photos, cards, fields and buttons have a 0 radius.
  - The prompt card is the one exception, at 3px, because it's a physical card.
- **Buttons:** 50px tall, uppercase labels.
  - Primary is solid ink.
  - Secondary is a 1px outline.
  - On photos, the outline is white.
  - Text links are spaced capitals with a 1px ember underline.
- **Shadow:** one soft shadow, for the prompt card and overlays.
- **Motion:** slow rises (800ms, ease-out) as sections enter. Nothing moves when `prefers-reduced-motion` is set.

## Photography

- **People and tables, not product.**
  - Long tables outdoors and in, hands passing plates, the person at the grill, the kitchen that fills up anyway, string lights after dark.
  - No farm or pasture landscapes, because they would suggest the beef is raised here.
- **Stand-ins:** until the January shoot, the site uses **free-license stock photos from Unsplash** (Unsplash License). Every one carries a small "Stand-in photo" credit naming the photographer. The full list is in `images/people/CREDITS.md`.
- **Treatment:**
  - warm and natural;
  - full-bleed with a soft center scrim when words sit on a photo;
  - a crop that keeps faces and hands.
- **January shoot list (hero-level):**
  - a long table outdoors at golden hour;
  - the host at the grill;
  - a crowded kitchen;
  - a toast;
  - the Table Book on a counter;
  - a box on a doorstep, with no branding other than ours.
- **Cuts:** cuts are never shown with a stock or generated photo. They appear as their label until real product photography exists.

## Signature components

1. **Full-bleed hero.** One photo edge to edge, with the header laid over it. A centered small label, then a capitals headline, one line of lede, a white outline button and a text link.
2. **Collage.** Three photos staggered: one tall, one square set lower, one landscape. Used for the opening statement on Home and for how an evening goes on Gatherings.
3. **What a good night looks like.** Five moments from an evening, each a portrait photo with a title and a sentence. No days and no clock times: Lindsey asked that a schedule not be a focus.
   - On desktop, every other one sits lower.
   - On phones, they scroll sideways.
4. **The frame.** A thin ruled box with the object breaking out of its left edge. Here the object is the prompt card on a bone block, in the place of Blackberry Farm's book photo.
5. **The prompt card.** Candle stock, tilted, with an ember rule. The front has a question; a button turns it over to show the method.
6. **Photo band.** A full-bleed photo under a 56% scrim, with centered words. Used for Room for One More and for the Thursday note at the top of every footer.
7. **Season tiles.** Photo tiles with a label time, a title, a line and a small black label ("Shop the table"). The whole tile is the link.
8. **Overlap.** A dark-brown panel laid over the edge of a photo, for the membership invitation and "Host your own."
9. **Events.** Gatherings listed like tickets: photo, date, title, place, who's cooking, seats, one button.
10. **Label card** (the product card). A cut shown as its label:
    - a tier band (Black is ink with an ember-lt rule, Gold is cognac, White is bone);
    - the cut name in Cormorant;
    - the papers in one line;
    - one price.
11. **The extra place.** The SVG table with one more place set, on The Table page.

## Components

- **Header.**
  - Linen. On pages that open with a full-bleed photo, it's transparent over the photo until you scroll.
  - On desktop, search sits left, the wordmark is centered in spaced Cormorant capitals, and account and cart sit right. The menu runs centered underneath in small capitals.
  - On phones: Menu and search, then the wordmark, then the cart. The full-screen menu is linen.
- **Announce bar.** Black, in small capitals with a gold link: "Ships Monday to Wednesday from Atlanta. Arrives frozen or partially frozen, or we replace it." Shorter on phones.
- **Footer.**
  - It opens with the Thursday note as a photo band ("GATHER *well*").
  - Then come the pine columns, a large spaced wordmark, and the legal line.
- **Forms.**
  - 50px square fields on white with a field-color border and a 2px cognac focus ring.
  - The join form keeps the auto-renew terms directly above a separate consent box.
- **Shipping page.** One narrow column in a plain FAQ voice, after White Oak Pastures, with the guarantee in a cognac callout.
- **Accordions.** Native `details`, with a Cormorant summary and a plus that turns.
- **Cart drawer.** One subtotal, ship day, ZIP check, gift note, and the guarantee. Members' savings are applied at checkout and not itemized in the cart.
- **Photo credits.** Plain text ("Stand-in photo: Name / Unsplash"), not links, so they don't add tab stops. The footer links the full list.
- **Placeholders.** `[placeholder: …]` in italic on a candle highlight, so every gap is visible in review.

## Voice

The voice is warm and plain: a good host, not a salesperson. Short sentences, specific details, and second person.

From the deck:
- "Feeds six if you're generous, four if you're honest."
- "Cook it like this. Rest it longer than you think."
- "Gather well."
- "Cook for your people."
- "The barn is where it's eaten, not where it's raised."
