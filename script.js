const introScreen = document.getElementById("introScreen");
const enterButton = document.getElementById("enterSite");
const playerWrap = document.getElementById("playerWrap");
const musicPlayer = document.getElementById("musicPlayer");
const nowPlaying = document.getElementById("nowPlaying");
const closePlayer = document.getElementById("closePlayer");

function playTrack(videoId, startAt, label) {
  const params = new URLSearchParams({
    autoplay: "1",
    start: String(startAt || 0),
    rel: "0",
    playsinline: "1"
  });
  musicPlayer.src = `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
  nowPlaying.textContent = label;
  playerWrap.hidden = false;
  playerWrap.scrollIntoView({ behavior: "smooth", block: "center" });
}

enterButton.addEventListener("click", () => {
  introScreen.classList.add("is-hidden");
  document.body.classList.remove("locked");
  playTrack("YH_uPZDgAiQ", 0, "Nossa música — a foto e o nosso namoro ❤️");
});

document.querySelectorAll(".music-button").forEach((button) => {
  button.addEventListener("click", () => {
    const videoId = button.dataset.video;
    const startAt = Number(button.dataset.start || 0);
    const label = startAt === 62
      ? "Nossa música — começando em 1:02 ❤️"
      : "Nossa música — a foto e o nosso namoro ❤️";
    playTrack(videoId, startAt, label);
  });
});

closePlayer.addEventListener("click", () => {
  musicPlayer.src = "";
  playerWrap.hidden = true;
});

const openButton = document.getElementById("openLetter");
const letter = document.getElementById("letterText");
openButton.addEventListener("click", () => {
  const isHidden = letter.hasAttribute("hidden");
  if (isHidden) {
    letter.removeAttribute("hidden");
    openButton.setAttribute("aria-expanded", "true");
    openButton.innerHTML = 'Fechar minha carta <span>♡</span>';
    letter.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    letter.setAttribute("hidden", "");
    openButton.setAttribute("aria-expanded", "false");
    openButton.innerHTML = 'Abrir minha carta <span>♥</span>';
  }
});

document.body.classList.add("locked", "reveal-ready");
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));

const heartsLayer = document.getElementById("heartsLayer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function createHeart() {
  if (reducedMotion || document.hidden) return;
  const heart = document.createElement("span");
  heart.className = "particle-heart";
  heart.textContent = Math.random() > 0.45 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (10 + Math.random() * 15) + "px";
  heart.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
  heart.style.animationDuration = (9 + Math.random() * 7) + "s";
  heartsLayer.appendChild(heart);
  window.setTimeout(() => heart.remove(), 17000);
}
if (!reducedMotion) {
  for (let i = 0; i < 7; i++) window.setTimeout(createHeart, i * 450);
  window.setInterval(createHeart, 1150);
}
