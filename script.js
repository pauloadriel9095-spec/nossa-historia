const introScreen = document.getElementById("introScreen");
const enterButton = document.getElementById("enterSite");
const openButton = document.getElementById("openLetter");
const letter = document.getElementById("letterText");

enterButton.addEventListener("click", () => {
  introScreen.classList.add("is-hidden");
  document.body.classList.remove("locked");
});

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

/* Corações flutuantes contínuos, visíveis e leves para o celular. */
const heartsLayer = document.getElementById("heartsLayer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function createHeart() {
  if (reducedMotion || document.hidden || !heartsLayer) return;
  const heart = document.createElement("span");
  heart.className = "particle-heart";
  heart.textContent = Math.random() > 0.35 ? "♥" : "♡";
  heart.style.left = (3 + Math.random() * 94) + "vw";
  heart.style.fontSize = (14 + Math.random() * 17) + "px";
  heart.style.setProperty("--drift", (Math.random() * 150 - 75) + "px");
  heart.style.animationDuration = (7 + Math.random() * 5) + "s";
  heartsLayer.appendChild(heart);
  window.setTimeout(() => heart.remove(), 13000);
}
if (!reducedMotion) {
  for (let i = 0; i < 12; i++) window.setTimeout(createHeart, i * 260);
  window.setInterval(createHeart, 650);
}
