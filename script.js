const introScreen=document.getElementById("introScreen");
const enterButton=document.getElementById("enterSite");
const openButton=document.getElementById("openLetter");
const letter=document.getElementById("letterText");
const envelope=document.getElementById("envelope");
const closeLetterButton=document.getElementById("closeLetter");
const playerWrap=document.getElementById("playerWrap");
const musicPlayer=document.getElementById("musicPlayer");
const nowPlaying=document.getElementById("nowPlaying");
const closePlayer=document.getElementById("closePlayer");

enterButton.addEventListener("click",()=>{
  introScreen.classList.add("is-hidden");
  document.body.classList.remove("locked");
  // O clique em "Entrar" é a interação do visitante que permite tentar iniciar o áudio.
  playTrack("YH_uPZDgAiQ",66,"Amar você ❤️",false);
});

function playTrack(id,start,title,scroll=true){
  const params=new URLSearchParams({autoplay:"1",start:String(start),rel:"0",playsinline:"1"});
  musicPlayer.src="https://www.youtube-nocookie.com/embed/"+id+"?"+params.toString();
  nowPlaying.textContent=title;
  playerWrap.hidden=false;
  if(scroll) playerWrap.scrollIntoView({behavior:"smooth",block:"center"});
}
document.querySelectorAll(".music-button").forEach(button=>{
  button.addEventListener("click",()=>{
    const start=Number(button.dataset.start||0);
    const title=start===66?"Amar você ❤️":"Nossa música ❤️";
    playTrack(button.dataset.video,start,title);
  });
});
closePlayer.addEventListener("click",()=>{
  musicPlayer.src="";
  playerWrap.hidden=true;
});

let letterPlaceholder=null;
function closeLetter(){
  letter.classList.remove("is-modal-open","is-opening");
  letter.setAttribute("hidden","");
  if(letterPlaceholder&&letterPlaceholder.parentNode){
    letterPlaceholder.parentNode.insertBefore(letter,letterPlaceholder);
    letterPlaceholder.remove();
    letterPlaceholder=null;
  }
  envelope.classList.remove("is-open");
  document.body.classList.remove("letter-reading");
  openButton.setAttribute("aria-expanded","false");
  openButton.innerHTML='Abrir minha carta <span>♥</span>';
}
function openLetter(){
  if(!letterPlaceholder){
    letterPlaceholder=document.createComment("posição original da carta");
    letter.parentNode.insertBefore(letterPlaceholder,letter);
  }
  document.body.appendChild(letter);
  envelope.classList.add("is-open");
  letter.removeAttribute("hidden");
  letter.classList.add("is-modal-open");
  document.body.classList.add("letter-reading");
  letter.scrollTop=0;
  openButton.setAttribute("aria-expanded","true");
  openButton.innerHTML='Fechar minha carta <span>♡</span>';
}
openButton.addEventListener("click",()=>{
  if(letter.hasAttribute("hidden")) openLetter();
  else closeLetter();
});
closeLetterButton.addEventListener("click",closeLetter);
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&!letter.hasAttribute("hidden"))closeLetter();
});

document.body.classList.add("locked","reveal-ready");
const revealObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target);}
  });
},{threshold:.12});
document.querySelectorAll("[data-reveal]").forEach(el=>revealObserver.observe(el));

const heartsLayer=document.getElementById("heartsLayer");
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function createHeart(){
  if(reducedMotion||document.hidden||!heartsLayer)return;
  const heart=document.createElement("span");
  heart.className="particle-heart";
  heart.textContent=Math.random()>.3?"♥":"♡";
  heart.style.left=(2+Math.random()*96)+"vw";
  heart.style.fontSize=(12+Math.random()*18)+"px";
  heart.style.setProperty("--drift",(Math.random()*160-80)+"px");
  heart.style.animationDuration=(6+Math.random()*6)+"s";
  heartsLayer.appendChild(heart);
  window.setTimeout(()=>heart.remove(),13000);
}
if(!reducedMotion){
  for(let i=0;i<18;i++)window.setTimeout(createHeart,i*180);
  window.setInterval(createHeart,420);
}
