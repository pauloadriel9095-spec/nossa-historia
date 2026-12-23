const openButton = document.getElementById("openLetter");
const letter = document.getElementById("letterText");
openButton.addEventListener("click", () => {
  const isHidden = letter.hasAttribute("hidden");
  if (isHidden) {
    letter.removeAttribute("hidden");
    openButton.setAttribute("aria-expanded", "true");
    openButton.innerHTML = 'Fechar carta <span>♡</span>';
  } else {
    letter.setAttribute("hidden", "");
    openButton.setAttribute("aria-expanded", "false");
    openButton.innerHTML = 'Abrir minha carta <span>♥</span>';
  }
});