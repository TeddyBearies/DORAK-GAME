'use strict';

const DorakRules = (() => {
  // Seat order is clockwise from the bottom of the table.
  const players = ['You', 'Karim', 'Nour', 'Salma'];
  const suits = ['S', 'H', 'C', 'D'];
  const allRanks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const fishRanks = ['7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const trump = 'S';

  function deck(ranks) {
    return suits.flatMap(suit => ranks.map(rank => ({
      rank, suit, id: rank + suit, value: allRanks.indexOf(rank) + 2,
    })));
  }

  function shuffle(cards, random) {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
  }

  function sortHand(hand) {
    return hand.sort((a, b) => suits.indexOf(a.suit) - suits.indexOf(b.suit) || b.value - a.value);
  }

  function botBid(hand) {
    const aces = hand.filter(card => card.rank === 'A').length;
    const kings = hand.filter(card => card.rank === 'K').length;
    const spades = hand.filter(card => card.suit === trump).length;
    return Math.round(aces + kings * 0.6 + Math.max(0, spades - 3) * 0.8);
  }

  function dealEstimation(random = Math.random, names = players) {
    const cards = shuffle(deck(allRanks), random);
    const hands = players.map(() => sortHand(cards.splice(0, 13)));
    return { names, hands, bids: [null, ...hands.slice(1).map(botBid)], tricks: [0, 0, 0, 0], turn: 0, table: [], history: [] };
  }

  function legalCards(hand, suit) {
    const following = hand.filter(card => card.suit === suit);
    return following.length ? following : hand;
  }

  function beats(card, best) {
    if (card.suit === best.suit) return card.value > best.value;
    return card.suit === trump;
  }

  function leading(table) {
    return table.reduce((best, move) => beats(move.card, best.card) ? move : best);
  }

  function playCard(game, seat, id) {
    if (game.turn !== seat || game.table.length >= 4 || game.bids[0] === null) return false;
    const card = legalCards(game.hands[seat], game.table[0]?.card.suit).find(option => option.id === id);
    if (!card) return false;
    game.hands[seat].splice(game.hands[seat].indexOf(card), 1);
    game.table.push({ player: seat, card });
    game.turn = (seat + 1) % 4;
    return true;
  }

  function resolveTrick(game) {
    if (game.table.length !== 4) return null;
    const winner = leading(game.table).player;
    game.tricks[winner] += 1;
    game.history.push(game.names[winner] + ' won trick ' + (game.history.length + 1) + '.');
    game.table = [];
    game.turn = winner;
    return winner;
  }

  // A simple opponent: win while short of its bid, otherwise throw low.
  function botCard(game, seat) {
    const options = [...legalCards(game.hands[seat], game.table[0]?.card.suit)].sort((a, b) => a.value - b.value);
    const hungry = game.tricks[seat] < game.bids[seat];
    if (!game.table.length) return (hungry ? options.at(-1) : options[0]).id;
    const best = leading(game.table).card;
    const winners = options.filter(card => beats(card, best));
    const losers = options.filter(card => !beats(card, best));
    if (hungry) return (winners[0] || options[0]).id;
    return (losers.at(-1) || options[0]).id;
  }

  function dealFish(random = Math.random, names = players) {
    const cards = shuffle(deck(fishRanks), random);
    const hands = names.map(() => sortHand(cards.splice(0, 5)));
    const game = { names, hands, deck: cards, books: names.map(() => []), turn: 0, history: [], asked: {}, finished: false };
    names.forEach((_, seat) => collectBooks(game, seat));
    return game;
  }

  function collectBooks(game, player) {
    for (const rank of fishRanks) {
      if (game.hands[player].filter(card => card.rank === rank).length === 4) {
        game.hands[player] = game.hands[player].filter(card => card.rank !== rank);
        game.books[player].push(rank);
        game.history.push(game.names[player] + ' completed the ' + rank + ' set.');
      }
    }
    game.finished = game.books.flat().length === fishRanks.length;
  }

  function draw(game, player) {
    const card = game.deck.shift();
    if (card) {
      game.hands[player].push(card);
      sortHand(game.hands[player]);
    }
    return card;
  }

  const hasOpponent = (game, player) => game.hands.some((hand, seat) => seat !== player && hand.length);

  // Draw or skip until the current player can ask somebody for a card.
  function fishReady(game) {
    for (let guard = 0; guard < 40 && !game.finished; guard++) {
      const player = game.turn;
      if (game.hands[player].length && hasOpponent(game, player)) return player;
      if (game.deck.length) {
        draw(game, player);
        collectBooks(game, player);
      } else {
        game.turn = (player + 1) % game.hands.length;
      }
    }
    return null;
  }

  function fishAsk(game, player, target, rank) {
    if (game.finished || player !== game.turn || player === target ||
        !game.hands[target]?.length || !game.hands[player].some(card => card.rank === rank)) return null;

    game.asked[rank] = player;
    const taken = game.hands[target].filter(card => card.rank === rank);
    if (taken.length) {
      game.hands[target] = game.hands[target].filter(card => card.rank !== rank);
      game.hands[player].push(...taken);
      sortHand(game.hands[player]);
      game.history.push(game.names[player] + ' got ' + taken.length + ' × ' + rank + ' from ' + game.names[target] + '.');
    } else {
      const drawn = draw(game, player);
      game.history.push(game.names[target] + ' said go fish. ' + (drawn ? game.names[player] + ' drew a card.' : 'The pond is empty.'));
      game.turn = (player + 1) % game.hands.length;
    }
    collectBooks(game, player);
    return { count: taken.length };
  }

  function botAsk(game, seat, random = Math.random) {
    const ranks = [...new Set(game.hands[seat].map(card => card.rank))];
    const open = game.hands.map((_, i) => i).filter(i => i !== seat && game.hands[i].length);
    const remembered = ranks.find(rank => open.includes(game.asked[rank]));
    const rank = remembered || ranks[Math.floor(random() * ranks.length)];
    const target = remembered ? game.asked[rank] : open[Math.floor(random() * open.length)];
    return { target, rank };
  }

  return {
    players, trump, fishRanks, dealEstimation, legalCards, playCard, resolveTrick, botCard,
    dealFish, fishReady, fishAsk, botAsk,
  };
})();

if (typeof module !== 'undefined') module.exports = DorakRules;
