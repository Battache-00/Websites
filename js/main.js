// Brushed. — site interactions
(() => {
  const SCRIPT_SRC = document.currentScript.src;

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

  // ----- Amazon product links (Amazon Associates-ready) -----
  // All product data lives in data/products.json (tracking tag, ASINs, images).
  const DATA_URL = new URL('../data/products.json', SCRIPT_SRC);
  let AMAZON = { domain: 'www.amazon.com', tag: '' };
  let PRODUCTS = {};

  const ASIN_RE = /^[A-Z0-9]{10}$/;
  const withTag = url => {
    if (!AMAZON.tag) return url;
    const u = new URL(url);
    u.searchParams.set('tag', AMAZON.tag);
    return u.toString();
  };
  const productUrl = key => {
    const p = PRODUCTS[key];
    if (p?.asin) return withTag(`https://${AMAZON.domain}/dp/${p.asin}`);
    if (p?.search) return withTag(`https://${AMAZON.domain}/s?k=${encodeURIComponent(p.search)}`);
    if (ASIN_RE.test(key)) return withTag(`https://${AMAZON.domain}/dp/${key}`); // raw ASIN in the HTML
    return withTag(`https://${AMAZON.domain}/s?k=${encodeURIComponent(key)}`);  // raw search words
  };
  const imageUrl = path => new URL('../' + path, SCRIPT_SRC).toString();

  // Fills every <a data-amazon="productKey"> and every <div data-product-image="productKey">.
  const wireAmazonLinks = root => {
    root.querySelectorAll('a[data-amazon]').forEach(a => {
      a.href = productUrl(a.dataset.amazon) + (a.dataset.amazonHash ? '#' + a.dataset.amazonHash : ''); // optional section of the page
      a.target = '_blank';
      a.rel = 'sponsored nofollow noopener'; // required for paid/affiliate links
    });
    root.querySelectorAll('[data-product-image]').forEach(el => {
      const p = PRODUCTS[el.dataset.productImage];
      if (p?.image && !el.querySelector('img')) {
        const img = new Image();
        img.src = imageUrl(p.image);
        img.alt = p.name || '';
        img.loading = 'lazy';
        el.appendChild(img);
      }
    });
    // Affiliate disclosures only show once a tracking tag is set.
    root.querySelectorAll('[data-affiliate-only]').forEach(el => { el.hidden = !AMAZON.tag; });
  };

  fetch(DATA_URL)
    .then(r => r.json())
    .then(data => {
      AMAZON = { ...AMAZON, ...data.amazon };
      PRODUCTS = data.products || {};
    })
    .catch(err => console.warn('Could not load products.json, using Amazon search links.', err))
    .finally(() => wireAmazonLinks(document));

  // ----- Steel Finder -----
  // Each item: [product name, why we like it, product key in PRODUCTS]
  const picks = {
    cook: {
      sear:  { title: 'A 12" tri-ply frying pan', items: [['12" tri-ply frying pan', 'big enough to sear without crowding', 'skillet12'], ['10" frying pan', 'for eggs and smaller portions', 'skillet10'], ['3 qt sauté pan with lid', 'for shallow frying and braising', 'sautePan3']] },
      sauce: { title: 'A 3-quart saucier', items: [['3 qt saucier', 'rounded walls, no corners for sauce to burn', 'saucier3'], ['2 qt saucepan', 'for grains and small batches', 'saucepan2'], ['3 qt sauté pan with lid', 'reduce and finish sauces with room to spare', 'sautePan3']] },
      batch: { title: 'An 8-quart stockpot', items: [['8 qt clad stockpot', 'thick base prevents scorching', 'stockpot8'], ['2 qt saucepan', 'for sides and reheating', 'saucepan2'], ['3 qt sauté pan with lid', 'for braises and one-pan dinners', 'sautePan3']] },
      all:   { title: 'A tri-ply starter set', items: [['5-piece tri-ply set', 'frying pan, sauté pan, saucepan & stockpot', 'starterSet'], ['12" tri-ply frying pan', 'your everyday workhorse', 'skillet12'], ['8 qt clad stockpot', 'pasta, soups and stocks', 'stockpot8']] },
    },
    tools: {
      sear:  { title: 'A turner & tongs duo', items: [['Fish spatula', 'thin, flexible, slides under anything', 'fishSpatula'], ['12" locking tongs', 'flip steaks with confidence', 'tongs'], ['Flat-edge spoon', 'scrapes up the fond for sauces', 'flatSpoon']] },
      sauce: { title: "A sauce-maker's toolkit", items: [['French whisk', 'narrow and nimble', 'frenchWhisk'], ['Flat-edge spoon', 'scrapes the fond', 'flatSpoon'], ['Fine-mesh sieve', 'for silky finishes', 'sieve']] },
      batch: { title: 'A batch-cooking kit', items: [['Large ladle', 'one-scoop portions', 'ladle'], ['Spider strainer', 'lift pasta and vegetables in one move', 'spider'], ['12" locking tongs', 'serve and toss', 'tongs']] },
      all:   { title: 'An everyday utensil set', items: [['Spatula, ladle & spoon set', 'one-piece, no seams to trap food', 'utensilSet'], ['12" locking tongs', 'the tool you will use most', 'tongs'], ['French whisk', 'eggs, dressings and sauces', 'frenchWhisk']] },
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
          <span class="picks__media" data-product-image="${key}"></span>
          <span class="picks__text"><strong>${n}</strong>: ${w}</span>
          <a class="amazon-btn" data-amazon="${key}">View on Amazon</a>
        </li>`).join('')}</ul>
      <a href="guides/">Browse all our steel guides →</a>
      <p class="finder__disclosure" data-affiliate-only hidden>As an Amazon Associate we earn from qualifying purchases.</p>`;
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
