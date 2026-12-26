import { deskObjects, person } from './content.js';
import { createOS } from './os/os.js';

const stage = document.querySelector('#stage');
const hud = document.querySelector('#hud');
const labels = document.querySelector('#labels');
const full = document.querySelector('#full');
document.querySelector('#tagline').textContent = person.tagline;

let room = null;
const os = createOS({ onLeave: leave });
os.el.inert = true;

const INTRO_HOLD = 1300; // how long the desk is shown before the camera moves in
let intro = 0;

// Move into the computer's screen, and go to a section if asked.
async function sit(target, { instant = false, time } = {}) {
  clearTimeout(intro);
  if (document.body.classList.contains('sitting')) {
    if (target) os.open(target);
    return;
  }
  document.body.classList.add('sitting');
  room?.setPower(true);
  const booting = os.boot({ quick: instant || !!target });
  if (target) os.open(target, { smooth: false });
  await room?.go('screen', { instant, time });
  if (!document.body.classList.contains('sitting')) return;
  fit();
  await booting;
  os.ready();
  os.el.inert = false;
  if (target) os.open(target, { smooth: false });
  os.focus();
}

function leave() {
  if (!room) return;
  document.body.classList.remove('sitting');
  document.body.classList.add('at-desk');
  os.el.inert = true;
  moveScreen(room.holder);
  full.hidden = true;
  room.go('room');
  history.replaceState(null, '', location.pathname + location.search);
  document.querySelector('#power').focus({ preventScroll: true });
}

// Moving an element resets its scroll, so put the reader back where it was.
function moveScreen(parent) {
  if (os.el.parentElement === parent) return;
  const { scrollTop } = os.reader;
  parent.append(os.el);
  os.reader.scrollTop = scrollTop;
}

// On small windows the monitor would be too tiny to read, so the desktop
// takes the whole window instead.
function fit() {
  const sitting = document.body.classList.contains('sitting');
  const useFull = !room || (sitting && room.needsFullscreen);
  const parent = useFull ? full : room.holder;
  moveScreen(parent);
  full.hidden = !useFull;
}

const fromHash = () => location.hash.slice(1).replace(/[^a-z]/g, '');

async function init() {
  document.querySelector('#power').addEventListener('click', () => sit());
  addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('sitting') && !os.el.inert) leave();
  });
  // Scrolling down at the desk also moves into the computer.
  let touchY = 0;
  stage.addEventListener('wheel', (event) => { if (event.deltaY > 0 && room?.mode === 'room') sit(); }, { passive: true });
  stage.addEventListener('touchstart', (event) => { touchY = event.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchmove', (event) => { if (touchY - event.touches[0].clientY > 40 && room?.mode === 'room') sit(); }, { passive: true });
  addEventListener('hashchange', () => { if (fromHash()) sit(fromHash()); });

  try {
    await Promise.all(['400 20px "Jersey 15"', '500 20px "IBM Plex Sans"'].map((f) => document.fonts.load(f)));
    const { createRoom } = await import('./scene/room.js');
    room = createRoom(stage, os.el, { onPick: (what) => sit(deskObjects.find((d) => d.object === what)?.project) });
  } catch (error) {
    // No WebGL: go straight to the desktop.
    console.warn('3D room unavailable', error);
    document.body.classList.add('flat');
    sit(fromHash() || undefined, { instant: true });
    return;
  }

  for (const d of deskObjects) {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `<span>${d.label}</span>`;
    b.dataset.object = d.object;
    b.addEventListener('click', () => sit(d.project));
    labels.append(b);
  }
  const place = () => {
    for (const b of labels.children) {
      const { x, y } = room.project(b.dataset.object);
      b.style.transform = `translate(${x}px, ${y}px) translate(-50%, -100%)`;
      b.hidden = x < 20 || x > innerWidth - 20;
      b.classList.toggle('flip-left', x > innerWidth - 150);
      b.classList.toggle('flip-right', x < 150);
    }
  };
  room.onRender(place);
  place();
  stage.addEventListener('hoverobject', (event) => {
    for (const b of labels.children) b.classList.toggle('on', b.dataset.object === event.detail);
  });
  addEventListener('resize', fit);
  document.body.classList.add('ready');
  // Arriving by a link to a section skips the intro.
  if (fromHash()) {
    sit(fromHash(), { instant: true });
    return;
  }
  intro = setTimeout(() => sit(undefined, { time: 2800 }), INTRO_HOLD);
}

init();
