// Stock'dHaus storefront: shared header, footer, cart, search and components.
// The cart lives in this browser (localStorage) until the shop moves to Shopify.
// Ship-day, ZIP and guarantee messages render on product and cart surfaces, never at checkout,
// so they port to Shopify theme sections unchanged.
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
  S.memberCents = function (cents, pct) { return Math.round(cents * (100 - pct) / 100); };
  S.fromPrice = function (p) {
    if (p.price == null) return null;
    return p.variants ? Math.min.apply(null, p.variants.map(function (v) { return v.price; })) : p.price;
  };
  S.eligible = function (p) { return p.memberEligible !== false; };

  var ICON = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    account: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg>',
    cart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 7z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  S.GUARANTEE = 'Arrives frozen or partially frozen, or we replace it.';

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
    el.innerHTML = (opts.title ? '<p class="h3" style="margin-bottom: 4px">' + opts.title + '</p>' : '') +
      '<form class="inline-form" novalidate><label class="visually-hidden" for="' + id + '">ZIP code</label>' +
      '<input class="input" id="' + id + '" inputmode="numeric" autocomplete="postal-code" maxlength="5" placeholder="ZIP code" value="' + S.esc(saved) + '">' +
      '<button class="btn' + (opts.secondary ? ' btn--secondary' : '') + '" type="submit">Check</button></form>' +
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

  // ---------- price pair ----------
  // List price and the core-tier member price, side by side. Never a strikethrough.
  S.pricePair = function (cents, p, big) {
    var core = S.coreTier();
    if (cents == null) return '<p class="pp' + (big ? ' pp--lg' : '') + '"><span class="pp-list"><em class="ph">[placeholder: price]</em></span></p>';
    var list = '<span class="pp-list"><small>List</small>' + S.price(cents) + '</span>';
    if (p && !S.eligible(p)) return '<p class="pp' + (big ? ' pp--lg' : '') + '">' + list + '</p>';
    return '<p class="pp' + (big ? ' pp--lg' : '') + '">' + list +
      '<span class="pp-member"><small>' + core.name + ' member</small>' + S.price(S.memberCents(cents, core.pct)) + '</span></p>';
  };
  S.tierPrices = function (cents) {
    if (cents == null) return '';
    return '<div class="tier-prices" role="group" aria-label="Member prices by tier">' + S.tiers.map(function (t) {
      return '<div class="' + (t.core ? 'is-core' : '') + '"><span class="tag-label">' + t.name + '<span>' + t.pct + '% off</span></span><b class="num">' + S.price(S.memberCents(cents, t.pct)) + '</b></div>';
    }).join('') + '</div>';
  };

  // ---------- membership tiers (same table on Home and Membership) ----------
  S.renewTerms = 'Membership renews automatically each year at your tier\'s annual fee (Porch $79, Table $199, Hearth $499), charged to the card on file, until you cancel. ' +
    'There is no minimum order. Cancel online in your account at any time, with no phone call; benefits run to the end of the year you paid for. ' +
    'We email a reminder [placeholder: number of days] days before each renewal with the amount and a cancel link. ' +
    'Cancel within 30 days of joining for a full refund of the fee [placeholder: confirm how discounts already used are treated]. ' +
    'Savings guarantee: if your member savings over the year don\'t cover the fee, we credit the difference to your account at renewal.';
  S.tierTable = function (opts) {
    opts = opts || {};
    return '<div class="tiers">' + S.tiers.map(function (t) {
      var breakEven = Math.ceil(t.feeCents / (t.pct / 100));
      var join = opts.link ? '<a class="btn btn--block" href="membership.html#join">Join ' + t.name + '</a>'
        : '<button class="btn btn--block" type="button" data-join="' + t.id + '">Join ' + t.name + ' · ' + S.money(t.feeCents) + ' a year</button>';
      return '<section class="tier' + (t.core ? ' on-cognac' : '') + '" aria-labelledby="tier-' + t.id + '">' +
        '<div class="tier-top"><h3 class="h3" id="tier-' + t.id + '">' + t.name + '</h3>' + (t.core ? '<span class="tier-flag">Most popular</span>' : '') + '</div>' +
        '<p class="tier-fee num">' + S.money(t.feeCents) + '<small>a year</small></p>' +
        '<p class="tier-pct">' + t.pct + '% off every order</p>' +
        '<p class="tier-break">Pays for itself at ' + S.money(Math.round(breakEven / 100) * 100) + ' a year in orders at list price.</p>' +
        '<ul class="ruled">' + t.perks.map(function (x) { return '<li>' + S.txt(x) + '</li>'; }).join('') + '</ul>' + join + '</section>';
    }).join('') + '</div>' + (opts.terms === false ? '' : '<p class="renew-terms">' + S.txt(S.renewTerms) + ' <a href="faq.html#auto-renewal">Full auto-renewal terms</a>.</p>');
  };

  // ---------- the papers ----------
  function short(tier) {
    var g = S.gradeFor(tier); if (!g) return [];
    var pct = { Black: '100%', Gold: '93%+', White: '~50%' }[tier];
    return [tier, pct + ' wagyu', g.range.replace(' to ', '–').replace(/MS(\d)/g, 'MS$1')];
  }
  S.papersLine = function (p) {
    var b = S.brand(p.brand);
    var bits;
    if (p.tier) bits = short(p.tier).concat([b.origin]);
    else if (p.kit) bits = [p.serves, 'Host Kit'];
    else if (p.giftCard) bits = ['Gift card', 'By email'];
    else bits = [S.brandName(p.brand), b && b.origin ? b.origin : ''];
    return '<p class="papers-line">' + bits.filter(Boolean).map(function (x) { return '<span>' + S.txt(x) + '</span>'; }).join('') + '</p>';
  };
  S.papers = function (p, variant) {
    var b = S.brand(p.brand) || {};
    var g = p.tier ? S.gradeFor(p.tier) : null;
    var rows = [
      ['Cut', p.cut || p.name],
      ['Brand', S.brandName(p.brand) + (p.tier ? ', ' + p.tier + ' tier' : '')],
      ['Bloodline', g ? g.bloodline : '[placeholder: bloodline]'],
      ['Marble score', variant && g ? variant + ' (' + S.grading.system + ')' : g ? g.range : '[placeholder: grade]'],
      ['Origin', b.origin || '[placeholder: origin]'],
      ['Days on grain', g ? g.grain : '[placeholder: days on grain]'],
      ['Weight', p.size || '[placeholder: weight]'],
      ['Serves', p.serves || '[placeholder: serves]']
    ];
    return '<div class="papers"><div class="papers-head"><h3 class="h3">' + S.esc(p.name) + '</h3><p class="tag-label">The papers</p></div>' +
      '<dl>' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + S.txt(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<p class="papers-foot">Packed on <em class="ph">[placeholder: pack date]</em> · Lot <em class="ph">[placeholder: lot]</em></p></div>';
  };

  // ---------- grading chart (one chart, everywhere) ----------
  S.gradeChart = function (highlight) {
    var G = S.grading;
    return '<table class="grade-chart"><caption>WC Wagyu tiers on the ' + G.system + ' scale, 0 to 9+.</caption>' +
      '<thead><tr><th scope="col">Tier and bloodline</th><th scope="col">Marble score range</th></tr></thead><tbody>' +
      G.tiers.map(function (t) {
        var cells = G.scale.map(function (s, i) { return '<i class="' + (i >= t.from && i <= t.to ? 'on' : '') + '"></i>'; }).join('');
        return '<tr' + (highlight === t.tier ? ' aria-current="true"' : '') + '><th scope="row" class="gc-tier"><b>' + t.tier + (highlight === t.tier ? ' <span class="tag-label">· this cut</span>' : '') + '</b><span>' + t.bloodline + '</span></th>' +
          '<td><div class="gc-scale" aria-hidden="true">' + cells + '</div><div class="gc-ticks" aria-hidden="true">' + G.scale.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div>' +
          '<span class="gc-range">' + t.range + '</span></td></tr>';
      }).join('') + '</tbody></table><p class="grade-note">' + S.esc(G.note) + '</p>';
  };

  // ---------- product card ----------
  S.card = function (p) {
    var flag = S.isExclusive(p.brand) ? '<span class="card-flag">U.S. exclusive</span>' : '';
    var media = p.image ? '<img src="' + p.image + '" alt="' + S.esc(S.brandName(p.brand) + ' ' + p.name) + '" loading="lazy" width="1400" height="1045">'
      : '<span class="photo-ph">[Photo: ' + S.esc(p.kit ? 'the kit laid out on a long table' : S.brandName(p.brand) + ' product') + ', January shoot]</span>';
    var from = S.fromPrice(p);
    var action = p.price == null ? '<a class="btn btn--secondary btn--sm" href="product.html?id=' + p.id + '">Details</a>'
      : p.variants ? '<a class="btn btn--secondary btn--sm" href="product.html?id=' + p.id + '">Choose ' + (p.giftCard ? 'amount' : 'score') + '</a>'
      : '<button class="btn btn--sm" type="button" data-quick="' + p.id + '">Add</button>';
    return '<article class="card" data-reveal>' +
      '<a class="card-media" href="product.html?id=' + p.id + '" tabindex="-1" aria-hidden="true">' + media + flag + '</a>' +
      S.papersLine(p) +
      '<h3 class="card-name"><a href="product.html?id=' + p.id + '">' + S.txt(p.name) + '</a></h3>' +
      '<p class="card-size">' + S.txt(p.size || '') + (p.serves && !p.kit ? ' · ' + S.txt(p.serves) : '') + '</p>' +
      '<div class="card-foot">' + (p.variants && from != null ? '<div><p class="fine" style="margin:0 0 2px">From</p>' + S.pricePair(from, p) + '</div>' : S.pricePair(from, p)) + action + '</div>' +
      '</article>';
  };
  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-quick]');
    if (!q) return;
    var p = S.product(q.dataset.quick);
    S.addToCart({ id: p.id, name: p.name, brand: p.brand, size: p.size, image: p.image, price: p.price, eligible: S.eligible(p) });
  });

  // ---------- shell ----------
  var nav = [
    ['shop.html', 'Shop', 'shop'],
    ['membership.html', 'Membership', 'membership'],
    ['table.html', 'The Table', 'table'],
    ['gatherings.html', 'Gatherings', 'gatherings'],
    ['gifting.html', 'Gifting', 'gifting']
  ];
  var extra = [['label.html', 'The Label', 'label'], ['our-story.html', 'Our Story', 'story'], ['shipping.html', 'Shipping & Guarantee', 'shipping'], ['faq.html', 'FAQ', 'faq'], ['account.html', 'Member account', 'account']];
  function link(n, cls) { return '<a href="' + n[0] + '"' + (cls ? ' class="' + cls + '"' : '') + (n[2] === page ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }

  var skip = document.createElement('a');
  skip.className = 'skip'; skip.href = '#main'; skip.textContent = 'Skip to content';
  var announce = document.createElement('aside');
  announce.className = 'announce';
  announce.setAttribute('aria-label', 'Shipping and guarantee');
  announce.innerHTML = 'Ships ' + S.shipDayNames + ' from ' + set.warehouse + '. ' + S.GUARANTEE + ' <a href="shipping.html">Details</a>';
  var header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = '<div class="wrap">' +
    '<a class="wordmark" href="index.html" aria-label="Stock\'dHaus, home">Stock<span>\'</span>d<span>Haus</span></a>' +
    '<nav id="site-nav" class="nav" aria-label="Main">' + nav.map(function (n) { return link(n); }).join('') + extra.map(function (n) { return link(n, 'nav-extra'); }).join('') + '</nav>' +
    '<div class="header-tools">' +
    '<button class="icon-btn" type="button" data-open-search aria-label="Search">' + ICON.search + '</button>' +
    '<a class="icon-btn" href="account.html" aria-label="Member account">' + ICON.account + '</a>' +
    '<button class="icon-btn" type="button" data-open-cart aria-label="Cart">' + ICON.cart + '<span class="cart-count" hidden>0</span></button>' +
    '<button class="icon-btn nav-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">' + ICON.menu + '</button>' +
    '</div></div>';
  document.body.prepend(header);
  document.body.prepend(announce);
  document.body.prepend(skip);

  var main = document.querySelector('main');
  if (main && !main.id) main.id = 'main';

  var footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = '<div class="wrap">' +
    '<div class="footer-top">' +
    '<div><p class="wordmark" style="margin-bottom: 16px">Stock<span>\'</span>d<span>Haus</span></p>' +
    '<p class="muted" style="max-width: 30em">The members\' provisions house for Southeast home cooks. A Stock\'d Up Brands house, sister to WC Wagyu.</p>' +
    '<div class="guarantee" style="margin-top: 24px"><p class="aside">' + S.GUARANTEE + '</p></div>' +
    '<form class="inline-form" data-signup style="margin-top: 28px; max-width: 420px"><label class="visually-hidden" for="news-email">Email address</label>' +
    '<input class="input" id="news-email" type="email" autocomplete="email" placeholder="Email for the weekly table note" required><button class="btn btn--secondary" type="submit">Sign up</button></form></div>' +
    '<div class="footer-cols">' +
    '<div><h2>Shop</h2><a href="shop.html">Shop all</a><a href="shop.html?view=protein">By protein</a><a href="shop.html?view=occasion">By occasion</a><a href="table.html#kits">Host Kits</a><a href="product.html?id=gift-card">Gift cards</a></div>' +
    '<div><h2>Members</h2><a href="membership.html">Membership</a><a href="account.html">Member account</a><a href="gatherings.html">Gatherings</a><a href="table.html#table-book">The Table Book</a></div>' +
    '<div><h2>The house</h2><a href="our-story.html">Our Story</a><a href="label.html">The Label</a><a href="table.html">The Table</a><a href="gifting.html">Gifting</a></div>' +
    '<div><h2>Help</h2><a href="shipping.html">Shipping & Guarantee</a><a href="faq.html">FAQ</a><a href="faq.html#auto-renewal">Auto-renewal terms</a><a href="mailto:trade@stockdupbrands.com">Restaurants & trade</a></div>' +
    '</div></div>' +
    '<div class="footer-meta"><span>© 2026 Stock\'d Up Brands. Atlanta, Georgia.</span><span><a href="faq.html#legal">Terms, privacy and policies</a></span></div>' +
    '</div>';
  document.body.appendChild(footer);
  var preview = document.createElement('p');
  preview.className = 'preview-flag';
  preview.textContent = 'Preview for review. Sample prices. Checkout and membership sign-up are not connected.';
  footer.appendChild(preview);

  var toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  var toastTimer;
  S.toast = function (msg) {
    toast.textContent = msg; toast.classList.add('is-on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 3000);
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
  }
  toggle.addEventListener('click', function () { setNav(!header.classList.contains('is-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && header.classList.contains('is-open')) { setNav(false); toggle.focus(); } });

  // ---------- search ----------
  var pages = [['membership.html', 'Membership'], ['label.html', 'The Label: how to read the papers'], ['table.html', 'The Table: Host Kits and rituals'], ['gatherings.html', 'Gatherings'], ['gifting.html', 'Gifting'], ['shipping.html', 'Shipping & Guarantee'], ['our-story.html', 'Our Story'], ['faq.html', 'FAQ']];
  var search = document.createElement('div');
  search.className = 'search'; search.hidden = true;
  search.innerHTML = '<div class="search-panel" role="dialog" aria-modal="true" aria-label="Search"><div class="wrap">' +
    '<div class="search-row"><label class="visually-hidden" for="search-q">Search cuts, brands and pages</label>' +
    '<input class="input" id="search-q" type="search" placeholder="Ribeye, tomahawk, membership…" autocomplete="off">' +
    '<button class="icon-btn" type="button" data-close-search aria-label="Close search">' + ICON.close + '</button></div>' +
    '<div class="search-results" aria-live="polite"></div></div></div>';
  document.body.appendChild(search);
  var sq = search.querySelector('input'), sres = search.querySelector('.search-results');
  function runSearch() {
    var q = sq.value.trim().toLowerCase();
    if (!q) { sres.innerHTML = '<p class="muted small">Try a cut (ribeye, tomahawk), a tier (Black, Gold, White) or a brand.</p>'; return; }
    var prods = S.products.filter(function (p) {
      return (p.name + ' ' + S.brandName(p.brand) + ' ' + (p.tier || '') + ' ' + (p.cut || '') + ' ' + p.category).toLowerCase().indexOf(q) >= 0;
    }).slice(0, 6);
    var pg = pages.filter(function (x) { return x[1].toLowerCase().indexOf(q) >= 0; });
    var html = prods.map(function (p) {
      return '<a class="result" href="product.html?id=' + p.id + '"><span>' + S.txt(S.brandName(p.brand) + ' ' + p.name) + '</span><span class="muted num">' + (S.fromPrice(p) != null ? (p.variants ? 'From ' : '') + S.price(S.fromPrice(p)) : '') + '</span></a>';
    }).concat(pg.map(function (x) { return '<a class="result" href="' + x[0] + '"><span>' + x[1] + '</span><span class="muted">Page</span></a>'; })).join('');
    sres.innerHTML = html || '<p class="muted">Nothing matches "' + S.esc(sq.value) + '". Try a cut, like ribeye.</p>';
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
    '<div class="drawer-head"><h2 id="cart-title">Your order</h2><button class="icon-btn" type="button" data-close aria-label="Close cart">' + ICON.close + '</button></div>' +
    '<div class="drawer-lines"></div>' +
    '<div class="drawer-foot">' +
    '<div class="totals"><div><span>Everyone else pays</span><b class="t-list num"></b></div><div class="member"><span class="t-member-label"></span><b class="t-member num"></b></div></div>' +
    '<p class="drawer-note t-ship"></p>' +
    '<div class="cart-zip"></div>' +
    '<label class="check" style="margin: 12px 0"><input type="checkbox" id="gift-check"> This is a gift. Add a note and we print it for the box.</label>' +
    '<textarea id="gift-note" class="input" rows="3" style="min-height: 84px; padding: 12px" aria-label="Gift note" hidden></textarea>' +
    '<a class="btn btn--block" href="checkout.html" style="margin-top: 12px">Checkout</a>' +
    '<p class="drawer-note">' + S.GUARANTEE + ' <a href="membership.html">Become a member</a> to pay the member price.</p>' +
    '</div></aside>';
  document.body.appendChild(drawer);

  var KEY = 'sh-cart-v2';
  S.cart = store(KEY) || [];
  function save() { store(KEY, S.cart); render(); }
  S.cartTotals = function () {
    var core = S.coreTier();
    return S.cart.reduce(function (t, l) {
      t.list += l.price * l.qty;
      t.member += (l.eligible === false ? l.price : S.memberCents(l.price, core.pct)) * l.qty;
      t.count += l.qty; return t;
    }, { list: 0, member: 0, count: 0 });
  };
  S.addToCart = function (line) {
    var key = [line.id, line.variant || ''].join('|');
    var found = S.cart.find(function (l) { return l.key === key; });
    if (found) found.qty += line.qty || 1;
    else { line.key = key; line.qty = line.qty || 1; S.cart.push(line); }
    save(); openCart();
  };
  function lineHtml(l, i) {
    var core = S.coreTier();
    return '<div class="line"><div class="line-img">' + (l.image ? '<img src="' + l.image + '" alt="">' : '') + '</div>' +
      '<div><p class="line-name">' + S.txt(S.brandName(l.brand) + ' ' + l.name) + '</p><p class="line-meta">' + S.txt([l.variant, l.size].filter(Boolean).join(' · ')) + '</p>' +
      '<div class="line-row"><div class="qty qty--sm"><button type="button" data-dec="' + i + '" aria-label="One fewer">−</button><span>' + l.qty + '</span><button type="button" data-inc="' + i + '" aria-label="One more">+</button></div>' +
      '<button type="button" class="line-remove" data-rm="' + i + '">Remove</button></div></div>' +
      '<p class="line-price">' + S.price(l.price * l.qty) + (l.eligible === false ? '' : '<small>' + core.name + ' ' + S.price(S.memberCents(l.price, core.pct) * l.qty) + '</small>') + '</p></div>';
  }
  var cartZipDone = false;
  function render() {
    var t = S.cartTotals(), core = S.coreTier();
    var badge = header.querySelector('.cart-count');
    badge.textContent = t.count; badge.hidden = t.count === 0;
    drawer.querySelector('.t-list').textContent = S.price(t.list);
    drawer.querySelector('.t-member-label').textContent = core.name + ' members pay';
    drawer.querySelector('.t-member').textContent = S.price(t.member);
    var left = set.freeShippingCents - t.list;
    drawer.querySelector('.t-ship').innerHTML = S.esc(S.shipText()) + ' ' + (left > 0 ? S.money(left) + ' more ships free <em class="ph">[sample threshold]</em>.' : 'This order ships free <em class="ph">[sample threshold]</em>.');
    drawer.querySelector('.drawer-lines').innerHTML = S.cart.length ? S.cart.map(lineHtml).join('') :
      '<div class="empty"><p>Nothing here yet.</p><a class="btn btn--secondary btn--sm" href="shop.html">Shop the cuts</a></div>';
    drawer.querySelector('.drawer-foot').hidden = S.cart.length === 0;
    if (S.cart.length && !cartZipDone) { S.zipCheck(drawer.querySelector('.cart-zip'), { secondary: true, days: false }); cartZipDone = true; }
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
    S.toast('Thank you. Email sign-up connects when the shop launches.');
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
