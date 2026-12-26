import { about, education, experience, person, projects, skills } from '../content.js';

// A small command line. Output is an array of lines; a line can be text or a link.
export function mountTerminal(root, { open, leave }) {
  root.innerHTML = `<div class="log" role="log"></div>
    <form><label for="command">visitor:~ $</label><input id="command" autocomplete="off" autocapitalize="off" spellcheck="false" /></form>`;
  const log = root.querySelector('.log');
  const input = root.querySelector('input');
  const history = [];
  let at = 0;

  const go = (id, text) => () => {
    open(id);
    return [text];
  };
  const find = (name) => projects.find((p) => p.id === name) || (name && projects.find((p) => p.name.toLowerCase().includes(name)));
  const COMMANDS = {
    help: ['List the commands', () => Object.entries(COMMANDS).map(([k, [d]]) => `${k.padEnd(12)}${d}`)],
    about: ['Who I am', () => about],
    projects: ['List my projects', () => [...projects.map((p) => `${p.id.padEnd(12)}${p.name}`), 'Type open and a name, such as: open uber']],
    open: ['Open a project, such as open uber', (name) => {
      const p = find(name);
      if (!p) return [name ? `No project called ${name}. Type projects to see them all.` : 'Which one? Type projects to see them all.'];
      open(p.id);
      return [`Going to ${p.name}`];
    }],
    experience: ['Where I have worked', () => experience.map((e) => `${e.org}, ${e.role.toLowerCase()}, ${e.when}`)],
    education: ['Degree and certificates', () => education.map((e) => `${e.name}, ${e.org}, ${e.when}`)],
    skills: ['What I work with', () => skills.map(([k, v]) => `${k}: ${v}`)],
    resume: ['Go to my résumé', go('resume', 'Going to the résumé')],
    contact: ['How to reach me', () => [{ text: person.email, href: `mailto:${person.email}` }, { text: 'LinkedIn', href: person.linkedin }, { text: 'GitHub', href: person.github }]],
    flip: ['Play the coin flip game', go('coinflip', 'Going to the coin flip game')],
    clear: ['Clear the screen', () => { log.replaceChildren(); return []; }],
    exit: ['Go back to the desk', () => { leave(); return []; }],
  };

  function print(line, cls = '') {
    const p = document.createElement('p');
    p.className = cls;
    if (typeof line === 'string') p.textContent = line;
    else p.append(Object.assign(document.createElement('a'), { textContent: line.text, href: line.href, target: '_blank', rel: 'noopener' }));
    log.append(p);
  }

  root.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    input.value = '';
    if (!text) return;
    history.push(text);
    at = history.length;
    print(`visitor:~ $ ${text}`, 'typed');
    const [name, ...rest] = text.toLowerCase().split(/\s+/);
    const command = Object.hasOwn(COMMANDS, name) && COMMANDS[name];
    (command ? command[1](rest.join(' ')) : [`${name}: command not found. Type help to see what works.`]).forEach((l) => print(l));
    log.scrollTop = log.scrollHeight;
  });
  input.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    at = Math.max(0, Math.min(history.length, at + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[at] || '';
  });
  root.addEventListener('click', () => { if (!getSelection().toString()) input.focus({ preventScroll: true }); });
  print(`${person.name}, ${person.location}`);
  print('Type help to see the commands.');
}
