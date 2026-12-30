const STORAGE_KEY = 'flashcards_data';
const LANG_KEY = 'flashcards_lang';

// ===== ۲۰۰ لغت پیش‌فرض در ۲۰ دسته =====
const DEFAULT_CARDS = [
  // ۱. میوه‌ها
  { word: 'Apple', meaning: 'سیب' },
  { word: 'Banana', meaning: 'موز' },
  { word: 'Orange', meaning: 'پرتقال' },
  { word: 'Grape', meaning: 'انگور' },
  { word: 'Watermelon', meaning: 'هندوانه' },
  { word: 'Strawberry', meaning: 'توت‌فرنگی' },
  { word: 'Cherry', meaning: 'گیلاس' },
  { word: 'Peach', meaning: 'هلو' },
  { word: 'Pear', meaning: 'گلابی' },
  { word: 'Lemon', meaning: 'لیمو' },

  // ۲. حیوانات
  { word: 'Dog', meaning: 'سگ' },
  { word: 'Cat', meaning: 'گربه' },
  { word: 'Horse', meaning: 'اسب' },
  { word: 'Bird', meaning: 'پرنده' },
  { word: 'Fish', meaning: 'ماهی' },
  { word: 'Lion', meaning: 'شیر' },
  { word: 'Elephant', meaning: 'فیل' },
  { word: 'Tiger', meaning: 'ببر' },
  { word: 'Rabbit', meaning: 'خرگوش' },
  { word: 'Wolf', meaning: 'گرگ' },

  // ۳. رنگ‌ها
  { word: 'Red', meaning: 'قرمز' },
  { word: 'Blue', meaning: 'آبی' },
  { word: 'Green', meaning: 'سبز' },
  { word: 'Yellow', meaning: 'زرد' },
  { word: 'Black', meaning: 'سیاه' },
  { word: 'White', meaning: 'سفید' },
  { word: 'Purple', meaning: 'بنفش' },
  { word: 'Pink', meaning: 'صورتی' },
  { word: 'Brown', meaning: 'قهوه‌ای' },
  { word: 'Gray', meaning: 'خاکستری' },

  // ۴. اعداد
  { word: 'One', meaning: 'یک' },
  { word: 'Two', meaning: 'دو' },
  { word: 'Three', meaning: 'سه' },
  { word: 'Four', meaning: 'چهار' },
  { word: 'Five', meaning: 'پنج' },
  { word: 'Six', meaning: 'شش' },
  { word: 'Seven', meaning: 'هفت' },
  { word: 'Eight', meaning: 'هشت' },
  { word: 'Nine', meaning: 'نه' },
  { word: 'Ten', meaning: 'ده' },

  // ۵. افعال پرکاربرد
  { word: 'Go', meaning: 'رفتن' },
  { word: 'Come', meaning: 'آمدن' },
  { word: 'Eat', meaning: 'خوردن' },
  { word: 'Drink', meaning: 'نوشیدن' },
  { word: 'Sleep', meaning: 'خوابیدن' },
  { word: 'Read', meaning: 'خواندن' },
  { word: 'Write', meaning: 'نوشتن' },
  { word: 'Run', meaning: 'دویدن' },
  { word: 'Walk', meaning: 'راه رفتن' },
  { word: 'Speak', meaning: 'صحبت کردن' },

  // ۶. وسایل خانه
  { word: 'Door', meaning: 'در' },
  { word: 'Window', meaning: 'پنجره' },
  { word: 'Chair', meaning: 'صندلی' },
  { word: 'Table', meaning: 'میز' },
  { word: 'Bed', meaning: 'تخت' },
  { word: 'Book', meaning: 'کتاب' },
  { word: 'Pen', meaning: 'خودکار' },
  { word: 'Phone', meaning: 'تلفن' },
  { word: 'Key', meaning: 'کلید' },
  { word: 'Clock', meaning: 'ساعت' },

  // ۷. غذاها
  { word: 'Bread', meaning: 'نان' },
  { word: 'Rice', meaning: 'برنج' },
  { word: 'Milk', meaning: 'شیر' },
  { word: 'Water', meaning: 'آب' },
  { word: 'Tea', meaning: 'چای' },
  { word: 'Egg', meaning: 'تخم‌مرغ' },
  { word: 'Cheese', meaning: 'پنیر' },
  { word: 'Meat', meaning: 'گوشت' },
  { word: 'Soup', meaning: 'سوپ' },
  { word: 'Sugar', meaning: 'شکر' },

  // ۸. آب و هوا
  { word: 'Sun', meaning: 'خورشید' },
  { word: 'Moon', meaning: 'ماه' },
  { word: 'Star', meaning: 'ستاره' },
  { word: 'Cloud', meaning: 'ابر' },
  { word: 'Rain', meaning: 'باران' },
  { word: 'Snow', meaning: 'برف' },
  { word: 'Wind', meaning: 'باد' },
  { word: 'Sky', meaning: 'آسمان' },
  { word: 'Sea', meaning: 'دریا' },
  { word: 'Mountain', meaning: 'کوه' },

  // ۹. بدن
  { word: 'Head', meaning: 'سر' },
  { word: 'Eye', meaning: 'چشم' },
  { word: 'Ear', meaning: 'گوش' },
  { word: 'Nose', meaning: 'بینی' },
  { word: 'Mouth', meaning: 'دهان' },
  { word: 'Hand', meaning: 'دست' },
  { word: 'Foot', meaning: 'پا' },
  { word: 'Heart', meaning: 'قلب' },
  { word: 'Hair', meaning: 'مو' },
  { word: 'Tooth', meaning: 'دندان' },

  // ۱۰. خانواده
  { word: 'Father', meaning: 'پدر' },
  { word: 'Mother', meaning: 'مادر' },
  { word: 'Brother', meaning: 'برادر' },
  { word: 'Sister', meaning: 'خواهر' },
  { word: 'Son', meaning: 'پسر' },
  { word: 'Daughter', meaning: 'دختر' },
  { word: 'Grandfather', meaning: 'پدربزرگ' },
  { word: 'Grandmother', meaning: 'مادربزرگ' },
  { word: 'Uncle', meaning: 'عمو/دایی' },
  { word: 'Aunt', meaning: 'عمه/خاله' },

  // ۱۱. لباس‌ها
  { word: 'Shirt', meaning: 'پیراهن' },
  { word: 'Pants', meaning: 'شلوار' },
  { word: 'Shoes', meaning: 'کفش' },
  { word: 'Hat', meaning: 'کلاه' },
  { word: 'Socks', meaning: 'جوراب' },
  { word: 'Jacket', meaning: 'کاپشن' },
  { word: 'Dress', meaning: 'لباس زنانه' },
  { word: 'Gloves', meaning: 'دستکش' },
  { word: 'Scarf', meaning: 'شال گردن' },
  { word: 'Belt', meaning: 'کمربند' },

  // ۱۲. شهر و مکان‌ها
  { word: 'School', meaning: 'مدرسه' },
  { word: 'Hospital', meaning: 'بیمارستان' },
  { word: 'Market', meaning: 'بازار' },
  { word: 'Park', meaning: 'پارک' },
  { word: 'Street', meaning: 'خیابان' },
  { word: 'City', meaning: 'شهر' },
  { word: 'Village', meaning: 'روستا' },
  { word: 'House', meaning: 'خانه' },
  { word: 'Mosque', meaning: 'مسجد' },
  { word: 'Library', meaning: 'کتابخانه' },

  // ۱۳. حمل و نقل
  { word: 'Car', meaning: 'ماشین' },
  { word: 'Bus', meaning: 'اتوبوس' },
  { word: 'Train', meaning: 'قطار' },
  { word: 'Plane', meaning: 'هواپیما' },
  { word: 'Bicycle', meaning: 'دوچرخه' },
  { word: 'Ship', meaning: 'کشتی' },
  { word: 'Taxi', meaning: 'تاکسی' },
  { word: 'Metro', meaning: 'مترو' },
  { word: 'Truck', meaning: 'کامیون' },
  { word: 'Boat', meaning: 'قایق' },

  // ۱۴. مشاغل
  { word: 'Teacher', meaning: 'معلم' },
  { word: 'Doctor', meaning: 'دکتر' },
  { word: 'Engineer', meaning: 'مهندس' },
  { word: 'Driver', meaning: 'راننده' },
  { word: 'Farmer', meaning: 'کشاورز' },
  { word: 'Police', meaning: 'پلیس' },
  { word: 'Nurse', meaning: 'پرستار' },
  { word: 'Chef', meaning: 'آشپز' },
  { word: 'Pilot', meaning: 'خلبان' },
  { word: 'Worker', meaning: 'کارگر' },

  // ۱۵. ورزش
  { word: 'Football', meaning: 'فوتبال' },
  { word: 'Volleyball', meaning: 'والیبال' },
  { word: 'Basketball', meaning: 'بسکتبال' },
  { word: 'Swimming', meaning: 'شنا' },
  { word: 'Running', meaning: 'دویدن' },
  { word: 'Tennis', meaning: 'تنیس' },
  { word: 'Wrestling', meaning: 'کشتی' },
  { word: 'Boxing', meaning: 'بوکس' },
  { word: 'Cycling', meaning: 'دوچرخه‌سواری' },
  { word: 'Skiing', meaning: 'اسکی' },

  // ۱۶. موسیقی و هنر
  { word: 'Music', meaning: 'موسیقی' },
  { word: 'Song', meaning: 'آهنگ' },
  { word: 'Guitar', meaning: 'گیتار' },
  { word: 'Piano', meaning: 'پیانو' },
  { word: 'Painting', meaning: 'نقاشی' },
  { word: 'Dance', meaning: 'رقص' },
  { word: 'Movie', meaning: 'فیلم' },
  { word: 'Theater', meaning: 'تئاتر' },
  { word: 'Book', meaning: 'کتاب' },
  { word: 'Story', meaning: 'داستان' },

  // ۱۷. احساسات
  { word: 'Happy', meaning: 'خوشحال' },
  { word: 'Sad', meaning: 'غمگین' },
  { word: 'Angry', meaning: 'عصبانی' },
  { word: 'Tired', meaning: 'خسته' },
  { word: 'Hungry', meaning: 'گرسنه' },
  { word: 'Thirsty', meaning: 'تشنه' },
  { word: 'Afraid', meaning: 'ترسیده' },
  { word: 'Excited', meaning: 'هیجان‌زده' },
  { word: 'Calm', meaning: 'آرام' },
  { word: 'Surprised', meaning: 'شگفت‌زده' },

  // ۱۸. صفت‌های پرکاربرد
  { word: 'Big', meaning: 'بزرگ' },
  { word: 'Small', meaning: 'کوچک' },
  { word: 'Good', meaning: 'خوب' },
  { word: 'Bad', meaning: 'بد' },
  { word: 'New', meaning: 'جدید' },
  { word: 'Old', meaning: 'قدیمی' },
  { word: 'Fast', meaning: 'سریع' },
  { word: 'Slow', meaning: 'آهسته' },
  { word: 'Hot', meaning: 'داغ' },
  { word: 'Cold', meaning: 'سرد' },

  // ۱۹. زمان
  { word: 'Day', meaning: 'روز' },
  { word: 'Night', meaning: 'شب' },
  { word: 'Morning', meaning: 'صبح' },
  { word: 'Evening', meaning: 'عصر' },
  { word: 'Today', meaning: 'امروز' },
  { word: 'Tomorrow', meaning: 'فردا' },
  { word: 'Yesterday', meaning: 'دیروز' },
  { word: 'Week', meaning: 'هفته' },
  { word: 'Month', meaning: 'ماه' },
  { word: 'Year', meaning: 'سال' },

  // ۲۰. کلمات پرکاربرد
  { word: 'Yes', meaning: 'بله' },
  { word: 'No', meaning: 'نه' },
  { word: 'Hello', meaning: 'سلام' },
  { word: 'Goodbye', meaning: 'خداحافظ' },
  { word: 'Please', meaning: 'لطفاً' },
  { word: 'Thanks', meaning: 'ممنون' },
  { word: 'Sorry', meaning: 'ببخشید' },
  { word: 'Help', meaning: 'کمک' },
  { word: 'Love', meaning: 'عشق' },
  { word: 'Friend', meaning: 'دوست' },
];

let cards = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_CARDS;
let currentIndex = 0;
let sessionDone = 0;

// ===== المان‌ها =====
const cardEl = document.getElementById('card');
const frontText = document.getElementById('front-text');
const backText = document.getElementById('back-text');
const progressText = document.getElementById('progress-text');
const cardList = document.getElementById('card-list');
const langSelect = document.getElementById('lang-select');

// ===== ذخیره‌سازی =====
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

// ===== تلفظ صوتی =====
function speak(text, lang) {
  if (!('speechSynthesis' in window)) {
    alert('مرورگر شما از تلفظ صوتی پشتیبانی نمی‌کند');
    return;
  }

  speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang || langSelect.value;
  utter.rate = 0.9;
  utter.pitch = 1;

  const voices = speechSynthesis.getVoices();
  const match = voices.find(v => v.lang === utter.lang)
             || voices.find(v => v.lang.startsWith(utter.lang.split('-')[0]));
  if (match) utter.voice = match;

  speechSynthesis.speak(utter);
}

// ===== نمایش کارت =====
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

// ===== نمایش لیست =====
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

// ===== کارت بعدی =====
function nextCard() {
  sessionDone++;
  currentIndex = (currentIndex + 1) % cards.length;
  renderCard();
}

// ===== رویدادها =====
document.getElementById('btn-flip').addEventListener('click', () => {
  cardEl.classList.toggle('flipped');
});

cardEl.addEventListener('click', (e) => {
  if (e.target.classList.contains('speak-btn')) return;
  cardEl.classList.toggle('flipped');
});

document.getElementById('btn-know').addEventListener('click', nextCard);
document.getElementById('btn-unknown').addEventListener('click', nextCard);

// تلفظ کلمه
document.getElementById('btn-speak-front').addEventListener('click', (e) => {
  e.stopPropagation();
  if (cards[currentIndex]) speak(cards[currentIndex].word);
});

// تلفظ معنی
document.getElementById('btn-speak-back').addEventListener('click', (e) => {
  e.stopPropagation();
  if (cards[currentIndex]) speak(cards[currentIndex].meaning);
});

// افزودن کارت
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

// افزودن دسته‌ای
document.getElementById('btn-bulk-add').addEventListener('click', () => {
  const raw = document.getElementById('bulk-input').value.trim();
  if (!raw) return;

  const lines = raw.split('\n');
  let added = 0;

  lines.forEach(line => {
    const parts = line.split('|').map(s => s.trim());
    if (parts.length === 2 && parts[0] && parts[1]) {
      cards.push({ word: parts[0], meaning: parts[1] });
      added++;
    }
  });

  if (added > 0) {
    save();
    renderList();
    renderCard();
    document.getElementById('bulk-input').value = '';
    alert(`✅ ${added} کارت اضافه شد`);
  } else {
    alert('❌ فرمت درست نیست. هر خط باید «کلمه | معنی» باشد');
  }
});

// ریست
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

// زبان انتخابی
langSelect.value = localStorage.getItem(LANG_KEY) || 'en-US';
langSelect.addEventListener('change', () => {
  localStorage.setItem(LANG_KEY, langSelect.value);
});

// شروع
renderCard();
renderList();

// Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js')
    .then(() => console.log('Service Worker ثبت شد ✅'))
    .catch(err => console.error(err));
}