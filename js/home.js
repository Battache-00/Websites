// Pan heat demo: the water-drop (Leidenfrost) test.
(function () {
  const slider = document.getElementById('heat');
  const button = document.getElementById('flick');
  const drops = document.getElementById('panDrops');
  const heatLayer = document.getElementById('panHeat');
  const status = document.getElementById('demoStatus');
  if (!slider || !button || !drops) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STAGES = [
    { max: 30, key: 'cold', text: 'Too cool. The water sits in a puddle and barely moves. Give the pan a few more minutes.' },
    { max: 55, key: 'warm', text: 'Not yet. The water sizzles, spreads and is gone in seconds. Keep heating and test again.' },
    { max: 85, key: 'ready', text: 'Ready. The water beads up and rolls around. Add your oil now.' },
    { max: 100, key: 'hot', text: 'Very hot. The beads skate fast. Turn the heat down a notch before the oil goes in, or it will smoke.' }
  ];

  const stageFor = (v) => STAGES.find((s) => v <= s.max);

  function paintSlider() {
    const v = Number(slider.value);
    slider.style.setProperty('--fill', v + '%');
    if (heatLayer) heatLayer.style.opacity = Math.max(0, (v - 70) / 30) * 0.4;
  }

  // Random point inside the cooking surface (percent of the pan box).
  function randomPoint(radius = 34) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * radius;
    return { x: 50 + Math.cos(a) * r, y: 50 + Math.sin(a) * r };
  }

  function makeDrop(p, flat) {
    const d = document.createElement('span');
    d.className = 'drop' + (flat ? ' drop--flat' : '');
    d.style.left = p.x + '%';
    d.style.top = p.y + '%';
    const size = 4 + Math.random() * 4;
    d.style.width = size + '%';
    drops.appendChild(d);
    return d;
  }

  function animateDrop(stage) {
    const start = randomPoint();
    const flat = stage === 'cold' || stage === 'warm';
    const d = makeDrop(start, flat);

    if (reduceMotion) {
      // Show the end state without movement.
      if (stage === 'warm') d.style.opacity = '0.5';
      if (stage === 'cold') d.style.scale = '1.8';
      return;
    }

    let anim;
    if (stage === 'cold') {
      anim = d.animate(
        [{ scale: 0.6, opacity: 0.9 }, { scale: 1.9, opacity: 0.8, offset: 0.15 }, { scale: 2, opacity: 0.6, offset: 0.85 }, { scale: 2, opacity: 0 }],
        { duration: 4500, easing: 'ease-out' }
      );
    } else if (stage === 'warm') {
      const jitter = [];
      for (let i = 0; i <= 10; i++) {
        jitter.push({
          scale: 1.6 - i * 0.15,
          opacity: 0.9 - i * 0.08,
          translate: `calc(-50% + ${(Math.random() - 0.5) * 6}px) calc(-50% + ${(Math.random() - 0.5) * 6}px)`
        });
      }
      anim = d.animate(jitter, { duration: 1600, easing: 'linear' });
    } else {
      const fast = stage === 'hot';
      const legs = 5;
      const frames = [{ left: start.x + '%', top: start.y + '%', scale: 0.4 }];
      for (let i = 1; i <= legs; i++) {
        const p = randomPoint();
        frames.push({ left: p.x + '%', top: p.y + '%', scale: 1 - (i / legs) * (fast ? 0.7 : 0.35) });
      }
      frames.push({ ...frames[frames.length - 1], scale: 0, opacity: 0 });
      anim = d.animate(frames, { duration: fast ? 2600 : 6000, easing: 'ease-in-out' });
    }
    anim.onfinish = () => d.remove();
  }

  function flick() {
    const stage = stageFor(Number(slider.value));
    if (reduceMotion) drops.replaceChildren();
    const count = 5 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      setTimeout(() => animateDrop(stage.key), reduceMotion ? 0 : i * 70);
    }
    status.textContent = stage.text;
  }

  slider.addEventListener('input', () => {
    paintSlider();
    status.textContent = 'Heat set. Flick in some water to see if the pan is ready.';
  });
  button.addEventListener('click', flick);

  paintSlider();
  flick();
})();
