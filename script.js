const introScreen=document.getElementById("introScreen");
const enterButton=document.getElementById("enterSite");
const openButton=document.getElementById("openLetter");
const letter=document.getElementById("letterText");
const envelope=document.getElementById("envelope");
const playerWrap=document.getElementById("playerWrap");
const musicPlayer=document.getElementById("musicPlayer");
const nowPlaying=document.getElementById("nowPlaying");
const closePlayer=document.getElementById("closePlayer");

enterButton.addEventListener("click",()=>{
  introScreen.classList.add("is-hidden");
  document.body.classList.remove("locked");
});

function playTrack(id,start,title){
  const params=new URLSearchParams({autoplay:"1",start:String(start),rel:"0",playsinline:"1"});
  musicPlayer.src="https://www.youtube-nocookie.com/embed/"+id+"?"+params.toString();
  nowPlaying.textContent=title;
  playerWrap.hidden=false;
  playerWrap.scrollIntoView({behavior:"smooth",block:"center"});
}
document.querySelectorAll(".music-button").forEach(button=>{
  button.addEventListener("click",()=>{
    const start=Number(button.dataset.start||0);
    const title=start===62?"Nossa música — começando em 1:02 ❤️":"A música da nossa primeira foto ❤️";
    playTrack(button.dataset.video,start,title);
  });
});
closePlayer.addEventListener("click",()=>{
  musicPlayer.src="";
  playerWrap.hidden=true;
});

openButton.addEventListener("click",()=>{
  const closed=letter.hasAttribute("hidden");
  if(closed){
    envelope.classList.add("is-open");
    letter.removeAttribute("hidden");
    letter.classList.remove("is-opening");
    void letter.offsetWidth;
    letter.classList.add("is-opening");
    openButton.setAttribute("aria-expanded","true");
    openButton.innerHTML='Fechar minha carta <span>♡</span>';
    window.setTimeout(()=>letter.scrollIntoView({behavior:"smooth",block:"start"}),420);
  }else{
    letter.setAttribute("hidden","");
    letter.classList.remove("is-opening");
    envelope.classList.remove("is-open");
    openButton.setAttribute("aria-expanded","false");
    openButton.innerHTML='Abrir minha carta <span>♥</span>';
  }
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
