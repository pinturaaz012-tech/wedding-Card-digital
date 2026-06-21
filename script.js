script.js — Part 1

/* ==========================
ELEMENTS
========================== */

const welcomeScreen = document.getElementById("welcomeScreen");

const mainInvitation = document.getElementById("mainInvitation");

const openInvitation = document.getElementById("openInvitation");

const music = document.getElementById("bgMusic");

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const mapBtn = document.getElementById("mapBtn");
const rsvpBtn = document.getElementById("rsvpBtn");

/* ==========================
OPEN INVITATION
========================== */

openInvitation.addEventListener("click",()=>{

welcomeScreen.style.opacity="0";

welcomeScreen.style.transition="1s";

setTimeout(()=>{

welcomeScreen.style.display="none";

mainInvitation.style.display="flex";

},1000);

/* Background Music */

music.play().catch(()=>{});

/* Confetti */

confetti({

particleCount:250,

spread:180,

origin:{y:.6}

});

});

/* ==========================
COUNTDOWN
========================== */

const weddingDate=new Date("July 11, 2026 12:00:00").getTime();

function updateCountdown(){

const now=new Date().getTime();

const distance=weddingDate-now;

if(distance<0){

days.innerHTML="00";
hours.innerHTML="00";
minutes.innerHTML="00";
seconds.innerHTML="00";

return;

}

days.innerHTML=Math.floor(distance/(1000*60*60*24));

hours.innerHTML=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

minutes.innerHTML=Math.floor((distance%(1000*60*60))/(1000*60));

seconds.innerHTML=Math.floor((distance%(1000*60))/1000);

}

updateCountdown();

setInterval(updateCountdown,1000);
script.js — Part 2

/* ==========================
FLOATING PETALS
========================== */

const petals=document.querySelector(".petals");

function createPetal(){

const petal=document.createElement("span");

petal.style.left=Math.random()*100+"%";

const size=Math.random()*15+12;

petal.style.width=size+"px";
petal.style.height=size+"px";

petal.style.animationDuration=(Math.random()*6+8)+"s";

petal.style.opacity=Math.random();

petals.appendChild(petal);

setTimeout(()=>{

petal.remove();

},15000);

}

setInterval(createPetal,350);

/* ==========================
GOOGLE MAP
========================== */

mapBtn.addEventListener("click",()=>{

window.open(

"https://maps.google.com",

"_blank"

);

});

/* ==========================
WHATSAPP RSVP
========================== */

rsvpBtn.addEventListener("click",()=>{

const message=encodeURIComponent(

"🙏 Thank you for the invitation.\n\nCongratulations Vivek ❤️ Neha.\n\nI will try my best to attend your wedding."

);

window.open(

"https://wa.me/919999999999?text="+message,

"_blank"

);

});

/* ==========================
MUSIC BUTTON
========================== */

const musicButton=document.createElement("button");

musicButton.innerHTML="🎵";

musicButton.className="musicButton";

document.body.appendChild(musicButton);

musicButton.onclick=()=>{

if(music.paused){

music.play();

musicButton.innerHTML="⏸";

}else{

music.pause();

musicButton.innerHTML="🎵";

}

};
script.js — Part 3 (Final)

/* ==========================
CARD ANIMATION
========================== */

window.addEventListener("load",()=>{

const card=document.querySelector(".card");

card.style.opacity="0";
card.style.transform="translateY(60px) scale(.95)";

setTimeout(()=>{

card.style.transition="1s ease";

card.style.opacity="1";
card.style.transform="translateY(0) scale(1)";

},300);

});

/* ==========================
AUTO GLOW EFFECT
========================== */

setInterval(()=>{

const card=document.querySelector(".card");

card.style.boxShadow="0 0 30px rgba(255,105,180,.25),0 0 70px rgba(255,182,193,.25)";

setTimeout(()=>{

card.style.boxShadow="0 20px 45px rgba(255,105,180,.20)";

},1200);

},3500);

/* ==========================
AUTO CONFETTI
========================== */

function celebrate(){

confetti({

particleCount:100,

spread:90,

origin:{y:.65}

});

}

setTimeout(celebrate,2500);

setTimeout(celebrate,5000);

setTimeout(celebrate,8000);

/* ==========================
FLOAT ANIMATION
========================== */

const image=document.querySelector(".photoSection img");

if(image){

setInterval(()=>{

image.style.transform="translateY(-6px)";

setTimeout(()=>{

image.style.transform="translateY(0px)";

},1200);

},2500);

}

/* ==========================
WELCOME MESSAGE
========================== */

console.log("❤️ Vivek & Neha Wedding Invitation Loaded ❤️");

/* ==========================
FINISHED
========================== */

console.log("Project Loaded Successfully");