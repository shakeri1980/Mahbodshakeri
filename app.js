const STORAGE_KEY = 'flashcards_data';

let cards = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { word: 'Apple', meaning: 'سیب' },
  { word: 'Book', meaning: 'کتاب' },
  { word: 'Water', meaning: 'آب' },
];

let currentIndex = 0;
let sessionDone = 0;

const cardEl = document.getElementById('card');
const frontText = document.getElementById('front-text');
const backText = document.getElementById('back-text');
const progressText = document.getElementById('progress-text');
const cardList = document.getElementById('card-list');

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

function renderCard() {
  cardEl.classList.remove('flipped');

  if (cards.length === 0) {
    frontText.textContent = 'هیچ کارتی نیست';
    backText.textContent = 'کارت اضافه کن';
    progressText.textContent = '0 / 0';
    return;
  }

  if (currentIndex >= cards.length) currentIndex = 0;

  frontText.textContent = cards[currentIndex].word;
  backText.textContent = cards[currentIndex].meaning;
  progressText.textContent = `${sessionDone} / ${cards.length}`;
}

function renderList() {
  cardList.innerHTML = '';
  cards.forEach((c, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${c.word} — ${c.meaning}</span>
      <button class="delete-btn" data-index="${i}">حذف</button>`;
    cardList.appendChild(li);
  });

  cardList.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      cards.splice(Number(btn.dataset.index), 1);
      save();
      renderList();
      renderCard();
    });
  });
}

function nextCard() {
  sessionDone++;
  currentIndex = (currentIndex + 1) % cards.length;
  renderCard();
}

// رویدادها
document.getElementById('btn-flip').addEventListener('click', () => {
  cardEl.classList.toggle('flipped');
});

cardEl.addEventListener('click', () => {
  cardEl.classList.toggle('flipped');
});

document.getElementById('btn-know').addEventListener('click', nextCard);
document.getElementById('btn-unknown').addEventListener('click', nextCard);

document.getElementById('add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const word = document.getElementById('input-word').value.trim();
  const meaning = document.getElementById('input-meaning').value.trim();
  if (!word || !meaning) return;

  cards.push({ word, meaning });
  save();
  renderList();
  renderCard();

  e.target.reset();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  if (confirm('همه کارت‌ها حذف شوند؟')) {
    cards = [];
    currentIndex = 0;
    sessionDone = 0;
    save();
    renderList();
    renderCard();
  }
});

// شروع
renderCard();
renderList();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log('Service Worker ثبت شد ✅'))
    .catch(err => console.error('خطا:', err));
}