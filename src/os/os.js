import { about, education, experience, person, projects, skills } from '../content.js';
import { ditheredView } from '../scene/view.js';
import { chart, mountCharts } from './charts.js';
import { mountCoinFlip } from './coinflip.js';
import { icon } from './icons.js';
import { mountTerminal } from './terminal.js';

const outside = 'target="_blank" rel="noopener"';
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// The page inside the computer, top to bottom. The buttons on the left are
// made from the same list.
const SECTIONS = [
  { id: 'about', title: 'About me', html: aboutHtml },
  { id: 'projects', title: 'Projects', html: projectsHtml },
  { id: 'experience', title: 'Experience', html: experienceHtml },
  { id: 'resume', title: 'Résumé', html: resumeSection },
  { id: 'contact', title: 'Contact', html: contactHtml },
  { id: 'terminal', title: 'Terminal', html: () => '<h2>Terminal</h2><p>Prefer typing? This works too.</p><div class="term"></div>' },
];

export function createOS({ onLeave }) {
  const os = document.createElement('div');
  os.className = 'os off';
  os.innerHTML = `
    <div class="post" aria-hidden="true"></div>
    <div class="screen">
      <div class="menubar">
        <strong>${person.name}</strong><span class="where">${person.location}</span>
        <time></time>
        <button type="button" class="leave">Back to the desk</button>
      </div>
      <div class="desktop">
        <nav aria-label="Sections">${SECTIONS.map((s) => `
          <button type="button" data-open="${s.id}">${icon(s.id, 32)}<span>${s.title}</span></button>
          ${s.id === 'projects' ? `<div class="sub">${projects.map((p) => `<button type="button" data-open="${p.id}">${p.name}</button>`).join('')}</div>` : ''}`).join('')}</nav>
        <div class="reader" tabindex="0" role="region" aria-label="Portfolio">${SECTIONS.map((s) => `<section class="page" data-at="${s.id}">${s.html()}</section>`).join('')}</div>
      </div>
    </div>`;
  os.querySelector('.desktop').style.backgroundImage = `url(${ditheredView()})`;

  const nav = os.querySelector('nav');
  const reader = os.querySelector('.reader');
  const stops = [...reader.querySelectorAll('[data-at]')];
  const unscaled = (el) => {
    // offsetTop ignores the 3D transform, so jumps land exactly.
    let y = 0;
    for (let n = el; n && n !== reader; n = n.offsetParent) y += n.offsetTop;
    return y;
  };

  /* ---- scrolling ---- */
  let current = null;
  function mark(id) {
    if (id === current) return;
    current = id;
    const inProjects = id === 'projects' || projects.some((p) => p.id === id);
    nav.classList.toggle('in-projects', inProjects);
    for (const b of nav.querySelectorAll('button')) {
      const on = b.dataset.open === id;
      b.setAttribute('aria-current', on);
      b.classList.toggle('parent', inProjects && b.dataset.open === 'projects');
    }
    // Keep the current button in sight without moving anything else.
    const b = nav.querySelector('[aria-current="true"]');
    if (b.offsetTop < nav.scrollTop || b.offsetTop + b.offsetHeight > nav.scrollTop + nav.clientHeight) nav.scrollTop = b.offsetTop - nav.clientHeight / 2;
    if (b.offsetLeft < nav.scrollLeft || b.offsetLeft + b.offsetWidth > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = b.offsetLeft - 16;
  }
  function follow() {
    const line = reader.scrollTop + reader.clientHeight * 0.35;
    const now = stops.filter((s) => unscaled(s) <= line).pop() || stops[0];
    if (now.dataset.at === current) return;
    mark(now.dataset.at);
    if (!os.inert) history.replaceState(null, '', `#${current}`);
  }
  function open(id, { smooth = true } = {}) {
    const stop = stops.find((s) => s.dataset.at === id);
    if (!stop) return;
    reader.scrollTo({ top: id === stops[0].dataset.at ? 0 : unscaled(stop), behavior: smooth && !calm.matches ? 'smooth' : 'instant' });
  }
  reader.addEventListener('scroll', follow, { passive: true });

  /* ---- start-up ---- */
  const isOn = () => !os.classList.contains('off');
  function boot({ quick = false } = {}) {
    if (isOn()) return Promise.resolve();
    os.classList.remove('off');
    if (quick || calm.matches) return Promise.resolve();
    os.classList.add('booting');
    const post = os.querySelector('.post');
    const lines = ['Subrata CS-28', 'Memory check ........ ok', `Projects found ...... ${projects.length}`, 'Coffee .............. low', 'Opening portfolio'];
    return new Promise((done) => {
      let i = 0;
      const timer = setInterval(() => {
        if (i < lines.length) {
          post.append(Object.assign(document.createElement('p'), { textContent: lines[i++] }));
          return;
        }
        clearInterval(timer);
        os.classList.remove('booting');
        done();
      }, 400);
    });
  }

  /* ---- wiring ---- */
  const time = os.querySelector('time');
  const tick = () => { time.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
  tick();
  setInterval(tick, 20000);
  os.querySelector('.leave').addEventListener('click', onLeave);
  os.addEventListener('click', (event) => {
    const b = event.target.closest('[data-open]');
    if (b) open(b.dataset.open);
  });
  // The wheel scrolls the page even with the pointer over the buttons.
  nav.addEventListener('wheel', (event) => {
    if (nav.scrollHeight <= nav.clientHeight && nav.scrollWidth <= nav.clientWidth) reader.scrollTop += event.deltaY;
  }, { passive: true });

  mountCopy(reader.querySelector('[data-at="contact"]'));
  mountCoinFlip(reader.querySelector('.flip'));
  mountTerminal(reader.querySelector('.term'), { open, leave: onLeave });
  mark('about');

  return { el: os, reader, boot, open, isOn, ready: () => mountCharts(reader), focus: () => reader.focus({ preventScroll: true }) };
}

/* ---- sections ---- */
function aboutHtml() {
  return `<h2>Hi, I'm Carlton.</h2>
    ${about.map((p) => `<p>${p}</p>`).join('')}
    <h3>What I work with</h3>
    <dl class="facts">${skills.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}

function projectsHtml() {
  return `<h2>Projects</h2>${projects.map((p) => `<article data-at="${p.id}">${projectHtml(p)}</article>`).join('')}`;
}

function projectHtml(p) {
  return `<h3>${p.name}</h3>
    <p class="result">${p.result}</p>
    ${p.play ? '<div class="flip"></div>' : ''}
    ${p.chart ? chart(p.chart) : ''}
    ${(p.images || []).slice(0, 1).map(picture).join('')}
    ${p.body.map((t) => `<p>${t}</p>`).join('')}
    ${(p.images || []).slice(1).map(picture).join('')}
    <h4>${p.didTitle || 'What I did'}</h4><ul>${p.did.map((t) => `<li>${t}</li>`).join('')}</ul>
    <h4>Made with</h4><p>${p.tools}</p>
    ${p.site || p.repo ? `<div class="actions">
      ${p.site ? `<a class="button main" href="${p.site}" ${outside}>Open ${p.name}</a>` : ''}
      ${p.repo ? `<a class="button${p.site ? '' : ' main'}" href="${p.repo}" ${outside}>View code on GitHub</a>` : ''}</div>` : ''}`;
}

const picture = (i) => `<figure><img src="./${i.src}" width="${i.w}" height="${i.h}" alt="${i.alt}" loading="lazy" /><figcaption>${i.caption}</figcaption></figure>`;

function experienceHtml() {
  return `<h2>Experience</h2>
    ${experience.map((e) => `<div class="job"><h3>${e.org}</h3><p>${e.role}, ${e.when}</p><ul>${e.points.map((t) => `<li>${t}</li>`).join('')}</ul></div>`).join('')}
    <div class="job"><h3>Education</h3><dl class="facts wide">${education.map((e) => `<div><dt>${e.when}</dt><dd><strong>${e.name}</strong><br>${e.link ? `<a href="${e.link}" ${outside}>${e.org}, view certificate</a>` : e.org}</dd></div>`).join('')}</dl></div>`;
}

function resumeSection() {
  return `<h2>Résumé</h2><p>Everything above on one page.</p>
    <div class="actions"><a class="button main" href="./${person.resumePdf}" download>Download PDF</a><a class="button" href="./resume.html">Read it in the browser</a></div>`;
}

function contactHtml() {
  return `<h2>Say hello</h2>
    <p>Email is the best way to reach me.</p>
    <p class="email"><a href="mailto:${person.email}">${person.email}</a></p>
    <div class="actions"><button type="button" class="main copy">Copy email</button><a class="button" href="${person.linkedin}" ${outside}>LinkedIn</a><a class="button" href="${person.github}" ${outside}>GitHub</a></div>`;
}

function mountCopy(el) {
  const copy = el.querySelector('.copy');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      copy.textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren(el.querySelector('.email'));
      copy.textContent = 'Selected, press Ctrl+C';
    }
    setTimeout(() => { copy.textContent = 'Copy email'; }, 2500);
  });
}
