const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
}

const phrases = [
  "🇷🇺 Я люблю тебя", "🇬🇧 I love you", "🇫🇷 Je t'aime",
  "🇩🇪 Ich liebe dich", "🇪🇸 Te amo", "🇮🇹 Ti amo",
  "🇯🇵 愛してる", "🇰🇷 사랑해", "🇨🇳 我爱你",
  "🇹🇷 Seni seviyorum", "🇵🇹 Eu te amo", "🇬🇷 Σ' αγαπώ",
  "🇵🇱 Kocham cię", "🇺🇦 Я тебе кохаю", "🇸🇪 Jag älskar dig",
  "🇳🇱 Ik hou van jou", "🇸🇦 أحبك", "🇮🇳 मैं तुमसे प्यार करता हूँ"
];

const words = document.getElementById("words");
function showPhrases() {
  words.replaceChildren();
  phrases.forEach((phrase, index) => {
    const item = document.createElement("span");
    item.className = "word";
    item.textContent = phrase;
    item.style.animationDelay = `${index * 75}ms`;
    words.appendChild(item);
  });
}
showPhrases();

document.getElementById("again").addEventListener("click", () => {
  const heart = document.querySelector(".heart");
  heart.style.animation = "none";
  void heart.offsetWidth;
  heart.style.animation = "";
  showPhrases();
});

const sparkleLayer = document.querySelector(".sparkles");
for (let i = 0; i < 22; i++) {
  const star = document.createElement("span");
  star.className = "sparkle";
  star.textContent = "✦";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.fontSize = `${8 + Math.random() * 13}px`;
  star.style.animationDelay = `${Math.random() * 3}s`;
  sparkleLayer.appendChild(star);
}