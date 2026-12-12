'use strict';

// Who is at the table, the night's scores and the party chat. All of it stays in this browser.
const DorakParty = (() => {
  const storeKey = 'dorak-demo';
  const friends = ['Karim', 'Nour', 'Salma'];
  const guests = ['Omar', 'Laila', 'Youssef'];
  const fresh = () => ({ joined: false, selected: 'go-fish', away: [], fill: false, scores: {}, rounds: 0, chat: [], muted: false });

  function load() {
    const state = fresh();
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey)) || {};
      state.joined = saved.joined === true;
      if (saved.selected === 'estimation') state.selected = 'estimation';
      if (Array.isArray(saved.away)) state.away = friends.filter(name => saved.away.includes(name));
      state.fill = saved.fill === true;
      state.muted = saved.muted === true;
      if (Number.isInteger(saved.rounds) && saved.rounds > 0) state.rounds = saved.rounds;
      for (const name of ['You', ...friends, ...guests]) {
        if (Number.isFinite(saved.scores?.[name])) state.scores[name] = saved.scores[name];
      }
      if (Array.isArray(saved.chat)) {
        state.chat = saved.chat.filter(line => typeof line?.who === 'string' && typeof line?.text === 'string').slice(-40);
      }
    } catch {
      // Blocked or damaged storage: start with a new party.
    }
    return state;
  }

  const state = load();

  function save() {
    try { localStorage.setItem(storeKey, JSON.stringify(state)); } catch { /* the demo still works without saving */ }
  }

  function reset() {
    Object.assign(state, fresh(), { muted: state.muted });
    save();
  }

  const members = () => ['You', ...friends.filter(name => !state.away.includes(name))];

  // Members first, then guests in the empty seats when the leader allows it.
  function lineup() {
    const seats = members();
    return state.fill ? seats.concat(guests.slice(0, 4 - seats.length)) : seats;
  }

  // Empty string when the game can start, otherwise the reason it cannot.
  function blocker(game) {
    const count = lineup().length;
    if (game === 'estimation' && count !== 4) {
      return 'Estimation needs exactly 4 players and you have ' + count + '. Invite a friend back or fill the empty seats.';
    }
    if (count < 2) return 'Go Fish needs 2 to 4 players. Invite a friend back or fill the empty seats.';
    return '';
  }

  function points(game, seat, kind) {
    if (kind === 'go-fish') return game.books[seat].length * 10;
    const gap = Math.abs(game.bids[seat] - game.tricks[seat]);
    return gap ? -gap : 10 + game.bids[seat];
  }

  function record(game, kind) {
    const earned = game.names.map((name, seat) => points(game, seat, kind));
    game.names.forEach((name, seat) => { state.scores[name] = (state.scores[name] || 0) + earned[seat]; });
    state.rounds += 1;
    save();
    return earned;
  }

  function addLine(who, text) {
    state.chat.push({ who, text });
    state.chat = state.chat.slice(-40);
    save();
  }

  return { state, friends, guests, save, reset, members, lineup, blocker, points, record, addLine };
})();

if (typeof module !== 'undefined') module.exports = DorakParty;
