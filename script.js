const dialog = document.querySelector('#date-dialog');
const dateInput = document.querySelector('#start-date');
const timeInput = document.querySelector('#start-time');
const dateLabel = document.querySelector('#date-label');
const counterCaption = document.querySelector('#counter-caption');
const photoStoragePrefix = 'for-us-photo-';
const gate = document.querySelector('#welcome-gate');
const gateForm = document.querySelector('#gate-form');
const gateCode = document.querySelector('#gate-code');
const gateMessage = document.querySelector('#gate-message');
const wrongCodeModal = document.querySelector('#wrong-code-modal');
const tryAgainButton = document.querySelector('#try-again');
const surpriseMenu = document.querySelector('#surprise-menu');
const letterView = document.querySelector('#letter-view');
const letterBackdrop = document.querySelector('#letter-backdrop');
const letterStage = document.querySelector('#letter-stage');
const openEnvelope = document.querySelector('#open-envelope');
const postcard = document.querySelector('#postcard');
const musicPlayer = document.querySelector('#music-player');
const loveSong = document.querySelector('#love-song');
const musicToggle = document.querySelector('#music-toggle');
const songProgress = document.querySelector('#song-progress');
const songVolume = document.querySelector('#song-volume');
const playIcon = document.querySelector('#play-icon');
const currentTimeLabel = document.querySelector('#current-time');
const durationLabel = document.querySelector('#duration');

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

function syncMusicPlayer() {
  const playing = !loveSong.paused;
  musicPlayer.classList.toggle('is-playing', playing);
  playIcon.textContent = playing ? 'Ⅱ' : '▶';
  musicToggle.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} AMAZING`);
  currentTimeLabel.textContent = formatTime(loveSong.currentTime);
  durationLabel.textContent = formatTime(loveSong.duration);
  const progress = loveSong.duration ? (loveSong.currentTime / loveSong.duration) * 100 : 0;
  songProgress.value = String(progress);
  songProgress.style.background = `linear-gradient(to right,#1ed760 0%,#1ed760 ${progress}%,#5a5a5a ${progress}%,#5a5a5a 100%)`;
}

loveSong.volume = Number(songVolume.value);
musicToggle.addEventListener('click', () => {
  if (loveSong.paused) loveSong.play().catch(() => {});
  else loveSong.pause();
});
loveSong.addEventListener('play', syncMusicPlayer);
loveSong.addEventListener('pause', syncMusicPlayer);
loveSong.addEventListener('timeupdate', syncMusicPlayer);
loveSong.addEventListener('loadedmetadata', syncMusicPlayer);
loveSong.addEventListener('ended', syncMusicPlayer);
songProgress.addEventListener('input', () => {
  if (loveSong.duration) loveSong.currentTime = (Number(songProgress.value) / 100) * loveSong.duration;
  syncMusicPlayer();
});
songVolume.addEventListener('input', () => {
  loveSong.volume = Number(songVolume.value);
  const volume = Number(songVolume.value) * 100;
  songVolume.style.background = `linear-gradient(to right,#ddd 0%,#ddd ${volume}%,#5a5a5a ${volume}%,#5a5a5a 100%)`;
});

function heartRain() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelector('#heart-rain')?.remove();
  const layer = document.createElement('div');
  layer.id = 'heart-rain'; layer.className = 'heart-rain'; layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);
  for (let i = 0; i < 22; i++) {
    const heart = document.createElement('span');
    heart.className = 'rain-heart'; heart.textContent = ['♥', '♡', '♥', '❤'][i % 4];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty('--fall-time', `${2.8 + Math.random() * 1.8}s`);
    heart.style.setProperty('--fall-delay', `${Math.random() * 1.15}s`);
    heart.style.setProperty('--fall-drift', `${(Math.random() - .5) * 170}px`);
    heart.style.setProperty('--fall-spin', `${(Math.random() - .5) * 100}deg`);
    heart.style.fontSize = `${12 + Math.random() * 19}px`;
    layer.append(heart);
    heart.addEventListener('animationend', () => {
      heart.remove();
      if (!layer.childElementCount) layer.remove();
    }, { once: true });
  }
}

document.body.classList.add('gate-locked', 'mode-locked');
gateForm.addEventListener('submit', event => {
  event.preventDefault();
  if (gateCode.value === '2926') {
    gateMessage.textContent = 'Welcome to our little world ♡';
    musicPlayer.hidden = false;
    loveSong.play().catch(() => {});
    letterView.hidden = true;
    surpriseMenu.hidden = true;
    gate.classList.add('gate-opening');
    window.setTimeout(() => {
      gate.remove();
      document.body.classList.remove('gate-locked');
      surpriseMenu.hidden = false;
      document.querySelector('#choose-letter').focus({ preventScroll: true });
      heartRain();
    }, 850);
    return;
  }
  gate.classList.remove('gate-error');
  void gate.offsetWidth;
  gate.classList.add('gate-error');
  gateCode.value = '';
  document.querySelectorAll('.pin-dots span').forEach(dot => dot.classList.remove('filled'));
  wrongCodeModal.hidden = false;
  tryAgainButton.focus({ preventScroll: true });
});

tryAgainButton.addEventListener('click', () => {
  wrongCodeModal.hidden = true;
  gate.classList.remove('gate-error');
  gateCode.value = '';
  document.querySelectorAll('.pin-dots span').forEach(dot => dot.classList.remove('filled'));
  gateCode.focus({ preventScroll: true });
});

gateCode.addEventListener('input', () => {
  gateCode.value = gateCode.value.replace(/\D/g, '').slice(0, 4);
  const length = gateCode.value.length;
  document.querySelectorAll('.pin-dots span').forEach((dot, index) => dot.classList.toggle('filled', index < length));
  gate.classList.remove('gate-error');
  if (length === 4) gateForm.requestSubmit();
});

document.querySelectorAll('.keypad [data-key]').forEach(key => key.addEventListener('click', () => {
  const action = key.dataset.key;
  if (action === 'clear') gateCode.value = '';
  else if (action === 'delete') gateCode.value = gateCode.value.slice(0, -1);
  else if (gateCode.value.length < 4) gateCode.value += action;
  gateCode.dispatchEvent(new Event('input', { bubbles: true }));
}));
gateCode.focus({ preventScroll: true });

document.querySelector('#choose-letter').addEventListener('click', () => {
  surpriseMenu.hidden = true;
  letterView.hidden = false;
  letterStage.hidden = false;
  postcard.hidden = true;
  openEnvelope.classList.remove('is-opening');
  openEnvelope.disabled = false;
  openEnvelope.setAttribute('aria-expanded', 'false');
  openEnvelope.focus({ preventScroll: true });
  heartRain();
});

openEnvelope.addEventListener('click', () => {
  if (openEnvelope.disabled) return;
  openEnvelope.disabled = true;
  openEnvelope.setAttribute('aria-expanded', 'true');
  openEnvelope.classList.add('is-opening');
  window.setTimeout(() => {
    letterStage.hidden = true;
    postcard.hidden = false;
    document.querySelector('#letter-title').setAttribute('tabindex', '-1');
    document.querySelector('#letter-title').focus({ preventScroll: true });
    heartRain();
  }, 780);
});

document.querySelector('#letter-back').addEventListener('click', () => {
  letterView.hidden = true;
  surpriseMenu.hidden = false;
  letterStage.hidden = false;
  postcard.hidden = true;
  openEnvelope.classList.remove('is-opening');
  openEnvelope.disabled = false;
  openEnvelope.setAttribute('aria-expanded', 'false');
  document.querySelector('#choose-letter').focus({ preventScroll: true });
});

document.querySelector('#choose-pictures').addEventListener('click', () => {
  surpriseMenu.hidden = true;
  document.body.classList.remove('mode-locked');
  document.body.classList.add('pictures-only');
  window.scrollTo({ top: 0, behavior: 'instant' });
  heartRain();
});

document.querySelector('#pictures-return').addEventListener('click', () => {
  document.body.classList.remove('pictures-only');
  document.body.classList.add('mode-locked');
  surpriseMenu.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.querySelector('#choose-pictures').focus({ preventScroll: true });
  heartRain();
});

const savedBackground = localStorage.getItem('for-us-letter-background');
if (savedBackground) letterBackdrop.style.backgroundImage = `linear-gradient(#2c090350,#2c090350),url("${savedBackground}")`;

function localDateTime(date, time = '00:00') {
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute] = time.split(':').map(Number);
  return new Date(year, month - 1, day, hour || 0, minute || 0, 0);
}

function updateCounter() {
  const date = localStorage.getItem('for-us-date');
  const time = localStorage.getItem('for-us-time') || '00:00';
  const start = date && localDateTime(date, time);
  const now = new Date();
  if (!start || Number.isNaN(start.getTime()) || start > now) {
    ['days', 'hours', 'minutes', 'seconds'].forEach(id => document.getElementById(id).textContent = '—');
    return;
  }
  let remaining = Math.floor((now - start) / 1000);
  const days = Math.floor(remaining / 86400); remaining %= 86400;
  const hours = Math.floor(remaining / 3600); remaining %= 3600;
  const minutes = Math.floor(remaining / 60); const seconds = remaining % 60;
  document.querySelector('#days').textContent = days.toLocaleString();
  document.querySelector('#hours').textContent = String(hours).padStart(2, '0');
  document.querySelector('#minutes').textContent = String(minutes).padStart(2, '0');
  document.querySelector('#seconds').textContent = String(seconds).padStart(2, '0');
}

function refreshDateDisplay() {
  const date = localStorage.getItem('for-us-date');
  if (!date) return;
  const parsed = localDateTime(date);
  dateLabel.textContent = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(parsed);
  counterCaption.textContent = `Since ${new Intl.DateTimeFormat(undefined, { month: 'long', day: 'numeric', year: 'numeric' }).format(parsed)} — and every day is a favorite.`;
}

document.querySelector('#date-open').addEventListener('click', () => {
  dateInput.value = localStorage.getItem('for-us-date') || '';
  timeInput.value = localStorage.getItem('for-us-time') || '00:00';
  dialog.showModal();
});

document.querySelector('#date-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!dateInput.value) return;
  const selected = localDateTime(dateInput.value, timeInput.value);
  if (selected > new Date()) { dateInput.setCustomValidity('Choose a date in the past to start your counter.'); dateInput.reportValidity(); return; }
  dateInput.setCustomValidity('');
  localStorage.setItem('for-us-date', dateInput.value);
  localStorage.setItem('for-us-time', timeInput.value || '00:00');
  refreshDateDisplay(); updateCounter(); dialog.close();
});

document.querySelector('#date-open').addEventListener('click', () => dateInput.setCustomValidity(''));

function restorePhoto(card, key) {
  const saved = localStorage.getItem(photoStoragePrefix + key);
  if (!saved) {
    if (card.querySelector('img')) card.classList.add('has-photo');
    return;
  }
  card.querySelector('img')?.remove();
  const img = document.createElement('img'); img.src = saved; img.alt = card.dataset.photoSlot;
  card.prepend(img); card.classList.add('has-photo');
}

document.querySelectorAll('[data-photo-slot]').forEach((card, index) => restorePhoto(card, String(index)));

const reasons = [
  'The way you make even the quiet moments feel special.',
  'Your laugh is still my favorite sound.',
  'You make every place feel a little more like home.',
  'How you remember the little things that matter to me.',
  'The way we can be silly about absolutely anything.',
  'You make ordinary Tuesdays feel like our own little adventure.',
  'I can always be completely myself with you.',
  'Every new memory is better because I get to make it with you.'
];
let reasonIndex = 0;
document.querySelector('#reason-button').addEventListener('click', () => {
  const text = document.querySelector('#reason-text');
  const count = document.querySelector('#reason-count');
  text.style.opacity = '0';
  window.setTimeout(() => {
    reasonIndex = (reasonIndex + 1) % reasons.length;
    text.textContent = reasons[reasonIndex];
    count.textContent = `${String(reasonIndex + 1).padStart(2, '0')} / ${String(reasons.length).padStart(2, '0')}`;
    text.style.opacity = '1';
  }, 180);
});

function heartShower(origin) {
  const bounds = origin.getBoundingClientRect();
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  for (let i = 0; i < 14; i++) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart'; heart.textContent = ['♥', '♡', '❤'][i % 3];
    heart.style.left = `${centerX + (Math.random() - .5) * 90}px`;
    heart.style.top = `${centerY + (Math.random() - .5) * 24}px`;
    heart.style.fontSize = `${13 + Math.random() * 17}px`;
    heart.style.setProperty('--drift', `${(Math.random() - .5) * 110}px`);
    document.body.append(heart);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
  }
}

document.querySelector('#heart-button').addEventListener('click', event => heartShower(event.currentTarget));
document.querySelector('#send-love').addEventListener('click', event => heartShower(event.currentTarget));

refreshDateDisplay(); updateCounter(); window.setInterval(updateCounter, 1000);
