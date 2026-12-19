// Brushed. — site interactions
(() => {
  // ----- Announcement bar -----
  const announce = document.getElementById('announce');
  announce?.querySelector('.announce__close').addEventListener('click', () => announce.remove());

  // ----- Mobile menu -----
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  burger?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }));

  // ----- Dropdowns (click / keyboard; hover handled in CSS on desktop) -----
  const menus = document.querySelectorAll('.has-menu');
  menus.forEach(menu => {
    const trigger = menu.querySelector('.nav__trigger');
    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const open = !menu.classList.contains('open');
      menus.forEach(m => { m.classList.remove('open'); m.querySelector('.nav__trigger').setAttribute('aria-expanded', 'false'); });
      menu.classList.toggle('open', open);
      trigger.setAttribute('aria-expanded', open);
    });
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.has-menu')) menus.forEach(m => m.classList.remove('open'));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') menus.forEach(m => m.classList.remove('open'));
  });

  // ----- Shiny pan follows the pointer -----
  const pan = document.getElementById('pan');
  if (pan) {
    pan.addEventListener('pointermove', e => {
      const r = pan.getBoundingClientRect();
      pan.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      pan.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
    pan.addEventListener('pointerleave', () => {
      pan.style.setProperty('--mx', '35%');
      pan.style.setProperty('--my', '30%');
    });
  }

  // ----- Amazon product links (plain links, no affiliate tag) -----
  const AMAZON_DOMAIN = 'www.amazon.com'; // e.g. 'www.amazon.fr' for France

  // One entry per product. Each value is either:
  //   - search words  -> opens an Amazon search for that item (works right away), or
  //   - a full URL     -> paste a specific product page, e.g. 'https://www.amazon.com/dp/B0XXXXXXXX'
  const PRODUCTS = {
    skillet12:      'https://www.amazon.com/dp/B00FUF5K8W', // All-Clad D3 stainless steel
    tongs:          '12 inch stainless steel locking kitchen tongs',
    splatterScreen: 'stainless steel splatter screen',
    saucier3:       '3 quart stainless steel saucier',
    saucepan2:      '2 quart tri-ply stainless steel saucepan',
    frenchWhisk:    'stainless steel french whisk',
    stockpot8:      '8 quart tri-ply stainless steel stockpot',
    ladle:          'stainless steel soup ladle',
    sieve:          'stainless steel fine mesh strainer',
    wok14:          '14 inch flat bottom stainless steel wok',
    wokSpatula:     'stainless steel wok spatula',
    spider:         'stainless steel spider strainer',
    sheetPan:       'stainless steel half sheet pan',
    mixingBowls:    'stainless steel nesting mixing bowls set',
    benchScraper:   'stainless steel bench scraper',
    skillet10:      '10 inch tri-ply stainless steel frying pan',
    sautePan3:      '3 quart stainless steel saute pan with lid',
    starterSet:     'tri-ply stainless steel cookware set 5 piece',
    fishSpatula:    'stainless steel fish spatula',
    thermometer:    'stainless steel probe meat thermometer',
    flatSpoon:      'stainless steel flat edge cooking spoon',
    containers:     'stainless steel food storage containers with lids',
    colander:       'stainless steel colander',
    wokLadle:       'stainless steel wok ladle',
    measuring:      'stainless steel measuring cups and spoons set',
    balloonWhisk:   'stainless steel balloon whisk',
    utensilSet:     'stainless steel kitchen utensil set',
    boxGrater:      'stainless steel box grater',

    // Brands & products named in the guides
    allCladD3:          'https://www.amazon.com/dp/B00FUF5K8W', // All-Clad D3 stainless steel
    tramontinaFryPan:   'Tramontina Tri-Ply Clad stainless steel fry pan 12 inch',
    cuisinartFryPan:    'Cuisinart MultiClad Pro stainless steel skillet 12 inch',
    madeInFryPan:       'Made In stainless clad frying pan 12 inch',
    demeyereFryPan:     'Demeyere Industry 5 stainless steel frying pan',
    allCladD3Set:       'All-Clad D3 stainless steel cookware set 10 piece',
    tramontinaSet:      'Tramontina Tri-Ply Clad stainless steel cookware set',
    cuisinartSet:       'Cuisinart MultiClad Pro stainless steel cookware set 12 piece',
    madeInSet:          'Made In stainless clad cookware set',
    demeyereSet:        'Demeyere Industry 5 stainless steel cookware set',
    barKeepers:         'Bar Keepers Friend cleanser powder',
    nonScratchSponge:   'non-scratch scrub sponge',
  };

  const productUrl = value =>
    /^https?:\/\//.test(value)
      ? value
      : `https://${AMAZON_DOMAIN}/s?k=${encodeURIComponent(value)}`;

  // Any link in the HTML written as <a data-amazon="productKey"> gets its URL filled in.
  const wireAmazonLinks = root => {
    root.querySelectorAll('a[data-amazon]').forEach(a => {
      a.href = productUrl(PRODUCTS[a.dataset.amazon] || a.dataset.amazon);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  };
  wireAmazonLinks(document);

  // ----- Steel Finder -----
  // Each item: [product name, why we like it, product key in PRODUCTS]
  const picks = {
    cook: {
      sear:    { title: 'A 12" tri-ply frying pan', items: [['12" tri-ply skillet', 'big enough to sear without crowding', 'skillet12'], ['Stainless tongs', 'grip without scratching', 'tongs'], ['Splatter screen', 'keeps your stovetop clean', 'splatterScreen']] },
      sauce:   { title: 'A 3-quart saucier', items: [['3 qt saucier', 'rounded walls, no corners for sauce to burn', 'saucier3'], ['2 qt saucepan', 'for grains and small batches', 'saucepan2'], ['French whisk', 'reaches every curve', 'frenchWhisk']] },
      batch:   { title: 'An 8-quart stockpot', items: [['8 qt clad stockpot', 'thick base prevents scorching', 'stockpot8'], ['Large ladle', 'portion soups cleanly', 'ladle'], ['Fine-mesh strainer', 'for clear stocks', 'sieve']] },
      stirfry: { title: 'A 14" stainless wok', items: [['14" flat-bottom wok', 'works on gas, electric and induction', 'wok14'], ['Wok spatula', 'curved edge follows the pan', 'wokSpatula'], ['Spider strainer', 'lift and drain in one move', 'spider']] },
      bake:    { title: 'A heavy-gauge steel sheet pan', items: [['Half-sheet pan', "won't warp at high heat", 'sheetPan'], ['Nesting mixing bowls', 'from whipping cream to bread dough', 'mixingBowls'], ['Bench scraper', 'portions dough and cleans up', 'benchScraper']] },
      all:     { title: 'A 5-piece tri-ply starter set', items: [['5-piece tri-ply set', 'frying pan, sauté pan, saucepan & stockpot', 'starterSet'], ['10" frying pan', 'your everyday workhorse', 'skillet10'], ['3 qt sauté pan with lid', 'braise, fry, simmer', 'sautePan3']] },
    },
    tools: {
      sear:    { title: 'A pro turner & tongs set', items: [['Fish spatula', 'thin, flexible, slides under anything', 'fishSpatula'], ['12" locking tongs', 'flip steaks with confidence', 'tongs'], ['Probe thermometer', 'perfect doneness every time', 'thermometer']] },
      sauce:   { title: 'A sauce-maker\'s toolkit', items: [['French whisk', 'narrow and nimble', 'frenchWhisk'], ['Flat-edge spoon', 'scrapes the fond', 'flatSpoon'], ['Fine-mesh sieve', 'for silky finishes', 'sieve']] },
      batch:   { title: 'A batch-cooking kit', items: [['Large ladle', 'one-scoop portions', 'ladle'], ['Steel storage containers', 'fridge to freezer', 'containers'], ['Colander', 'drain big batches fast', 'colander']] },
      stirfry: { title: 'A wok tool trio', items: [['Wok spatula', 'curved for constant tossing', 'wokSpatula'], ['Wok ladle', 'add sauces on the fly', 'wokLadle'], ['Spider strainer', 'perfect for blanching', 'spider']] },
      bake:    { title: 'A baker\'s bundle', items: [['Nesting mixing bowls', 'set of 5, lightweight', 'mixingBowls'], ['Measuring cups & spoons', 'engraved, never fade', 'measuring'], ['Balloon whisk', 'for meringues and creams', 'balloonWhisk']] },
      all:     { title: 'An everyday utensil set', items: [['Spatula, ladle & spoon set', 'one-piece, no seams to trap food', 'utensilSet'], ['Mixing bowls', 'nested to save space', 'mixingBowls'], ['Box grater', 'cheese to zest', 'boxGrater']] },
    },
  };

  const form = document.getElementById('finderForm');
  const result = document.getElementById('finderResult');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const style = document.getElementById('cookStyle').value;
    const mode = form.querySelector('input[name="mode"]:checked').value;
    const pick = picks[mode][style];
    result.innerHTML = `
      <p class="eyebrow">Your match</p>
      <h3>Start with ${pick.title}</h3>
      <ul class="picks">${pick.items.map(([n, w, key]) => `
        <li>
          <span><strong>${n}</strong>: ${w}</span>
          <a class="amazon-btn" data-amazon="${key}">View on Amazon</a>
        </li>`).join('')}</ul>
      <a href="guides/">Browse all our steel guides →</a>`;
    wireAmazonLinks(result);
    result.hidden = false;
    // re-trigger animation
    result.style.animation = 'none'; void result.offsetWidth; result.style.animation = '';
  });

  // ----- Guides carousel -----
  const carousel = document.getElementById('carousel');
  if (carousel) document.querySelectorAll('.carousel__nav .round-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = carousel.querySelector('.guide');
      const step = card.getBoundingClientRect().width + 20;
      carousel.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
    });
  });

  // ----- Newsletter -----
  const club = document.getElementById('clubForm');
  club?.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('clubOk').hidden = false;
    club.querySelector('button').disabled = true;
  });
})();
