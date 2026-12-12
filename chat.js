'use strict';

// Party chat that stays open across games. Friends' replies are canned and simulated.
const DorakChat = (() => {
  const panel = document.querySelector('#chat');
  const list = document.querySelector('#chat-list');
  const form = document.querySelector('#chat-form');
  const input = form.querySelector('input');
  const toggle = document.querySelector('#chat-toggle');
  const badge = toggle.querySelector('b');
  const replies = ['يلا بينا!', 'Good one 😂', 'One more round?', 'I am winning this', 'Deal me in', 'ماشي'];
  let unread = 0;
  let onLine = () => {};

  function draw() {
    list.replaceChildren(...DorakParty.state.chat.map(line => {
      const item = document.createElement('li');
      if (line.who === 'You') item.className = 'mine-line';
      if (!line.who) item.className = 'system';
      if (line.who) {
        const who = document.createElement('strong');
        who.textContent = line.who;
        item.append(who);
      }
      const text = document.createElement('span');
      text.dir = 'auto';
      text.textContent = line.text;
      item.append(text);
      return item;
    }));
    list.scrollTop = list.scrollHeight;
    badge.textContent = unread || '';
  }

  function add(who, text) {
    DorakParty.addLine(who, text);
    if (who && who !== 'You' && panel.hidden) unread += 1;
    draw();
    if (who) onLine(who, text);
  }

  function open(show) {
    panel.hidden = !show;
    toggle.setAttribute('aria-expanded', String(show));
    if (show) {
      unread = 0;
      draw();
      input.focus();
    } else {
      toggle.focus();
    }
  }

  // A friend who is still in the party answers after a moment.
  function reply(chance = 1) {
    const present = DorakParty.lineup().filter(name => name !== 'You');
    if (!present.length || Math.random() > chance) return;
    const who = present[Math.floor(Math.random() * present.length)];
    setTimeout(() => {
      const recent = DorakParty.state.chat.slice(-8).map(line => line.text);
      const unused = replies.filter(text => !recent.includes(text));
      if (unused.length) add(who, unused[Math.floor(Math.random() * unused.length)]);
    }, 900 + Math.random() * 900);
  }

  function send(text) {
    add('You', text);
    reply();
  }

  toggle.addEventListener('click', () => open(panel.hidden));
  panel.querySelector('.close').addEventListener('click', () => open(false));
  panel.addEventListener('keydown', event => { if (event.key === 'Escape') open(false); });
  panel.querySelector('.reactions').addEventListener('click', event => {
    const control = event.target.closest('button');
    if (control) send(control.textContent);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    send(text);
  });

  return {
    draw, add, reply, open,
    listen(handler) { onLine = handler; },
    show(visible) {
      toggle.hidden = !visible;
      if (!visible) panel.hidden = true;
    },
  };
})();
