// Stock'dHaus catalog, membership and store settings.
// PREVIEW DATA. Brands are real. WC Wagyu tiers, bloodlines, grain days and score ranges come from
// windycitywagyu.vercel.app. Product names for the other brands, sizes, list prices and shipping
// numbers are samples. Anything written "[placeholder: …]" is missing and must be supplied before launch.
window.SH = window.SH || {};

SH.settings = {
  freeShippingCents: 19900,          // free shipping at $199 [sample]
  flatShippingCents: 2995,           // flat rate under the threshold [sample]
  transit: 'Two-day shipping',
  // Launch service area, Southeast first. Confirmed by Lindsey; the order of expansion is not set.
  // No launch date is published: the shop opens when product is ready to sell.
  serviceStates: ['GA', 'AL', 'FL', 'SC', 'NC', 'TN']
};

// Membership. Working names, fees and discounts: NOT final, still being decided.
// Fees are shown on the Membership page only (and the join form, account and renewal terms).
SH.tiers = [
  { id: 'porch', name: 'Porch', feeCents: 7900, pct: 10, photo: 'porch-table', alt: 'Friends eating together at a long table on a screened porch',
    for: 'For the cook who has people over now and then.',
    perks: ['First word on limited cuts', 'A prompt card in every box, and a Pass It On card in your first', '[placeholder: the shipping benefit, still being decided]'] },
  { id: 'table', name: 'Table', feeCents: 19900, pct: 15, core: true, photo: 'long-table-indoor', alt: 'A long, crowded dinner table, everyone mid-conversation',
    for: 'For the house that does Sunday supper most weeks.',
    perks: ['Everything in Porch', 'Host Kits at your member price', '[placeholder: the Table-only benefit, still being decided]'] },
  { id: 'hearth', name: 'Hearth', feeCents: 49900, pct: 20, photo: 'pouring-wine', alt: 'Wine being poured along a long table set for a dinner',
    for: 'For the house everyone ends up at.',
    perks: ['Everything in Table', 'An allocation of WC Wagyu Black each year, from the ribeye, striploin, tenderloin and tomahawk [placeholder: how many]', 'A named person at the house who knows your table'] }
];
SH.tier = function (id) { return SH.tiers.find(function (t) { return t.id === id; }); };
SH.coreTier = function () { return SH.tiers.find(function (t) { return t.core; }); };

// One grading chart, used identically everywhere (home, The Label, product pages).
// AUS-MEAT marble score columns: 0 to 9, then 9+.
SH.grading = {
  scale: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '9+'],
  system: 'AUS-MEAT marble score',
  tiers: [
    { tier: 'Black', bloodline: 'Fullblood, 100% wagyu', from: 8, to: 10, range: 'MS8 to MS9+', grain: '500+ days' },
    { tier: 'Gold', bloodline: 'Purebred, 93%+ wagyu', from: 6, to: 10, range: 'MS6 to MS9+', grain: '450 to 500+ days' },
    { tier: 'White', bloodline: 'F1 cross, about 50% wagyu', from: 4, to: 7, range: 'MS4 to MS7' }
  ],
  note: 'Each animal is graded on its own, so an exceptional Gold can reach MS9+. USDA and Australian grades are different systems, with no official conversion between them.'
};
SH.gradeFor = function (tier) { return SH.grading.tiers.find(function (g) { return g.tier === tier; }); };

SH.brands = [
  { id: 'wc-wagyu', name: 'WC Wagyu', line: 'Australian wagyu, graded by bloodline and marble score.', image: 'images/hero-ribeye.webp', site: 'https://windycitywagyu.vercel.app', origin: 'Australia',
    story: 'Australian wagyu bred from Japanese bloodlines, fed on grain for 450 days or more, and graded on Australia\'s official marbling scale. Every cut carries its tier (Black, Gold or White) and its marble score on the label.' },
  { id: 'joker-wagyu', name: 'Joker Wagyu', usExclusive: true, line: '[placeholder: one line about Joker Wagyu]' },
  { id: 'gambler-wagyu', name: 'Gambler Wagyu', usExclusive: true, line: '[placeholder: one line about Gambler Wagyu]' },
  { id: 'purely-meat-co', name: 'Purely Meat Co.', line: 'Prime beef. [placeholder: the rest of the line about Purely Meat Co.]' },
  { id: 'samuels-seafood-co', name: 'Samuels Seafood Co.', line: '[placeholder: one line about Samuels Seafood Co.]' }
];

// Shop by category. `line` and `label` are shown on the Home category tiles;
// everything outside wagyu is a placeholder until the product list is final.
SH.categories = [
  { id: 'wagyu', name: 'Wagyu', tone: 'ink', line: 'Australian wagyu steaks and roasts, graded by bloodline and marble score.', label: 'Bloodline and marble score' },
  { id: 'beef', name: 'Beef & burgers', tone: 'ember', line: 'Prime beef and ground wagyu to start. [placeholder: the full beef and burger list]', label: '[placeholder: what the label states]' },
  { id: 'seafood', name: 'Seafood', tone: 'pine', line: '[placeholder: seafood products, to be confirmed]', label: '[placeholder: what the label states]' },
  { id: 'kits', name: 'Host Kits & samplers', tone: 'paper', line: 'The cuts for a full table of six, eight or twelve, with the quantities worked out.', label: 'What\'s in the box, and how many it feeds' },
  { id: 'gifts', name: 'Gift cards', home: false }
];

// Shop by occasion: the table rituals. Sunday Supper is weekly; the other three are seasonal.
SH.occasions = [
  { id: 'sunday-supper', name: 'Sunday Supper', cadence: 'Every week', when: 'Every Sunday', photo: 'toast-warm', alt: 'A family raising their glasses over dinner at home', line: 'One good cut, cooked without hurry, on the day the week winds down.' },
  { id: 'first-fire', name: 'First Fire', cadence: 'Spring', when: 'Spring', photo: 'grill-friends', alt: 'Three friends cooking together at an outdoor grill', line: 'The first warm weekend, the grill comes out of the garage and the neighbors come over.' },
  { id: 'long-table', name: 'Long Table', cadence: 'Summer', when: 'Summer', photo: 'summer-friends', alt: 'Friends sharing plates of food outdoors on a summer afternoon', line: 'Pull every table into one. Eight, twelve, more. Outdoors if the weather lets you.' },
  { id: 'holiday-table', name: 'Holiday Table', cadence: 'Winter', when: 'Winter', photo: 'holiday-toast', alt: 'Glasses raised over a candlelit holiday table', line: 'The centerpiece cut, the good plates, and the people you came home for.' }
];

// type picks the cooking method on the product page: 'ground', 'steak' or 'seafood'. Wagyu steaks and seafood are
// worked out from the category, so only set it where the category isn't enough.
// price is the list price in cents. variants override price. memberEligible defaults to true.
// serves and weight marked [placeholder] where unconfirmed.
// Every WC Wagyu cut is sold at every marble score its tier covers (White MS4 to MS7, Gold MS6 to MS9+, Black MS8 to MS9+).
SH.products = [
  { id: 'wc-gold-ribeye', brand: 'wc-wagyu', category: 'wagyu', tier: 'Gold', cut: 'Ribeye', name: 'Gold Ribeye', size: '16 oz [placeholder: confirm]', serves: '[placeholder: serves]', price: 8900,
    image: 'images/cut-ribeye.webp', featured: 1, occasions: ['sunday-supper', 'first-fire'],
    variants: [{ label: 'MS6', price: 8900 }, { label: 'MS7', price: 9900 }, { label: 'MS8', price: 11500 }, { label: 'MS9', price: 12900 }, { label: 'MS9+', price: 14900 }],
    description: 'Purebred, 93%+ wagyu, fed on grain for 450 to 500+ days. The richest steak, where marbling shows best. Choose your marble score: the higher the score, the richer the steak.' },
  { id: 'wc-black-striploin', brand: 'wc-wagyu', category: 'wagyu', tier: 'Black', cut: 'Striploin (New York strip)', name: 'Black Striploin', size: '12 oz [placeholder: confirm]', serves: '[placeholder: serves]', price: 13900,
    image: 'images/cut-striploin.webp', featured: 2, occasions: ['first-fire', 'holiday-table'],
    variants: [{ label: 'MS8', price: 13900 }, { label: 'MS9', price: 15900 }, { label: 'MS9+', price: 17900 }],
    description: 'Fullblood, 100% wagyu, fed on grain for 500+ days. Also called the New York strip. Slice it thin, sear it briefly, and share it.' },
  { id: 'wc-gold-tenderloin', brand: 'wc-wagyu', category: 'wagyu', tier: 'Gold', cut: 'Tenderloin', name: 'Gold Tenderloin', size: '8 oz [placeholder: confirm]', serves: '[placeholder: serves]', price: 9500,
    image: 'images/cut-tenderloin.webp', featured: 4, occasions: ['holiday-table', 'sunday-supper'],
    variants: [{ label: 'MS6', price: 9500 }, { label: 'MS7', price: 10500 }, { label: 'MS8', price: 11900 }, { label: 'MS9', price: 13500 }, { label: 'MS9+', price: 15500 }],
    description: 'Purebred, 93%+ wagyu. The most tender cut, made richer by wagyu marbling.' },
  { id: 'wc-black-tomahawk', brand: 'wc-wagyu', category: 'wagyu', tier: 'Black', cut: 'Tomahawk (bone-in ribeye)', name: 'Black Tomahawk', size: '40 oz [placeholder: confirm]', serves: '[placeholder: serves]', price: 32900,
    image: 'images/cut-tomahawk.webp', featured: 3, occasions: ['long-table', 'holiday-table'],
    variants: [{ label: 'MS8', price: 32900 }, { label: 'MS9', price: 35900 }, { label: 'MS9+', price: 38900 }],
    description: 'Fullblood, 100% wagyu. A bone-in ribeye made for the center of the table.' },
  { id: 'wc-white-ribeye', brand: 'wc-wagyu', category: 'wagyu', tier: 'White', cut: 'Ribeye', name: 'White Ribeye', size: '16 oz [placeholder: confirm]', serves: '[placeholder: serves]', price: 5900,
    image: 'images/cut-ribeye.webp', featured: 5, occasions: ['sunday-supper', 'first-fire'],
    variants: [{ label: 'MS4', price: 5900 }, { label: 'MS5', price: 6500 }, { label: 'MS6', price: 6900 }, { label: 'MS7', price: 7500 }],
    description: 'F1 cross, about 50% wagyu. Wagyu marbling with a classic beefy flavor: your first taste of wagyu, and your new everyday steak.' },
  { id: 'wc-white-ground', brand: 'wc-wagyu', category: 'beef', type: 'ground', tier: 'White', cut: 'Ground', name: 'White Ground Wagyu', size: '1 lb [placeholder: confirm]', serves: '[placeholder: serves]', price: 1800,
    image: 'images/cut-ground.webp', occasions: ['first-fire', 'long-table'],
    description: 'Everyday wagyu, with richness in every bite. Made for burgers, meatballs and weeknight cooking.' },
  { id: 'wc-tier-sampler', brand: 'wc-wagyu', category: 'kits', cut: 'Ribeye, one from each tier', name: 'Black, Gold & White Sampler', size: '3 ribeyes [placeholder: confirm]', serves: '[placeholder: serves]', price: 24900,
    image: 'images/cuts-board.webp', featured: 6, occasions: ['first-fire'],
    description: 'One ribeye from each tier, side by side, so you can taste what bloodline and marble score really mean.' },

  // Host Kits: sized for a full table. Contents and prices are not set yet.
  { id: 'host-kit-6', brand: 'stockd-haus', category: 'kits', name: 'Host Kit: feeds 6', size: '[placeholder: contents]', serves: 'Feeds 6', price: null, kit: true,
    occasions: ['sunday-supper', 'long-table', 'holiday-table'], description: 'Everything for a table of six: the cuts, the papers for each, a cook\'s timeline, and a prompt card for the table. [placeholder: contents and price]' },
  { id: 'host-kit-8', brand: 'stockd-haus', category: 'kits', name: 'Host Kit: feeds 8', size: '[placeholder: contents]', serves: 'Feeds 8', price: null, kit: true,
    occasions: ['long-table', 'holiday-table'], description: 'Everything for a table of eight: the cuts, the papers for each, a cook\'s timeline, and a prompt card for the table. [placeholder: contents and price]' },
  { id: 'host-kit-12', brand: 'stockd-haus', category: 'kits', name: 'Host Kit: feeds 12', size: '[placeholder: contents]', serves: 'Feeds 12', price: null, kit: true,
    occasions: ['long-table', 'holiday-table'], description: 'The same kit, sized for twelve, for when the guest list grows. [placeholder: contents and price]' },

  // Other confirmed brands: product names are placeholders until the real list arrives
  { id: 'joker-ribeye', brand: 'joker-wagyu', category: 'wagyu', name: '[placeholder: Joker Wagyu product]', size: '[placeholder: size]', price: 7900, placeholder: true, occasions: ['first-fire'] },
  { id: 'joker-burgers', brand: 'joker-wagyu', category: 'beef', type: 'ground', name: '[placeholder: Joker Wagyu product]', size: '[placeholder: size]', price: 2400, placeholder: true, occasions: ['first-fire'] },
  { id: 'gambler-strip', brand: 'gambler-wagyu', category: 'wagyu', name: '[placeholder: Gambler Wagyu product]', size: '[placeholder: size]', price: 8400, placeholder: true, occasions: ['sunday-supper'] },
  { id: 'purely-2', brand: 'purely-meat-co', category: 'beef', type: 'steak', name: '[placeholder: Purely Meat Co. product]', size: '[placeholder: size]', price: 3400, placeholder: true, occasions: ['sunday-supper'] },
  { id: 'samuels-1', brand: 'samuels-seafood-co', category: 'seafood', name: '[placeholder: Samuels Seafood Co. product]', size: '[placeholder: size]', price: 5900, placeholder: true, occasions: ['holiday-table'] },
  { id: 'samuels-2', brand: 'samuels-seafood-co', category: 'seafood', name: '[placeholder: Samuels Seafood Co. product]', size: '[placeholder: size]', price: 4500, placeholder: true, occasions: ['long-table'] },

  // House products
  { id: 'gift-card', brand: 'stockd-haus', category: 'gifts', name: "Stock'dHaus Gift Card", size: 'Delivered by email', price: 10000, giftCard: true, memberEligible: false,
    variants: [{ label: '$50', price: 5000 }, { label: '$100', price: 10000 }, { label: '$200', price: 20000 }, { label: '$500', price: 50000 }],
    description: 'Let them choose. Delivered by email, spendable on anything in the shop.' }
];

// Exclusive U.S. distribution (brands with usExclusive: true)
SH.exclusiveNote = function (name) {
  return 'Stock\'d Up and Stock\'dHaus are the exclusive distributors of ' + name + ' in the United States.';
};
SH.isExclusive = function (brandId) {
  var b = SH.brands.find(function (x) { return x.id === brandId; });
  return !!(b && b.usExclusive);
};
SH.brandName = function (id) {
  if (id === 'stockd-haus') return "Stock'dHaus";
  var b = SH.brands.find(function (x) { return x.id === id; });
  return b ? b.name : id;
};
SH.brand = function (id) { return SH.brands.find(function (b) { return b.id === id; }); };
SH.product = function (id) { return SH.products.find(function (p) { return p.id === id; }); };
