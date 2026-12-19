// Brushed. — site interactions
(() => {
  // ----- Announcement bar -----
  const announce = document.getElementById('announce');
  announce?.querySelector('.announce__close').addEventListener('click', () => announce.remove());

  // ----- Mobile menu -----
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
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

  // ----- Steel Finder -----
  const picks = {
    cook: {
      sear:    { title: 'A 12" tri-ply frying pan', items: [['12" tri-ply skillet', 'big enough to sear without crowding'], ['Stainless tongs', 'grip without scratching'], ['Splatter screen', 'keeps your stovetop clean']] },
      sauce:   { title: 'A 3-quart saucier', items: [['3 qt saucier', 'rounded walls, no corners for sauce to burn'], ['2 qt saucepan', 'for grains and small batches'], ['French whisk', 'reaches every curve']] },
      batch:   { title: 'An 8-quart stockpot', items: [['8 qt clad stockpot', 'thick base prevents scorching'], ['Large ladle', 'portion soups cleanly'], ['Fine-mesh strainer', 'for clear stocks']] },
      stirfry: { title: 'A 14" stainless wok', items: [['14" flat-bottom wok', 'works on gas, electric and induction'], ['Wok spatula', 'curved edge follows the pan'], ['Spider strainer', 'lift and drain in one move']] },
      bake:    { title: 'A heavy-gauge steel sheet pan', items: [['Half-sheet pan', "won't warp at high heat"], ['Nesting mixing bowls', 'from whipping cream to bread dough'], ['Bench scraper', 'portions dough and cleans up']] },
      all:     { title: 'A 5-piece tri-ply starter set', items: [['10" frying pan', 'your everyday workhorse'], ['3 qt sauté pan with lid', 'braise, fry, simmer'], ['2 qt saucepan + 8 qt stockpot', 'the essentials, covered']] },
    },
    tools: {
      sear:    { title: 'A pro turner & tongs set', items: [['Fish spatula', 'thin, flexible, slides under anything'], ['12" locking tongs', 'flip steaks with confidence'], ['Probe thermometer', 'perfect doneness every time']] },
      sauce:   { title: 'A sauce-maker\'s toolkit', items: [['French whisk', 'narrow and nimble'], ['Flat-edge spoon', 'scrapes the fond'], ['Fine-mesh sieve', 'for silky finishes']] },
      batch:   { title: 'A batch-cooking kit', items: [['Large ladle', 'one-scoop portions'], ['Steel storage containers', 'fridge to freezer'], ['Colander', 'drain big batches fast']] },
      stirfry: { title: 'A wok tool trio', items: [['Wok spatula', 'curved for constant tossing'], ['Wok ladle', 'add sauces on the fly'], ['Spider strainer', 'perfect for blanching']] },
      bake:    { title: 'A baker\'s bundle', items: [['Nesting mixing bowls', 'set of 5, lightweight'], ['Measuring cups & spoons', 'engraved, never fade'], ['Balloon whisk', 'for meringues and creams']] },
      all:     { title: 'An everyday utensil set', items: [['Spatula, ladle & spoon set', 'one-piece, no seams to trap food'], ['Mixing bowls', 'nested to save space'], ['Box grater', 'cheese to zest']] },
    },
  };

  const form = document.getElementById('finderForm');
  const result = document.getElementById('finderResult');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const style = document.getElementById('cookStyle').value;
    const mode = form.querySelector('input[name="mode"]:checked').value;
    const pick = picks[mode][style];
    result.innerHTML = `
      <p class="eyebrow">Your match</p>
      <h3>Start with ${pick.title}</h3>
      <ul>${pick.items.map(([n, w]) => `<li><strong>${n}</strong>: ${w}</li>`).join('')}</ul>
      <a href="#guides">Read the full buying guide →</a>`;
    result.hidden = false;
    // re-trigger animation
    result.style.animation = 'none'; void result.offsetWidth; result.style.animation = '';
  });

  // ----- Guides carousel -----
  const carousel = document.getElementById('carousel');
  document.querySelectorAll('.carousel__nav .round-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = carousel.querySelector('.guide');
      const step = card.getBoundingClientRect().width + 20;
      carousel.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
    });
  });

  // ----- Newsletter -----
  const club = document.getElementById('clubForm');
  club.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('clubOk').hidden = false;
    club.querySelector('button').disabled = true;
  });
})();
