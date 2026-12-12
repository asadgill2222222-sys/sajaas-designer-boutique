const menu = document.getElementById('menu');
const opener = document.querySelector('.toggle');
const closer = menu.querySelector('button');

opener.addEventListener('click', () => {
  menu.showModal();
  opener.setAttribute('aria-expanded', 'true');
  menu.scrollTop = 0;
  menu.querySelector('nav [aria-current]').focus({preventScroll: true});
});
closer.addEventListener('click', () => menu.close());
menu.addEventListener('click', event => {
  if (event.target === menu && event.clientX < menu.getBoundingClientRect().left) menu.close();
});
menu.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const links = menu.querySelectorAll('a');
  const last = links[links.length - 1];
  const forward = !event.shiftKey && event.target === last;
  const backward = event.shiftKey && event.target === closer;
  if (forward || backward) {
    event.preventDefault();
    (forward ? closer : last).focus();
  }
});
menu.addEventListener('close', () => {
  opener.setAttribute('aria-expanded', 'false');
  opener.focus({preventScroll: true});
});

const hero = document.querySelector('.hero');
const header = document.querySelector('header');
const contact = document.querySelector('a.float');
function setReadingMode() {
  const reading = hero.getBoundingClientRect().bottom <= 0;
  header.classList.toggle('past-hero', reading);
  if (contact) {
    contact.toggleAttribute('inert', !reading);
    contact.hidden = !reading;
  }
}
new IntersectionObserver(setReadingMode, {threshold:[0,0.001]}).observe(hero);
addEventListener('pageshow', setReadingMode);
setReadingMode();

const landscape = hero.querySelector('source');
if (landscape) {
  const photo = hero.querySelector('img');
  const match = matchMedia(landscape.media);
  const describe = () => {
    photo.alt = match.matches ? photo.dataset.wideAlt : photo.dataset.mobileAlt;
  };
  match.addEventListener('change', describe);
  describe();
}

// Only expose the tab controls once all panels can respond to the keyboard.
const tabs = document.querySelector('.tabs');
if (tabs) {
  const buttons = [...tabs.children];
  const panels = buttons.map(btn => document.getElementById(btn.getAttribute('aria-controls')));
  const select = active => {
    buttons.forEach((button,index) => {
      button.setAttribute('aria-selected', String(index === active));
      button.tabIndex = index === active ? 0 : -1;
      panels[index].hidden = index !== active;
    });
  };
  tabs.setAttribute('role','tablist');
  tabs.setAttribute('aria-label','Fabric and embellishment');
  buttons.forEach((button, index) => {
    button.setAttribute('role','tab');
    panels[index].setAttribute('role','tabpanel');
    panels[index].setAttribute('aria-labelledby', button.id);
    panels[index].tabIndex = 0;
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', event => {
      const target = {Home:0, End:buttons.length - 1, ArrowRight:index + 1, ArrowLeft:index - 1}[event.key];
      if (!Number.isInteger(target)) return;
      event.preventDefault();
      const next = (target + buttons.length) % buttons.length;
      select(next);
      buttons[next].focus();
    });
  });
  select(0);
  tabs.hidden = false;
}

for (const controls of document.querySelectorAll('.controls')) {
  const [back, forward] = controls.children;
  const reel = document.getElementById(back.getAttribute('aria-controls'));
  // Keep the next fabric visible as a swipe cue without cutting through its title.
  if (reel.id === 'wardrobe') {
    const frames = new IntersectionObserver(entries => {
      for (const {target,intersectionRatio} of entries) {
        target.classList.toggle('partial', intersectionRatio < .98);
      }
    }, {root: reel, threshold: .98});
    for (const item of reel.children) frames.observe(item);
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function refresh() {
    const limit = reel.scrollWidth - reel.clientWidth;
    controls.hidden = limit <= 2;
    back.disabled = reel.scrollLeft <= 1;
    forward.disabled = reel.scrollLeft >= limit - 1;
    reel.tabIndex = controls.hidden ? -1 : 0;
  }
  for (const button of [back,forward]) {
    button.addEventListener('click', () => {
      const limit = reel.scrollWidth - reel.clientWidth;
      const start = reel.firstElementChild.offsetLeft;
      const stops = [...reel.children].map(child => Math.min(limit, child.offsetLeft - start));
      const left = button === back
        ? stops.reverse().find(x => x < reel.scrollLeft - 2) ?? 0
        : stops.find(x => x > reel.scrollLeft + 2) ?? limit;
      reel.scrollTo({left, behavior: motion.matches ? 'instant' : 'smooth'});
    });
  }
  new ResizeObserver(refresh).observe(reel);
  reel.addEventListener('scroll', refresh, {passive:true});
  refresh();
}
