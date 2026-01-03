// Pakistan offset from UTC (+5 hours)
const PAKISTAN_OFFSET = 5 * 60;

// Get current Pakistan time (safe method)
function getPakistanNow() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + PAKISTAN_OFFSET * 60000);
}

// Get Pakistan midnight (next 12:00 AM)
function getPakistanMidnight() {
  const pkNow = getPakistanNow();
  const midnight = new Date(pkNow);
  midnight.setHours(24, 0, 0, 0); // next midnight
  return midnight.getTime();
}

const targetTime = getPakistanMidnight();

// DOM elements
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const openBtn = document.getElementById("openBtn");

openBtn.style.display = "none";

// Countdown loop
const timer = setInterval(() => {
  const now = getPakistanNow().getTime();
  const diff = targetTime - now;

  if (diff <= 0) {
    clearInterval(timer);
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    openBtn.style.display = "inline-block";
    return;
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}, 1000);

// Button redirect
function goNext() {
  window.location.href = "signal.html";
}
