// Stock'dHaus storefront: shared header, footer, cart, search and components.
// The cart lives in this browser (localStorage) until the shop moves to Shopify.
// Ship-day, ZIP and guarantee messages render on product and cart surfaces, never at checkout,
// so they port to Shopify theme sections unchanged.
// Prices: one price per product. Member savings are mentioned, never itemized; fees live on Membership only.
(function () {
  var S = window.SH;
  var set = S.settings;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = document.body.getAttribute('data-page') || '';

  // ---------- helpers ----------
  S.money = function (cents) {
    var v = cents / 100;
    return '$' + (v % 1 === 0 ? v.toLocaleString('en-US') : v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  };
  S.price = function (cents) {
    return '$' + (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  S.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  // Escape, then mark any [placeholder: …] so it is easy to spot on the page.
  S.txt = function (s) {
    return S.esc(s).replace(/\[([^\]]+)\]/g, '<em class="ph">[$1]</em>');
  };
  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  S.store = store;
  S.param = function (name) { return new URLSearchParams(location.search).get(name); };
  S.fromPrice = function (p) {
    if (p.price == null) return null;
    return p.variants ? Math.min.apply(null, p.variants.map(function (v) { return v.price; })) : p.price;
  };
  S.eligible = function (p) { return p.memberEligible !== false; };
  S.SAVE_LINE = 'Members save on every order.';
  // Member prices, shown quietly next to the list price. The range runs from the top tier's
  // discount to the first tier's, so no tier fee or name is needed outside the Membership page.
  S.memberRange = function (cents) {
    var pcts = S.tiers.map(function (t) { return t.pct; });
    return { lo: Math.round(cents * (100 - Math.max.apply(null, pcts)) / 100), hi: Math.round(cents * (100 - Math.min.apply(null, pcts)) / 100) };
  };
  S.memberText = function (cents) {
    var r = S.memberRange(cents);
    return 'Members pay ' + S.price(r.lo) + ' to ' + S.price(r.hi);
  };

  var ICON = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    account: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg>',
    cart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 7z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  S.GUARANTEE = 'Arrives frozen or partially frozen, or we replace it.';

  // ---------- photographs ----------
  // Free-license stand-ins from Unsplash until the January shoot. Full list: images/people/CREDITS.md
  S.PHOTOS = {
    'long-table-friends': ['Priscilla Du Preez', 'W3SEyZODn8U', 2000, 1333],
    'toast-warm': ['Pablo Merchán Montes', 'wYOPqmtDD0w', 1600, 1067],
    'grill-apron': ['Vincent Keiman', 'ul_m5dHThaM', 1600, 1068],
    'long-table-indoor': ['Green Prophet', 'wDTVOCLH4Ak', 1600, 1069],
    'porch-table': ['Taylor Heery', 'KZfUMAgVPCg', 1400, 1867],
    'candlelit': ['Farsai Chaikulngamdee', 'YQ3svnsGqX8', 1600, 1067],
    'pouring-wine': ['Fantesca Estate & Winery', '2NanN16SP7s', 1600, 1067],
    'holiday-toast': ['krakenimages', '7BpuzmcxlHU', 1400, 2099],
    'grandfather-kitchen': ["Land O'Lakes, Inc.", 'pazs-Hi5mf8', 1600, 1067],
    'cooking-together': ['Kwami Fattah Al Sissi', '8cxuRk9N0Ns', 1600, 1066],
    'kitchen-couple': ['Soroush Karimi', 'Mx5kwvzeGC0', 1400, 933],
    'frying-pan': ['Kevin McCutcheon', 'APDMfLHZiRA', 1400, 1847],
    'summer-friends': ['Edward Lawrence', 'Wo0t0XMxF_k', 1400, 2100],
    'kitchen-doorway': ['Patrick Marion', 'dJ2W7tb21q8', 1400, 933],
    'grill-friends': ["Land O'Lakes, Inc.", 'KORnu0JAWDI', 1600, 1067],
    'outdoor-long-table': ['Patty Zavala', 's3CrWglL_Uw', 2000, 1333],
    'string-lights-table': ['Matthew Buchanan', 'Xaz9hnAl7qg', 2000, 1328],
    'table-setting': ['Annie Spratt', 'TQSB-suJu1k', 1400, 2104],
    'passing-dishes': ['Dan DeAlmeida', '4aM_QE-HRLw', 2000, 1333]
  };
  S.credit = function (key) {
    var c = S.PHOTOS[key];
    return 'Stand-in photo: ' + S.esc(c[0]) + ' / Unsplash';
  };
  S.img = function (key, alt, opts) {
    opts = opts || {};
    var c = S.PHOTOS[key];
    return '<img src="images/people/' + key + '.webp" alt="' + S.esc(alt) + '" width="' + c[2] + '" height="' + c[3] + '"' +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') + (opts.pos ? ' style="object-position:' + opts.pos + '"' : '') + '>';
  };
  // <figure> with a hanging credit; cls sets the crop (fig--wide, fig--land, fig--port, fig--tall, fig--sq)
  S.fig = function (key, alt, cls, opts) {
    opts = opts || {};
    return '<figure class="fig ' + (cls || 'fig--land') + '"' + (opts.reveal === false ? '' : ' data-reveal') + '><div class="fig-img">' + S.img(key, alt, opts) + '</div>' +
      '<figcaption class="credit">' + (opts.caption ? '<span class="serif">' + opts.caption + '</span>' : '') + S.credit(key) + '</figcaption></figure>';
  };
  // Fill every <figure data-photo="key" data-alt="…" data-crop="fig--land"> in static pages.
  function fillPhotos() {
    document.querySelectorAll('[data-photo]').forEach(function (el) {
      var key = el.dataset.photo;
      if (!S.PHOTOS[key]) return;
      var opts = { pos: el.dataset.pos, eager: el.hasAttribute('data-eager'), caption: el.dataset.caption, reveal: !el.hasAttribute('data-static') };
      var tmp = document.createElement('div');
      tmp.innerHTML = S.fig(key, el.dataset.alt || '', el.dataset.crop, opts);
      var fig = tmp.firstChild;
      if (el.className) fig.className += ' ' + el.className;
      el.replaceWith(fig);
    });
  }
  fillPhotos();

  // ---------- the prompt card ----------
  // Front: a question for the table. Back: the method in a line. Both are drafts until the card set is final.
  S.promptCard = function (opts) {
    opts = opts || {};
    var id = 'pc-' + Math.random().toString(36).slice(2, 7);
    return '<div class="pcard-wrap" data-reveal><div class="pcard" id="' + id + '">' +
      '<div class="pcard-inner">' +
      '<div class="pcard-face pcard-front" aria-hidden="false"><p class="pcard-label">' + (opts.label || 'For the table') + '</p>' +
      '<p class="pcard-q">' + S.txt(opts.q || 'What\'s a meal you still think about, and who was there?') + '</p>' +
      '<p class="pcard-foot"><span class="wm">Stock\'d<i>Haus</i></span><span>' + S.esc(opts.ritual || 'Sunday Supper') + '</span></p></div>' +
      '<div class="pcard-face pcard-back" aria-hidden="true"><p class="pcard-label">On the back: the method</p>' +
      '<p class="pcard-q">' + S.txt(opts.back || 'Salt it early. Sear it hot. Rest it longer than you think.') + '</p>' +
      '<p class="pcard-foot"><span class="wm">Stock\'d<i>Haus</i></span><span>' + S.esc(opts.cut || 'WC Wagyu Gold Ribeye') + '</span></p></div>' +
      '</div></div>' +
      '<div class="pcard-turn"><button class="btn btn--ghost btn--sm" type="button" data-turn="' + id + '" aria-pressed="false">Turn the card over</button></div>' +
      '<p class="fine">Draft wording. <em class="ph">[placeholder: final prompt-card set]</em></p></div>';
  };
  // The Pass It On card: a note of thanks the member writes by hand. The note shown is an example.
  S.passCard = function () {
    return '<figure class="ncard-wrap" data-reveal><div class="ncard">' +
      '<p class="pcard-label">Pass It On</p>' +
      '<p class="ncard-to">To <span>the one who taught you</span></p>' +
      '<p class="ncard-note">You taught me to salt it early and to always make too much. I cooked for eight on Sunday and thought of your kitchen the whole time. Thank you.</p>' +
      '<p class="pcard-foot"><span class="wm">Stock\'d<i>Haus</i></span><span>A welcome for their first order</span></p></div>' +
      '<figcaption class="fine">An example of what someone might write. <em class="ph">[placeholder: final card design]</em></figcaption></figure>';
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-turn]');
    if (!b) return;
    var card = document.getElementById(b.dataset.turn);
    var on = card.classList.toggle('is-flipped');
    card.querySelector('.pcard-front').setAttribute('aria-hidden', on);
    card.querySelector('.pcard-back').setAttribute('aria-hidden', !on);
    b.setAttribute('aria-pressed', on);
    b.textContent = on ? 'Turn it back' : 'Turn the card over';
  });

  // ---------- a table drawn from above, for the Host Kits ----------
  S.tableSvg = function (seats) {
    seats = seats || 8;
    var per = seats / 2, x0 = 80, x1 = 420, step = (x1 - x0) / (per - 1), out = '';
    function plate(x, y) {
      return '<g><circle class="plate" cx="' + x + '" cy="' + y + '" r="22"/><circle class="plate-in" cx="' + x + '" cy="' + y + '" r="13"/></g>';
    }
    for (var i = 0; i < per; i++) { out += plate(x0 + i * step, 46) + plate(x0 + i * step, 184); }
    return '<svg class="table-svg" viewBox="0 0 500 230" role="img" aria-label="A long table set for ' + seats + '">' +
      '<rect class="tbl" x="40" y="78" width="420" height="74" rx="6"/>' + out + '</svg>';
  };

  // ---------- category tile: one part of the shop, shown as a label ----------
  S.catTile = function (c) {
    var brands = [];
    S.products.forEach(function (p) {
      if (p.category !== c.id) return;
      var n = S.brandName(p.brand);
      if (brands.indexOf(n) < 0) brands.push(n);
    });
    return '<li class="cat cat--' + c.tone + '" data-reveal>' +
      '<h3 class="cat-name"><a href="shop.html?category=' + c.id + '">' + S.esc(c.name) + '</a></h3>' +
      '<p class="cat-line">' + S.txt(c.line) + '</p>' +
      '<dl class="cat-facts"><div><dt>From</dt><dd>' + S.esc(brands.join(', ')) + '</dd></div>' +
      '<div><dt>On the label</dt><dd>' + S.txt(c.label) + '</dd></div></dl>' +
      '<span class="cat-go" aria-hidden="true">Shop</span></li>';
  };

  // ---------- season tile: photo, words and a small label ----------
  S.seasonTile = function (o, opts) {
    opts = opts || {};
    var href = o.href || 'shop.html?occasion=' + o.id;
    var h = opts.h || 3;
    return '<li class="season"' + (opts.still ? '' : ' data-reveal') + '>' + S.img(o.photo, o.alt) +
      '<div class="season-body"><p class="season-when">' + o.when + '</p><h' + h + ' class="h3"><a href="' + href + '"' + (opts.occ ? ' data-occ="' + o.id + '"' : '') + '>' + o.name + '</a></h' + h + '>' +
      '<p>' + S.esc(o.line) + '</p><span class="tag" aria-hidden="true">' + (o.tag || opts.tag || 'Shop the table') + '</span></div></li>';
  };
  S.seasonCredit = function (list) {
    return 'Stand-in photos: ' + list.map(function (o) { return S.esc(S.PHOTOS[o.photo][0]); }).join(', ') + ' / Unsplash.';
  };

  // ---------- shipping ----------
  var DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  S.shipDayNames = 'Monday to Wednesday';
  S.nextShip = function (from) {
    var d = new Date(from || Date.now());
    for (var i = 0; i < 8; i++) {
      if (set.shipDays.indexOf(d.getDay()) >= 0) return { date: d, today: i === 0 };
      d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    }
  };
  S.shipText = function () {
    var n = S.nextShip();
    var when = n.today ? 'today, if you order by ' + set.cutoff : DAY[n.date.getDay()] + ', ' + MON[n.date.getMonth()] + ' ' + n.date.getDate();
    return 'Next ship day from ' + set.warehouse + ': ' + when + '.';
  };
  var STATES = { GA: 'Georgia', AL: 'Alabama', FL: 'Florida', SC: 'South Carolina', NC: 'North Carolina', TN: 'Tennessee' };
  var ZIP3 = [[300, 319, 'GA'], [398, 399, 'GA'], [350, 369, 'AL'], [320, 349, 'FL'], [290, 299, 'SC'], [270, 289, 'NC'], [370, 385, 'TN']];
  S.zipState = function (zip) {
    var z = parseInt(String(zip).slice(0, 3), 10);
    var hit = ZIP3.find(function (r) { return z >= r[0] && z <= r[1]; });
    return hit && set.serviceStates.indexOf(hit[2]) >= 0 ? hit[2] : null;
  };
  S.zipMessage = function (zip) {
    if (!/^\d{5}$/.test(zip)) return '<span class="no">Enter a five-digit ZIP code.</span>';
    var st = S.zipState(zip);
    if (!st) return '<span class="no"><b>We don\'t ship to ' + S.esc(zip) + ' yet.</b></span> We\'re starting in the Southeast (' +
      set.serviceStates.map(function (s) { return STATES[s]; }).join(', ') + ') <em class="ph">[placeholder: confirm launch states]</em>. <a href="faq.html#shipping">Where we ship next</a>.';
    return '<span class="ok"><b>We ship to ' + S.esc(zip) + ', ' + STATES[st] + '.</b></span> ' + S.esc(S.shipText()) +
      ' Transit: ' + S.txt(set.transit) + '. ' + S.esc(S.GUARANTEE);
  };
  S.zipCheck = function (el, opts) {
    opts = opts || {};
    var id = 'zip-' + Math.random().toString(36).slice(2, 7);
    var saved = store('sh-zip') || '';
    el.classList.add('zipcheck');
    el.innerHTML = (opts.title ? '<p class="label" style="margin-bottom: 8px">' + opts.title + '</p>' : '') +
      '<form class="inline-form" novalidate><label class="visually-hidden" for="' + id + '">ZIP code</label>' +
      '<input class="input" id="' + id + '" inputmode="numeric" autocomplete="postal-code" maxlength="5" placeholder="Your ZIP code" value="' + S.esc(saved) + '">' +
      '<button class="btn' + (opts.ghost ? ' btn--ghost' : '') + '" type="submit">Check</button></form>' +
      (opts.days === false ? '' : '<div class="shipdays" aria-label="Ship days: Monday to Wednesday">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(function (d, i) {
        return '<span class="' + (i < 3 ? 'on' : '') + '">' + d + '</span>';
      }).join('') + '</div>') +
      '<p class="zip-out" aria-live="polite"></p>';
    var form = el.querySelector('form'), input = el.querySelector('input'), out = el.querySelector('.zip-out');
    function run() { var z = input.value.trim(); out.innerHTML = S.zipMessage(z); if (/^\d{5}$/.test(z)) store('sh-zip', z); }
    form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    if (saved) out.innerHTML = S.zipMessage(saved);
    else out.textContent = 'We ship ' + S.shipDayNames + ' from ' + set.warehouse + ', so nothing sits in a warehouse over the weekend.';
  };

  // ---------- membership (Membership page only shows fees) ----------
  S.renewTerms = function (t) {
    return 'Your ' + t.name + ' membership renews automatically each year at ' + S.money(t.feeCents) + ', charged to the card on file, until you cancel. ' +
      'There is no minimum order. Cancel online in your account at any time, with no phone call; benefits run to the end of the year you paid for. ' +
      'We email a reminder [placeholder: number of days] days before each renewal with the amount and a cancel link. ' +
      'Cancel within 30 days of joining for a full refund of the fee [placeholder: confirm how discounts already used are treated].';
  };

  // ---------- the papers ----------
  function short(tier) {
    var g = S.gradeFor(tier); if (!g) return [];
    var pct = { Black: '100%', Gold: '93%+', White: '~50%' }[tier];
    return [tier + ' tier', pct + ' wagyu', g.range.replace(' to ', '–')];
  }
  S.papersBits = function (p) {
    var b = S.brand(p.brand);
    if (p.tier) return short(p.tier).concat([b.origin]);
    if (p.kit) return [p.serves, 'Host Kit'];
    if (p.giftCard) return ['Gift card', 'By email'];
    return [b && b.origin ? b.origin : ''];
  };
  S.gradeChart = function (highlight) {
    var G = S.grading;
    return '<table class="grade-chart"><caption>WC Wagyu tiers on the ' + G.system + ' scale, 0 to 9+.</caption>' +
      '<thead><tr><th scope="col">Tier and bloodline</th><th scope="col">Marble score range</th></tr></thead><tbody>' +
      G.tiers.map(function (t) {
        var cells = G.scale.map(function (s, i) { return '<i class="' + (i >= t.from && i <= t.to ? 'on' : '') + '"></i>'; }).join('');
        return '<tr' + (highlight === t.tier ? ' aria-current="true"' : '') + '><th scope="row" class="gc-tier"><b>' + t.tier + (highlight === t.tier ? ' <span>(this cut)</span>' : '') + '</b><span>' + t.bloodline + '</span></th>' +
          '<td><div class="gc-scale" aria-hidden="true">' + cells + '</div><div class="gc-ticks" aria-hidden="true">' + G.scale.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>' +
          '<span class="gc-range">' + t.range + '</span></td></tr>';
      }).join('') + '</tbody></table><p class="grade-note">' + S.esc(G.note) + '</p>';
  };

  // ---------- label card: a cut shown as its label, one price ----------
  function tone(p) { return p.tier ? p.tier.toLowerCase() : p.placeholder ? 'ph' : 'house'; }
  S.card = function (p) {
    var brand = S.brandName(p.brand);
    var flag = S.isExclusive(p.brand) ? '<p class="lcard-flag">U.S. exclusive</p>' : '';
    var from = S.fromPrice(p);
    var priceHtml = from == null ? '<p class="lcard-price"><em class="ph">[placeholder: price]</em></p>'
      : '<p class="lcard-price">' + (p.variants ? '<small>From</small>' : '') + S.price(from) +
        (S.eligible(p) ? '<span class="lcard-member">Members from ' + S.price(S.memberRange(from).lo) + '</span>' : '') + '</p>';
    var action = p.price == null || p.variants ? '<a class="btn btn--ghost btn--sm" href="product.html?id=' + p.id + '" tabindex="-1" aria-hidden="true">' + (p.giftCard ? 'Choose' : p.variants ? 'Choose' : 'Details') + '</a>'
      : '<button class="btn btn--ghost btn--sm" type="button" data-quick="' + p.id + '" aria-label="Add ' + S.esc(brand + ' ' + p.name.replace(/\[|\]/g, '')) + ' to your order">Add</button>';
    var bits = S.papersBits(p).filter(Boolean);
    return '<article class="lcard lcard--' + tone(p) + '" data-reveal>' +
      '<div class="lcard-band"><p class="lcard-brand">' + S.txt(brand) + '</p>' + flag +
      '<h3 class="lcard-name"><a href="product.html?id=' + p.id + '">' + S.txt(p.name) + '</a></h3></div>' +
      '<div class="lcard-body">' + (bits.length ? '<p class="lcard-papers">' + bits.map(function (x) { return '<span class="nw">' + S.txt(x) + '</span>'; }).join(' · ') + '</p>' : '') +
      (p.size ? '<p class="lcard-papers">' + S.txt(p.size) + '</p>' : '') +
      '<div class="lcard-foot">' + priceHtml + action + '</div></div></article>';
  };
  // the big label on the product page
  S.bigLabel = function (p, variant) {
    var b = S.brand(p.brand) || {};
    var g = p.tier ? S.gradeFor(p.tier) : null;
    var rows = p.kit ? [['Feeds', p.serves], ['In the box', '[placeholder: contents]'], ['Cook\'s timeline', 'Included'], ['For the table', 'Prompt card and Pass It On card']]
      : p.giftCard ? [['Delivered', 'By email'], ['Spend it on', 'Anything in the shop']]
      : [['Bloodline', g ? g.bloodline : '[placeholder: bloodline]'],
        ['Marble score', g ? (variant || g.range) : '[placeholder: grade]'],
        ['Origin', b.origin || '[placeholder: origin]'],
        ['Days on grain', g ? g.grain : '[placeholder: days on grain]'],
        ['Weight', p.size || '[placeholder: weight]'],
        ['Serves', p.serves || '[placeholder: serves]']];
    return '<div class="big-label big-label--' + tone(p) + '">' +
      '<p class="big-label-top"><span>' + S.txt(S.brandName(p.brand)) + '</span><span>' + (p.tier ? S.esc(p.tier) + ' tier' : p.kit ? 'Host Kit' : '') + '</span></p>' +
      '<p class="big-label-name" aria-hidden="true">' + S.txt(p.cut || p.name) + '</p>' +
      '<div><dl>' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + S.txt(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      (p.tier || p.placeholder ? '<p class="big-label-note">Packed on <em class="ph">[placeholder: pack date]</em> · Lot <em class="ph">[placeholder: lot]</em> · Photo of this cut comes with the January shoot.</p>' : '') +
      '</div></div>';
  };
  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-quick]');
    if (!q) return;
    var p = S.product(q.dataset.quick);
    S.addToCart({ id: p.id, name: p.name, brand: p.brand, size: p.size, price: p.price });
  });

  // ---------- shell ----------
  var nav = [
    ['shop.html', 'Shop', 'shop'],
    ['membership.html', 'Membership', 'membership'],
    ['label.html', 'The Label', 'label'],
    ['table.html', 'The Table', 'table'],
    ['gatherings.html', 'Gatherings', 'gatherings'],
    ['our-story.html', 'Our Story', 'story']
  ];
  var extra = [['gifting.html', 'Gifting', 'gifting'], ['shipping.html', 'Shipping & Guarantee', 'shipping'], ['faq.html', 'FAQ', 'faq'], ['account.html', 'Member account', 'account']];
  function link(n, cls) { return '<a href="' + n[0] + '"' + (cls ? ' class="' + cls + '"' : '') + (n[2] === page ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }
  var WORDMARK = 'Stock\'d<i>Haus</i>';

  var skip = document.createElement('a');
  skip.className = 'skip'; skip.href = '#main'; skip.textContent = 'Skip to content';
  var announce = document.createElement('aside');
  announce.className = 'announce';
  announce.setAttribute('aria-label', 'Shipping and guarantee');
  announce.innerHTML = '<span class="ann-long">Ships ' + S.shipDayNames + ' from ' + set.warehouse + '. ' + S.GUARANTEE + '</span>' +
    '<span class="ann-short">Ships Mon–Wed from ' + set.warehouse + '. Arrives frozen, or we replace it.</span> <a href="shipping.html">How it works</a>';
  var header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = '<div class="wrap header-row">' +
    '<div class="header-left">' +
    '<button class="icon-btn nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">' + ICON.menu + '</button>' +
    '<button class="icon-btn" type="button" data-open-search aria-label="Search">' + ICON.search + '</button>' +
    '</div>' +
    '<a class="wordmark" href="index.html" aria-label="Stock\'dHaus, home">' + WORDMARK + '</a>' +
    '<div class="header-tools">' +
    '<a class="icon-btn hide-sm" href="account.html" aria-label="Member account">' + ICON.account + '</a>' +
    '<button class="icon-btn" type="button" data-open-cart aria-label="Your order">' + ICON.cart + '<span class="cart-count" hidden>0</span></button>' +
    '</div>' +
    '<nav id="site-nav" class="nav" aria-label="Main">' + nav.map(function (n) { return link(n); }).join('') + extra.map(function (n, i) { return link(n, 'nav-extra' + (i === 0 ? ' first' : '')); }).join('') + '</nav>' +
    '</div>';
  document.body.prepend(header);
  document.body.prepend(announce);
  document.body.prepend(skip);

  var main = document.querySelector('main');
  if (main && !main.id) main.id = 'main';

  // On pages that open with a full-bleed photo, the header sits on the photo until you scroll.
  var hasHero = !!(main && main.firstElementChild && main.firstElementChild.classList.contains('hero'));
  document.body.classList.toggle('has-hero', hasHero);
  function measure() { document.documentElement.style.setProperty('--hh', header.offsetHeight + 'px'); }
  function onScroll() { header.classList.toggle('is-solid', window.scrollY > 24); }
  measure(); onScroll();
  window.addEventListener('resize', measure);
  window.addEventListener('scroll', onScroll, { passive: true });

  var footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = '<section class="photo-band footer-note" aria-labelledby="note-title">' + S.img('candlelit', '') +
    '<div class="wrap"><p class="eyebrow">The Thursday note</p>' +
    '<h2 id="note-title" class="h2 caps">Gather <em>well</em></h2>' +
    '<p class="lede">One cut, one way to cook it and one question for the table, in your inbox before the weekend.</p>' +
    '<form class="inline-form" data-signup><label class="visually-hidden" for="news-email">Email address</label>' +
    '<input class="input" id="news-email" type="email" autocomplete="email" placeholder="Your email" required><button class="btn btn--light" type="submit">Send me the note</button></form>' +
    '</div><p class="hero-credit">' + S.credit('candlelit') + '</p></section>' +
    '<div class="wrap">' +
    '<div class="footer-cols">' +
    '<div class="footer-about"><h2>Stock\'dHaus</h2><p>Cook for your people. Good beef and a reason to set the table, for home cooks across the Southeast. From the people at Stock\'d Up.</p></div>' +
    '<div><h2>Shop</h2><a href="shop.html">Everything</a><a href="shop.html?view=occasion">By occasion</a><a href="table.html#kits">Host Kits</a><a href="table.html#pass-it-on">The Pass It On card</a><a href="gifting.html">Gifting</a></div>' +
    '<div><h2>The table</h2><a href="table.html">The Table</a><a href="table.html#rituals">The rituals</a><a href="gatherings.html">Gatherings</a><a href="table.html#notes">Cooking notes</a></div>' +
    '<div><h2>Members</h2><a href="membership.html">Membership</a><a href="account.html">Your account</a><a href="faq.html#auto-renewal">Auto-renewal terms</a></div>' +
    '<div><h2>Help</h2><a href="shipping.html">Shipping & Guarantee</a><a href="label.html">Reading the label</a><a href="faq.html">FAQ</a><a href="our-story.html">Our Story</a><a href="mailto:trade@stockdupbrands.com">Restaurants & trade</a></div>' +
    '</div>' +
    '<p class="footer-mark" aria-hidden="true">' + WORDMARK + '</p>' +
    '<div class="footer-meta"><span>© 2026 Stock\'d Up Brands. Atlanta, Georgia.</span><span><a href="faq.html#legal">Terms, privacy and policies</a> · <a href="images/people/CREDITS.md">Photo credits</a></span></div>' +
    '<p class="preview-flag">Preview for review. Sample prices. Stand-in photos. Checkout and membership sign-up are not connected.</p>' +
    '</div>';
  document.body.appendChild(footer);

  var toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  var toastTimer;
  S.toast = function (msg) {
    toast.textContent = msg; toast.classList.add('is-on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 3200);
  };

  // mobile nav
  var toggle = header.querySelector('.nav-toggle');
  function setNav(open) {
    document.documentElement.style.setProperty('--header-h', header.getBoundingClientRect().bottom + 'px');
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.innerHTML = open ? ICON.close : ICON.menu;
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) header.querySelector('.nav a').focus();
  }
  toggle.addEventListener('click', function () { setNav(!header.classList.contains('is-open')); });
  // while the phone menu is open, Tab cycles through the menu and the close button only
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !header.classList.contains('is-open')) return;
    var f = Array.prototype.slice.call(header.querySelectorAll('.nav a')).concat([toggle]);
    var i = f.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.shiftKey && i === 0) { e.preventDefault(); toggle.focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    else { e.preventDefault(); f[i + (e.shiftKey ? -1 : 1)].focus(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && header.classList.contains('is-open')) { setNav(false); toggle.focus(); } });

  // ---------- search ----------
  var pages = [['membership.html', 'Membership'], ['table.html', 'The Table: Host Kits, cooking notes, the cards in every box'], ['gatherings.html', 'Gatherings: the Long Table'], ['gifting.html', 'Gifting'], ['label.html', 'The Label: reading the papers'], ['shipping.html', 'Shipping & Guarantee'], ['our-story.html', 'Our Story'], ['faq.html', 'FAQ']];
  var search = document.createElement('div');
  search.className = 'search'; search.hidden = true;
  search.innerHTML = '<div class="search-panel" role="dialog" aria-modal="true" aria-label="Search"><div class="wrap">' +
    '<div class="search-row"><label class="visually-hidden" for="search-q">Search cuts, brands and pages</label>' +
    '<input class="input" id="search-q" type="search" placeholder="Ribeye, tomahawk, Long Table…" autocomplete="off">' +
    '<button class="icon-btn" type="button" data-close-search aria-label="Close search">' + ICON.close + '</button></div>' +
    '<div class="search-results" aria-live="polite"></div></div></div>';
  document.body.appendChild(search);
  var sq = search.querySelector('input'), sres = search.querySelector('.search-results');
  function runSearch() {
    var q = sq.value.trim().toLowerCase();
    if (!q) { sres.innerHTML = '<p class="fine">Try a cut (ribeye, tomahawk), an occasion (Sunday Supper) or a brand.</p>'; return; }
    var prods = S.products.filter(function (p) {
      return (p.name + ' ' + S.brandName(p.brand) + ' ' + (p.tier || '') + ' ' + (p.cut || '') + ' ' + p.category + ' ' + (p.occasions || []).join(' ').replace(/-/g, ' ')).toLowerCase().indexOf(q) >= 0;
    }).slice(0, 6);
    var pg = pages.filter(function (x) { return x[1].toLowerCase().indexOf(q) >= 0; });
    var html = prods.map(function (p) {
      return '<a class="result" href="product.html?id=' + p.id + '"><span>' + S.txt(S.brandName(p.brand) + ' ' + p.name) + '</span><span class="fine num">' + (S.fromPrice(p) != null ? (p.variants ? 'From ' : '') + S.price(S.fromPrice(p)) : '') + '</span></a>';
    }).concat(pg.map(function (x) { return '<a class="result" href="' + x[0] + '"><span>' + x[1] + '</span><span class="fine">Page</span></a>'; })).join('');
    sres.innerHTML = html || '<p class="fine">Nothing matches "' + S.esc(sq.value) + '". Try a cut, like ribeye.</p>';
  }
  var searchReturn;
  function openSearch() { searchReturn = document.activeElement; search.hidden = false; document.body.style.overflow = 'hidden'; runSearch(); sq.focus(); }
  function closeSearch() { search.hidden = true; document.body.style.overflow = ''; if (searchReturn) searchReturn.focus(); }
  sq.addEventListener('input', runSearch);
  sq.addEventListener('keydown', function (e) { if (e.key === 'Enter' && sq.value.trim()) location.href = 'shop.html?q=' + encodeURIComponent(sq.value.trim()); });
  search.addEventListener('click', function (e) { if (e.target === search || e.target.closest('[data-close-search]')) closeSearch(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !search.hidden) closeSearch(); });
  header.querySelector('[data-open-search]').addEventListener('click', openSearch);

  // ---------- cart ----------
  var drawer = document.createElement('div');
  drawer.className = 'drawer'; drawer.hidden = true;
  drawer.innerHTML = '<div class="drawer-scrim" data-close></div>' +
    '<aside class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">' +
    '<div class="drawer-head"><h2 id="cart-title">Your order</h2><button class="icon-btn" type="button" data-close aria-label="Close your order">' + ICON.close + '</button></div>' +
    '<div class="drawer-lines"></div>' +
    '<div class="drawer-foot">' +
    '<p class="subtotal"><span>Subtotal</span><b class="t-sub num"></b></p>' +
    '<p class="drawer-note t-member"></p>' +
    '<p class="drawer-note t-ship"></p>' +
    '<div class="cart-zip" style="margin-top: 16px"></div>' +
    '<label class="check" style="margin: 16px 0 8px"><input type="checkbox" id="gift-check"> This is a gift. Add a note and we\'ll print it for the box.</label>' +
    '<textarea id="gift-note" class="input" rows="3" aria-label="Gift note" hidden></textarea>' +
    '<a class="btn btn--block" href="checkout.html" style="margin-top: 14px">Checkout</a>' +
    '<p class="drawer-note">' + S.GUARANTEE + '</p>' +
    '</div></aside>';
  document.body.appendChild(drawer);

  var KEY = 'sh-cart-v3';
  S.cart = store(KEY) || [];
  function save() { store(KEY, S.cart); render(); }
  S.cartTotals = function () {
    return S.cart.reduce(function (t, l) { t.sub += l.price * l.qty; t.count += l.qty; return t; }, { sub: 0, count: 0 });
  };
  S.addToCart = function (line) {
    var key = [line.id, line.variant || ''].join('|');
    var found = S.cart.find(function (l) { return l.key === key; });
    if (found) found.qty += line.qty || 1;
    else { line.key = key; line.qty = line.qty || 1; S.cart.push(line); }
    save(); openCart();
  };
  function lineHtml(l, i) {
    var nm = S.brandName(l.brand) + ' ' + l.name;
    return '<div class="line">' +
      '<div><p class="line-name">' + S.txt(nm) + '</p><p class="line-meta">' + S.txt([l.variant, l.size].filter(Boolean).join(' · ')) + '</p>' +
      '<div class="line-row"><div class="qty qty--sm"><button type="button" data-dec="' + i + '" aria-label="One fewer ' + S.esc(nm.replace(/\[|\]/g, '')) + '">−</button><span>' + l.qty + '</span><button type="button" data-inc="' + i + '" aria-label="One more ' + S.esc(nm.replace(/\[|\]/g, '')) + '">+</button></div>' +
      '<button type="button" class="line-remove" data-rm="' + i + '">Remove</button></div></div>' +
      '<p class="line-price">' + S.price(l.price * l.qty) + '</p></div>';
  }
  var cartZipDone = false;
  function render() {
    var t = S.cartTotals();
    var badge = header.querySelector('.cart-count');
    badge.textContent = t.count; badge.hidden = t.count === 0;
    drawer.querySelector('.t-sub').textContent = S.price(t.sub);
    // what members would pay for this order: only member-eligible lines are discounted
    var m = S.cart.reduce(function (a, l) {
      var prod = S.product(l.id), r = prod && S.eligible(prod) ? S.memberRange(l.price) : { lo: l.price, hi: l.price };
      a.lo += r.lo * l.qty; a.hi += r.hi * l.qty; return a;
    }, { lo: 0, hi: 0 });
    drawer.querySelector('.t-member').innerHTML = m.lo < t.sub
      ? 'Members would pay ' + S.price(m.lo) + ' to ' + S.price(m.hi) + ' for this order. <a href="membership.html">About membership</a>'
      : 'Members save on every order. <a href="membership.html">About membership</a>';
    var left = set.freeShippingCents - t.sub;
    drawer.querySelector('.t-ship').innerHTML = S.esc(S.shipText()) + ' ' + (left > 0 ? S.money(left) + ' more and it ships free <em class="ph">[sample threshold]</em>.' : 'This order ships free <em class="ph">[sample threshold]</em>.');
    drawer.querySelector('.drawer-lines').innerHTML = S.cart.length ? S.cart.map(lineHtml).join('') :
      '<div class="empty"><p class="serif">Nothing on the table yet.</p><a class="btn btn--ghost btn--sm" href="shop.html">Find something to cook</a></div>';
    drawer.querySelector('.drawer-foot').hidden = S.cart.length === 0;
    if (S.cart.length && !cartZipDone) { S.zipCheck(drawer.querySelector('.cart-zip'), { ghost: true, days: false }); cartZipDone = true; }
    document.dispatchEvent(new CustomEvent('cart:change'));
  }
  drawer.addEventListener('click', function (e) {
    var t = e.target.closest('[data-inc],[data-dec],[data-rm],[data-close]');
    if (!t) return;
    if (t.hasAttribute('data-close')) return closeCart();
    var i = +(t.dataset.inc || t.dataset.dec || t.dataset.rm);
    if (t.dataset.inc) S.cart[i].qty++;
    if (t.dataset.dec) { S.cart[i].qty--; if (S.cart[i].qty < 1) S.cart.splice(i, 1); }
    if (t.dataset.rm) S.cart.splice(i, 1);
    save();
    var head = drawer.querySelector('.drawer-head .icon-btn'); if (!drawer.contains(document.activeElement)) head.focus();
  });
  var giftCheck = drawer.querySelector('#gift-check'), giftNote = drawer.querySelector('#gift-note');
  var gift = store('sh-gift') || {};
  giftCheck.checked = !!gift.on; giftNote.value = gift.note || ''; giftNote.hidden = !gift.on;
  function saveGift() { store('sh-gift', { on: giftCheck.checked, note: giftNote.value }); giftNote.hidden = !giftCheck.checked; }
  giftCheck.addEventListener('change', saveGift); giftNote.addEventListener('input', saveGift);
  var lastFocus;
  function openCart() {
    lastFocus = document.activeElement;
    drawer.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { drawer.classList.add('is-open'); drawer.querySelector('.drawer-head .icon-btn').focus(); });
  }
  function closeCart() {
    drawer.classList.remove('is-open'); document.body.style.overflow = '';
    setTimeout(function () { drawer.hidden = true; }, reduced ? 0 : 300);
    if (lastFocus) lastFocus.focus();
  }
  // keep focus inside open dialogs
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var box = !drawer.hidden ? drawer.querySelector('.drawer-panel') : !search.hidden ? search.querySelector('.search-panel') : null;
    if (!box) return;
    var f = Array.prototype.filter.call(box.querySelectorAll('a[href], button, input, textarea, select'), function (x) { return x.offsetParent !== null && !x.disabled; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  S.openCart = openCart;
  header.querySelector('[data-open-cart]').addEventListener('click', openCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) closeCart(); });
  render();

  // ---------- email signup (not connected yet) ----------
  document.addEventListener('submit', function (e) {
    if (!e.target.matches('[data-signup]')) return;
    e.preventDefault();
    S.toast('Thank you. The Thursday note starts when the shop opens.');
    e.target.reset();
  });

  // ---------- motion ----------
  S.reveal = function (root) {
    var targets = (root || document).querySelectorAll('[data-reveal]:not(.is-in)');
    if (!('IntersectionObserver' in window) || reduced) { targets.forEach(function (t) { t.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    targets.forEach(function (t) { io.observe(t); });
  };
  document.addEventListener('DOMContentLoaded', function () { S.reveal(); });
})();
