'use strict';

const main = document.querySelector('main');
const view = document.querySelector('#view');
const table = document.querySelector('#table');
const screen = document.querySelector('#screen');
const screenLabel = document.querySelector('#screen-label');
const announcement = document.querySelector('#announcement');
const hotspots = document.querySelector('#hotspots');
const toast = document.querySelector('#toast');
const soundToggle = document.querySelector('#sound');
const rules = DorakRules;
const gameNames = { estimation: 'Estimation', 'go-fish': 'Go Fish' };
const roomCode = 'DORAK';
const party = DorakParty;
const saved = party.state;
const suitSymbols = { S: '♠', H: '♥', C: '♣', D: '♦' };
const suitNames = { S: 'spades', H: 'hearts', C: 'clubs', D: 'diamonds' };
const rankNames = { A: 'ace', K: 'king', Q: 'queen', J: 'jack' };
const plurals = { A: 'Aces', K: 'Kings', Q: 'Queens', J: 'Jacks' };
const slow = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.5 : 1;

let selected = saved.selected;
let joined = saved.joined;
let stage = joined ? 'shelf' : 'cabinet';
let earned = [];        // points from the round just played
let error = '';
let game;
let picked = null;      // id of the raised card
let say = {};           // speech bubbles by seat
let message = '';
let busy = false;
let dealing = false;
let landed = null;      // seat whose card just reached the table
let winner = null;
let timers = [];

function button(label, action, extra = '') {
  return '<button type="button" data-action="' + action + '" ' + extra + '>' + label + '</button>';
}

const nameOf = card => (rankNames[card.rank] || card.rank) + ' of ' + suitNames[card.suit];
const many = rank => plurals[rank] || rank + 's';
const face = (card, extra = '') => '<img class="face" src="./assets/cards/' + card.id + '.webp" alt="' + nameOf(card) + '" draggable="false"' + extra + '>';
const avatar = name => '<img class="avatar" src="./assets/avatars/' + name.toLowerCase() + (party.guests.includes(name) ? '.svg' : '.png') + '" alt="">';

function partyLine() {
  return '<div class="party" aria-label="Party members">' + party.lineup().map(name => '<span>' + avatar(name) + name + '</span>').join('') + '</div>';
}

function setScreen(asset, caption) {
  const source = './assets/' + asset + '.jpg';
  if (screen.getAttribute('src') !== source) screen.src = source;
  screen.alt = caption;
  screenLabel.textContent = caption;
}

// Delayed steps are dropped when the player leaves the table.
function later(step, delay) {
  timers.push(setTimeout(step, delay * slow));
}

function stopTimers() {
  timers.forEach(clearTimeout);
  timers = [];
}

function note(text) {
  message = text;
  announcement.textContent = text;
}

function begin() {
  if (party.blocker(selected)) return;
  stopTimers();
  const names = party.lineup();
  game = selected === 'estimation' ? rules.dealEstimation(Math.random, names) : rules.dealFish(Math.random, names);
  earned = [];
  stage = 'match';
  picked = null;
  say = {};
  busy = false;
  winner = null;
  dealing = true;
  if (selected === 'estimation') {
    note('Spades are trump. How many of the 13 tricks will you win?');
    game.bids.forEach((bid, seat) => { if (seat) say[seat] = 'I bid ' + bid; });
  } else {
    note('Your turn. Pick a card, then pick the friend to ask.');
  }
  render();
  dealing = false;
  DorakFx.deal();
  window.scrollTo(0, 0);
}

/* ---------- Estimation ---------- */

function bid(value) {
  game.bids[0] = value;
  say = {};
  note('You lead the first trick. Pick a card.');
  render();
}

function playMine(id) {
  if (busy || !rules.playCard(game, 0, id)) return;
  picked = null;
  say = {};
  landed = 0;
  busy = true;
  DorakFx.card();
  note('');
  render();
  continueTrick();
}

function continueTrick() {
  if (game.table.length === 4) {
    later(finishTrick, 650);
  } else if (game.turn !== 0) {
    later(() => {
      const seat = game.turn;
      rules.playCard(game, seat, rules.botCard(game, seat));
      landed = seat;
      DorakFx.card();
      render();
      continueTrick();
    }, 550);
  } else {
    busy = false;
    const led = game.table[0]?.card.suit;
    note(!led ? 'You lead. Pick a card.'
      : game.hands[0].some(card => card.suit === led) ? 'Your turn. Follow ' + suitNames[led] + '.' : 'Your turn. You have no ' + suitNames[led] + ', so play any card.');
    render();
  }
}

function finishTrick() {
  winner = currentLeader();
  note(game.names[winner] + (winner === 0 ? ' take' : ' takes') + ' the trick.');
  render();
  later(() => {
    table.querySelector('.trick')?.classList.add('to' + winner);
    DorakFx.sweep();
  }, 700);
  later(() => {
    rules.resolveTrick(game);
    winner = null;
    landed = null;
    if (!game.hands[0].length) {
      busy = false;
      finishRound();
      if (game.bids[0] === game.tricks[0]) DorakFx.win();
    } else {
      continueTrick();
    }
  }, 1100);
}

function currentLeader() {
  const copy = { ...game, table: [...game.table], tricks: [...game.tricks], history: [...game.history] };
  return rules.resolveTrick(copy);
}

/* ---------- Go Fish ---------- */

function askMine(target) {
  if (busy) return;
  const card = game.hands[0].find(option => option.id === picked);
  if (!card) {
    note('Pick one of your cards first, then choose who to ask.');
    render();
    return;
  }
  runAsk(0, target, card.rank);
}

function runAsk(seat, target, rank) {
  busy = true;
  picked = null;
  say = { [seat]: game.names[target] + ', any ' + many(rank) + '?' };
  note(game.names[seat] + (seat ? ' asks ' : ' ask ') + (target ? game.names[target] : 'you') + ' for ' + many(rank) + '.');
  render();
  later(() => {
    const before = game.books.flat().length;
    const result = rules.fishAsk(game, seat, target, rank);
    say[target] = result.count ? 'Here: ' + result.count + '.' : 'Go fish!';
    note(game.history.slice(-(game.books.flat().length > before ? 2 : 1)).join(' '));
    DorakFx.card();
    if (game.books.flat().length > before) {
      DorakFx.set();
      if (seat) DorakChat.reply(0.25);
    }
    render();
    later(nextFishTurn, 950);
  }, 700);
}

function nextFishTurn() {
  const seat = rules.fishReady(game);
  say = {};
  if (seat === null) {
    busy = false;
    finishRound();
    if (game.books[0].length === Math.max(...game.books.map(book => book.length))) DorakFx.win();
  } else if (seat === 0) {
    busy = false;
    note('Your turn. Pick a card, then pick the friend to ask.');
    render();
  } else {
    const move = rules.botAsk(game, seat);
    runAsk(seat, move.target, move.rank);
  }
}

/* ---------- Table drawing ---------- */

function badge(seat) {
  if (selected === 'go-fish') return 'Sets ' + game.books[seat].length;
  return game.bids[seat] === null ? 'Your bid?' : 'Bid ' + game.bids[seat] + ' · Won ' + game.tricks[seat];
}

function plate(seat) {
  const active = stage === 'match' && game.turn === seat && game.table?.length !== 4 ? ' active' : '';
  return '<div class="plate' + active + '">' + avatar(game.names[seat]) + '<span><strong>' + game.names[seat] + '</strong><small>' + badge(seat) + '</small></span></div>';
}

function backs(seat) {
  const count = game.hands[seat].length;
  return '<div class="backs" style="--n:' + count + '" aria-label="' + count + ' cards">' +
    '<img src="./assets/cards/back.webp" alt="">'.repeat(count) + '</div>';
}

function seatBox(seat, place) {
  const bubble = say[seat] ? '<p class="bubble">' + say[seat] + '</p>' : '';
  const inner = plate(seat) + backs(seat) + bubble;
  if (selected === 'go-fish') {
    const off = busy || !game.hands[seat].length ? ' disabled' : '';
    return button(inner, 'ask', 'data-seat="' + seat + '" class="seat ' + place + (picked && !busy ? ' askable' : '') + '" data-value="' + seat + '" data-key="ask' + seat + '" aria-label="Ask ' + game.names[seat] + ', ' + game.hands[seat].length + ' cards"' + off);
  }
  return '<div class="seat ' + place + '" data-seat="' + seat + '">' + inner + '</div>';
}

function centre() {
  if (selected === 'go-fish') {
    const sets = game.names.map((name, seat) => game.books[seat].map(rank =>
      '<span class="book">' + face({ id: rank + 'S', rank, suit: 'S' }) + '<small>' + name + '</small></span>').join('')).join('');
    return '<div class="pond"><div class="pile">' + (game.deck.length ? '<img src="./assets/cards/back.webp" alt="">' : '') +
      '</div><p>' + game.deck.length + ' in the pond</p></div><div class="books" aria-label="Completed sets">' + sets + '</div>';
  }
  if (game.bids[0] === null) {
    return '<div class="bids" role="group" aria-label="Choose your bid"><h2>Your bid</h2>' +
      Array.from({ length: 14 }, (_, n) => button(String(n), 'bid', 'data-value="' + n + '" data-key="bid' + n + '" aria-label="Bid ' + n + '"')).join('') + '</div>';
  }
  return '<div class="trick">' + game.table.map(move => '<div class="played p' + move.player + (move.player === landed ? ' landing' : '') +
    (move.player === winner ? ' wins' : '') + '">' + face(move.card) + '</div>').join('') + '</div>';
}

function myHand() {
  const hand = game.hands[0];
  const playing = selected === 'estimation';
  const myTurn = !busy && game.turn === 0 && (!playing || game.bids[0] !== null);
  const legal = playing && game.table.length ? rules.legalCards(hand, game.table[0].card.suit) : hand;
  const chosen = hand.find(card => card.id === picked);
  const middle = (hand.length - 1) / 2;
  return '<div class="hand" style="--n:' + Math.max(hand.length, 2) + '" aria-label="Your hand">' + hand.map((card, i) => {
    const raised = chosen && (playing ? card.id === picked : card.rank === chosen.rank);
    const illegal = playing && myTurn && !legal.includes(card);
    return button(face(card), 'pick', 'class="card' + (raised ? ' raised' : '') + (illegal ? ' illegal' : '') + (dealing ? ' dealt' : '') +
      '" style="--i:' + i + ';--tilt:' + ((i - middle) * Math.min(2.4, 16 / hand.length)).toFixed(2) + 'deg;--drop:' + (Math.abs(i - middle) ** 2 * Math.min(1.4, 14 / hand.length ** 1.4)).toFixed(1) + 'px' +
      '" data-value="' + card.id + '" data-key="' + card.id + '" aria-pressed="' + Boolean(raised) + '"' + (illegal ? ' aria-disabled="true"' : ''));
  }).join('') + '</div>';
}

function actionButton() {
  if (selected === 'go-fish') return '';
  return button('Play card', 'play', 'class="primary go" data-key="go"' + (picked && !busy ? '' : ' disabled'));
}

function results() {
  const fish = selected === 'go-fish';
  const value = fish ? game.books.map(book => book.length) : game.tricks;
  const result = fish
    ? 'Most sets: ' + game.names.filter((_, i) => value[i] === Math.max(...value)).join(', ') + '.'
    : 'Your bid was ' + game.bids[0] + ' and you won ' + game.tricks[0] + '. ' + (game.bids[0] === game.tricks[0] ? 'You hit your bid.' : 'You missed your bid.');
  return '<div class="results"><h1>Round results</h1><p>' + result + '</p><table><thead><tr><th>Player</th>' +
    (fish ? '<th>Sets</th>' : '<th>Bid</th><th>Tricks</th>') + '<th>Points</th><th>Tonight</th></tr></thead><tbody>' +
    game.names.map((name, seat) => '<tr><th>' + name + '</th>' + (fish ? '' : '<td>' + game.bids[seat] + '</td>') + '<td>' + value[seat] + '</td><td>' +
      (earned[seat] > 0 ? '+' : '') + earned[seat] + '</td><td><b>' + saved.scores[name] + '</b></td></tr>').join('') +
    '</tbody></table><div class="actions">' + button('Switch games', 'shelf', 'class="primary"') + button('Play again', 'start') + button('Lobby', 'lobby') + '</div></div>';
}

function drawTable() {
  const key = document.activeElement?.dataset?.key;
  table.className = 'table ' + selected;
  const over = stage === 'results';
  const places = { 2: ['top'], 3: ['left', 'right'], 4: ['left', 'top', 'right'] }[game.names.length];
  table.innerHTML =
    '<div class="hud"><h2 class="title">' + (selected === 'estimation' ? '♠ Estimation ♦' : '♣ Go Fish ♥') + '</h2><span>' +
    (selected === 'estimation' ? 'Trump ' + suitSymbols[rules.trump] + ' · Trick ' + Math.min(game.history.length + 1, 13) + ' of 13' : 'Sets ' + game.books.flat().length + ' of ' + rules.fishRanks.length) +
    '</span>' + button('Leave', 'lobby', 'data-key="leave"') + '</div>' +
    '<div class="felt">' + places.map((place, i) => seatBox(i + 1, place)).join('') +
    '<div class="middle">' + (over ? results() : centre()) + '</div></div>' +
    '<p class="status">' + (over ? '' : message) + '</p>' +
    '<div class="mine">' + plate(0) + (say[0] ? '<p class="bubble">' + say[0] + '</p>' : '') + myHand() + (over ? '' : actionButton()) + '</div>';
  if (key) table.querySelector('[data-key="' + key + '"]')?.focus({ preventScroll: true });
}

/* ---------- Screens ---------- */

function render() {
  const playing = stage === 'match' || stage === 'results';
  main.classList.toggle('playing', playing);
  if (playing) main.classList.remove('dialog');
  table.hidden = !playing;
  DorakChat.show(joined);
  if (playing) {
    drawTable();
    return;
  }
  table.innerHTML = '';
  main.classList.toggle('dialog', stage === 'invite' || stage === 'lobby');
  hotspots.innerHTML = '';
  toast.textContent = '';
  switch (stage) {
    case 'cabinet':
      setScreen('cabinet', 'Dorak cabinet concept');
      hotspots.innerHTML = spot('Open card games', [665, 300, 267, 188], 'shelf', '', 'Open') +
        [[355, 278, 300, 210], [955, 305, 260, 185], [350, 540, 290, 205], [650, 545, 275, 205], [945, 545, 275, 205]].map(soon).join('');
      view.innerHTML = '<div><h1>Game Cabinet</h1><p>Open the glowing Card Games box.</p></div><div class="actions">' + button('Open card games', 'shelf', 'class="primary"') + '</div>';
      break;
    case 'shelf':
      setScreen('shelf', 'Dorak card games box concept');
      hotspots.innerHTML = spot('Play Estimation', [448, 373, 200, 183], 'select-game', 'estimation', 'Play') +
        spot('Play Go Fish', [655, 397, 167, 153], 'select-game', 'go-fish', 'Play') +
        spot('Play Estimation', [1342, 790, 296, 72], 'select-game', 'estimation', '') +
        spot('Back to cabinet', [498, 145, 70, 52], 'cabinet', '', '') +
        [[850, 397, 155, 153], [1022, 397, 163, 153], [425, 567, 195, 175], [635, 567, 180, 178], [845, 567, 180, 178], [1040, 567, 190, 178]].map(soon).join('');
      view.innerHTML = '<div><h1>Pick a game</h1><p>' + (joined ? 'Your party is still here.' : 'Estimation and Go Fish are ready to play.') + '</p></div>' +
        (joined ? partyLine() : '') + '<div class="actions">' + button('Estimation', 'select-game', 'data-value="estimation" class="primary"') +
        button('Go Fish', 'select-game', 'data-value="go-fish" class="primary"') + button('Back', 'cabinet') + '</div>';
      break;
    case 'invite':
      setScreen('shelf', 'Dorak card games box concept');
      view.innerHTML = '<div class="invite-head">' + avatar('Nour') + '<div><h1>Nour invited you</h1><p>to play ' + gameNames[selected] + '</p></div></div>' +
        '<p class="arabic" lang="ar" dir="rtl">نور عزمتك تلعب <bdi dir="ltr">' + gameNames[selected] + '</bdi></p>' +
        '<form id="join-form" class="fields"><label>Room code<input name="code" value="DORAK" maxlength="12" autocomplete="off" required></label>' +
        '<button class="primary" type="submit">Join game · <span lang="ar" dir="rtl">انضم للعبة</span></button></form>' +
        (error ? '<p class="note" role="alert">' + error + '</p>' : '') +
        '<div class="actions">' + button('Pick a different game', 'shelf') + '</div>';
      break;
    case 'lobby': {
      setScreen('shelf', 'Dorak card games box concept');
      const seats = party.lineup();
      const blocked = party.blocker(selected);
      const cards = seats.map((name, i) => '<div style="--i:' + i + '">' + avatar(name) + '<strong>' + name + '</strong><small>' +
        (i ? (party.guests.includes(name) ? 'Guest' : 'Ready ✓') : 'Leader') + '</small>' +
        (party.friends.includes(name) ? button('Remove', 'remove', 'class="tiny" data-value="' + name + '" aria-label="Remove ' + name + '"') : '') + '</div>');
      const away = saved.away.map(name => '<div class="gone">' + avatar(name) + '<strong>' + name + '</strong><small>Not here</small>' +
        button('Invite', 'invite-back', 'class="tiny" data-value="' + name + '" aria-label="Invite ' + name + ' back"') + '</div>');
      const entering = !view.querySelector('.seats');
      view.innerHTML = '<h1>' + gameNames[selected] + ' lobby</h1><p>Party <strong>' + roomCode + '</strong> · ' + seats.length + ' of 4 seats</p>' +
        '<div class="seats' + (entering ? ' entering' : '') + '">' + cards.concat(away).join('') + '</div>' +
        button('<span></span>Fill empty seats with other players', 'fill', 'class="switch" data-key="fill" role="switch" aria-checked="' + saved.fill + '"') +
        (blocked ? '<p class="note" role="alert">' + blocked + '</p>' : '') + scoreboard() +
        '<div class="actions">' + button('Start round', 'start', 'class="primary"' + (blocked ? ' disabled' : '')) +
        button('Pick another game', 'shelf') + button('New party', 'new-party') + '</div>' +
        '<p class="muted small">Friends and guests are simulated.</p>';
      break;
    }
  }
}

function scoreboard() {
  if (!saved.rounds) return '';
  const ranked = Object.entries(saved.scores).sort((a, b) => b[1] - a[1]);
  return '<div class="tonight"><h2>Tonight · ' + saved.rounds + (saved.rounds === 1 ? ' round' : ' rounds') + '</h2><ol>' +
    ranked.map(([name, score]) => '<li><span>' + name + '</span><b>' + score + '</b></li>').join('') + '</ol></div>';
}

// Clickable areas are measured on the 1672 × 941 concept art.
function spot(label, [x, y, width, height], action, value, tag) {
  return button(tag ? '<span>' + tag + '</span>' : '', action, 'class="hot' + (tag ? ' ready' : '') + '" aria-label="' + label + '"' + (value ? ' data-value="' + value + '"' : '') +
    ' style="left:' + (x / 16.72) + '%;top:' + (y / 9.41) + '%;width:' + (width / 16.72) + '%;height:' + (height / 9.41) + '%"');
}

function soon(box) {
  return spot('Coming soon', box, 'soon', '', '');
}

function act(event) {
  const control = event.target.closest('[data-action]');
  if (!control) return;
  const oldStage = stage;
  const { action, value } = control.dataset;
  if (action === 'soon') {
    toast.textContent = 'Coming soon';
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => { toast.textContent = ''; }, 1600);
    return;
  }
  switch (action) {
    case 'cabinet':
    case 'shelf':
    case 'lobby':
      stopTimers();
      stage = action;
      break;
    case 'select-game':
      selected = value;
      saved.selected = value;
      party.save();
      if (joined) DorakChat.add('', 'The party switched to ' + gameNames[value] + '.');
      error = '';
      stage = joined ? 'lobby' : 'invite';
      break;
    case 'start':
      begin();
      return;
    case 'remove':
      saved.away.push(value);
      party.save();
      DorakChat.add('', value + ' left the party.');
      break;
    case 'invite-back':
      saved.away = saved.away.filter(name => name !== value);
      party.save();
      DorakChat.add('', value + ' joined the party.');
      DorakChat.reply(0.7);
      break;
    case 'fill':
      saved.fill = !saved.fill;
      party.save();
      DorakChat.add('', saved.fill ? 'You opened empty seats to other players.' : 'The party is invite-only again.');
      break;
    case 'new-party':
      party.reset();
      joined = false;
      DorakChat.draw();
      stage = 'cabinet';
      break;
    case 'bid':
      bid(Number(value));
      return;
    case 'ask':
      askMine(Number(value));
      return;
    case 'play':
      playMine(picked);
      return;
    case 'pick': {
      if (busy || stage !== 'match' || control.getAttribute('aria-disabled')) return;
      // Tapping the raised card again plays it.
      if (selected === 'estimation') {
        if (game.bids[0] === null || game.turn !== 0) return;
        if (picked === value) { playMine(value); return; }
      }
      picked = picked === value ? null : value;
      render();
      return;
    }
  }
  render();
  if (oldStage !== stage) focusHeading();
  else view.querySelector('[data-key="' + control.dataset.key + '"]')?.focus();
}

view.addEventListener('click', act);
hotspots.addEventListener('click', act);
soundToggle.addEventListener('click', () => {
  DorakFx.muted = !DorakFx.muted;
  saved.muted = DorakFx.muted;
  party.save();
  showSound();
});
table.addEventListener('click', act);

view.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.target);
  if (String(data.get('code')).trim().toUpperCase() !== roomCode) {
    error = 'That code does not match this demo party. Try DORAK.';
    render();
    view.querySelector('input').focus();
    return;
  }
  joined = true;
  saved.joined = true;
  party.save();
  DorakChat.add('', 'You joined the party.');
  DorakChat.reply();
  stage = 'lobby';
  render();
  focusHeading();
});

function focusHeading() {
  const heading = (stage === 'results' ? table : view).querySelector('h1');
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}

function finishRound() {
  earned = party.record(game, selected);
  stage = 'results';
  render();
  focusHeading();
  DorakChat.reply(0.8);
}

function showSound() {
  soundToggle.textContent = DorakFx.muted ? 'Sound off' : 'Sound on';
  soundToggle.setAttribute('aria-pressed', String(!DorakFx.muted));
}

// A chat message also pops up over that player's seat, without redrawing the table.
DorakChat.listen((who, text) => {
  const seat = game?.names.indexOf(who);
  if (stage !== 'match' || seat === undefined || seat < 0) return;
  const target = seat ? table.querySelector('.felt [data-seat="' + seat + '"]') : table.querySelector('.mine');
  if (!target) return;
  target.querySelector('.bubble')?.remove();
  const bubble = document.createElement('p');
  bubble.className = 'bubble';
  bubble.dir = 'auto';
  bubble.textContent = text;
  target.append(bubble);
  setTimeout(() => bubble.remove(), 2200);
});

document.querySelector('#rules-open').addEventListener('click', () => document.querySelector('#rules').showModal());
DorakFx.muted = saved.muted;
showSound();
DorakChat.draw();
render();

// Fetch the art in the background so the first deal and screen change show at once.
addEventListener('load', () => {
  const cards = ['back'];
  for (const suit of 'CDHS') for (const rank of ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']) cards.push(rank + suit);
  for (const path of ['shelf.jpg', ...cards.map(id => 'cards/' + id + '.webp')]) new Image().src = './assets/' + path;
});
