'use strict';

// ===== Navigation =====
const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.section).classList.add('active');
  });
});

// ===== Card Rendering =====
const SUITS = {
  spade:   { symbol: '♠', color: 'black' },
  heart:   { symbol: '♥', color: 'red'   },
  diamond: { symbol: '♦', color: 'red'   },
  club:    { symbol: '♣', color: 'black' },
};

function makeCard(rank, suit) {
  const s = SUITS[suit];
  const el = document.createElement('div');
  el.className = `card ${s.color}`;
  el.innerHTML = `
    <span class="rank-top">${rank}</span>
    <span class="suit-center">${s.symbol}</span>
    <span class="rank-bottom">${rank}</span>
  `;
  return el;
}

function renderCards(containerId, cards) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  cards.forEach(([rank, suit]) => container.appendChild(makeCard(rank, suit)));
}

// ===== Example Hands =====
const EXAMPLE_HANDS = {
  'royal-flush':     [['A','heart'], ['K','heart'], ['Q','heart'], ['J','heart'], ['10','heart']],
  'straight-flush':  [['9','spade'], ['8','spade'], ['7','spade'], ['6','spade'], ['5','spade']],
  'four-of-a-kind':  [['K','heart'], ['K','spade'], ['K','diamond'], ['K','club'], ['7','heart']],
  'full-house':      [['Q','spade'], ['Q','heart'], ['Q','diamond'], ['9','club'], ['9','heart']],
  'flush':           [['A','club'], ['J','club'], ['8','club'], ['5','club'], ['2','club']],
  'straight':        [['8','heart'], ['7','spade'], ['6','diamond'], ['5','club'], ['4','heart']],
  'three-of-a-kind': [['7','heart'], ['7','diamond'], ['7','club'], ['K','spade'], ['3','heart']],
  'two-pair':        [['J','heart'], ['J','club'], ['5','diamond'], ['5','spade'], ['A','heart']],
  'one-pair':        [['10','heart'], ['10','club'], ['A','spade'], ['K','diamond'], ['3','heart']],
  'high-card':       [['A','spade'], ['J','heart'], ['8','diamond'], ['5','club'], ['2','spade']],
};

// Render all hand examples
Object.entries(EXAMPLE_HANDS).forEach(([hand, cards]) => {
  renderCards(`cards-${hand}`, cards);
});

// ===== Rules: Community Card Demos =====
const FLOP_CARDS = [['K','heart'], ['7','diamond'], ['2','club']];
const TURN_CARDS = [...FLOP_CARDS, ['J','spade']];
const RIVER_CARDS = [...TURN_CARDS, ['A','heart']];

function renderCommunityCards(id, cards) {
  const container = document.getElementById(id);
  if (!container) return;
  container.innerHTML = '';
  cards.forEach(([rank, suit]) => container.appendChild(makeCard(rank, suit)));
}

renderCommunityCards('flop-cards', FLOP_CARDS);
renderCommunityCards('turn-cards', TURN_CARDS);
renderCommunityCards('river-cards', RIVER_CARDS);

// ===== Quiz =====
const HAND_NAMES = [
  'Royal Flush', 'Straight Flush', 'Four of a Kind', 'Full House',
  'Flush', 'Straight', 'Three of a Kind', 'Two Pair', 'One Pair', 'High Card',
];

const QUIZ_HANDS = [
  { label: 'Royal Flush',     cards: [['A','spade'], ['K','spade'], ['Q','spade'], ['J','spade'], ['10','spade']] },
  { label: 'Straight Flush',  cards: [['6','diamond'], ['5','diamond'], ['4','diamond'], ['3','diamond'], ['2','diamond']] },
  { label: 'Four of a Kind',  cards: [['A','heart'], ['A','spade'], ['A','diamond'], ['A','club'], ['9','heart']] },
  { label: 'Full House',      cards: [['10','heart'], ['10','spade'], ['10','diamond'], ['5','club'], ['5','heart']] },
  { label: 'Flush',           cards: [['K','heart'], ['9','heart'], ['7','heart'], ['4','heart'], ['2','heart']] },
  { label: 'Straight',        cards: [['J','club'], ['10','heart'], ['9','diamond'], ['8','spade'], ['7','heart']] },
  { label: 'Three of a Kind', cards: [['6','heart'], ['6','spade'], ['6','diamond'], ['Q','club'], ['4','heart']] },
  { label: 'Two Pair',        cards: [['A','heart'], ['A','club'], ['8','diamond'], ['8','spade'], ['K','heart']] },
  { label: 'One Pair',        cards: [['9','heart'], ['9','spade'], ['A','diamond'], ['K','club'], ['5','heart']] },
  { label: 'High Card',       cards: [['A','diamond'], ['Q','club'], ['9','spade'], ['6','heart'], ['2','diamond']] },
  { label: 'Flush',           cards: [['A','spade'], ['8','spade'], ['6','spade'], ['3','spade'], ['2','spade']] },
  { label: 'Straight',        cards: [['A','club'], ['2','heart'], ['3','diamond'], ['4','spade'], ['5','club']] },
  { label: 'Full House',      cards: [['K','heart'], ['K','diamond'], ['K','spade'], ['3','club'], ['3','heart']] },
  { label: 'Two Pair',        cards: [['J','heart'], ['J','diamond'], ['9','club'], ['9','spade'], ['2','heart']] },
  { label: 'Four of a Kind',  cards: [['5','heart'], ['5','spade'], ['5','diamond'], ['5','club'], ['K','heart']] },
  { label: 'One Pair',        cards: [['Q','heart'], ['Q','diamond'], ['7','spade'], ['4','club'], ['2','heart']] },
  { label: 'High Card',       cards: [['K','spade'], ['J','heart'], ['8','diamond'], ['5','club'], ['3','heart']] },
  { label: 'Three of a Kind', cards: [['J','heart'], ['J','spade'], ['J','diamond'], ['7','club'], ['2','heart']] },
];

let quizDeck = [];
let currentQuestion = null;
let scoreCorrect = 0;
let scoreTotal = 0;
let answered = false;

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function replenishDeck() {
  quizDeck = shuffleArray(QUIZ_HANDS);
}

function getWrongOptions(correct) {
  const pool = HAND_NAMES.filter(n => n !== correct);
  return shuffleArray(pool).slice(0, 3);
}

function nextQuestion() {
  if (quizDeck.length === 0) replenishDeck();
  currentQuestion = quizDeck.pop();
  answered = false;

  const handEl = document.getElementById('quiz-hand');
  handEl.innerHTML = '';
  currentQuestion.cards.forEach(([rank, suit]) => handEl.appendChild(makeCard(rank, suit)));

  document.getElementById('quiz-prompt').textContent = 'What poker hand is shown below?';
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('quiz-feedback').className = 'quiz-feedback';

  const options = shuffleArray([currentQuestion.label, ...getWrongOptions(currentQuestion.label)]);
  const optionsEl = document.getElementById('quiz-options');
  optionsEl.innerHTML = '';

  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleAnswer(opt, btn));
    optionsEl.appendChild(btn);
  });
}

function handleAnswer(selected, clickedBtn) {
  if (answered) return;
  answered = true;
  scoreTotal++;

  const allBtns = document.querySelectorAll('.quiz-option');
  allBtns.forEach(b => {
    b.disabled = true;
    if (b.textContent === currentQuestion.label) b.classList.add('correct');
  });

  const feedback = document.getElementById('quiz-feedback');
  if (selected === currentQuestion.label) {
    scoreCorrect++;
    clickedBtn.classList.add('correct');
    feedback.textContent = '✓ Correct!';
    feedback.className = 'quiz-feedback correct';
  } else {
    clickedBtn.classList.add('wrong');
    feedback.textContent = `✗ Wrong. The correct answer is ${currentQuestion.label}.`;
    feedback.className = 'quiz-feedback wrong';
  }

  document.getElementById('score-correct').textContent = scoreCorrect;
  document.getElementById('score-total').textContent = scoreTotal;

  // Auto-advance after 1.8s
  setTimeout(nextQuestion, 1800);
}

document.getElementById('reset-quiz').addEventListener('click', () => {
  scoreCorrect = 0;
  scoreTotal = 0;
  document.getElementById('score-correct').textContent = '0';
  document.getElementById('score-total').textContent = '0';
  replenishDeck();
  nextQuestion();
});

// Init quiz
replenishDeck();
nextQuestion();
