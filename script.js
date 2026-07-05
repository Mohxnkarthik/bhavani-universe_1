/* =====================================
   BHAVANI'S UNIVERSE
   SCRIPT - PART 1
===================================== */

// ------------------------------
// Typing Animation
// ------------------------------

const typingText = document.getElementById("typingText");

const message =
"Not every story begins with words... Sometimes it begins with admiration.";

let index = 0;

function typeEffect(){

    if(index < message.length){

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeEffect,60);

    }

}

window.onload = () =>{

    typeEffect();

}

// ------------------------------
// Start Button
// ------------------------------

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click",()=>{

    document.querySelector(".section").scrollIntoView({

        behavior:"smooth"

    });

});

// ------------------------------
// Replay Button
// ------------------------------

const replay = document.getElementById("replay");

replay.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ------------------------------
// Scroll Reveal
// ------------------------------

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.25});

sections.forEach(section=>{

observer.observe(section);

});

// ------------------------------
// Mouse Glow
// ------------------------------

const glow = document.createElement("div");

glow.className="cursorGlow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

// ------------------------------
// Floating Hearts
// ------------------------------

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";

heart.style.animationDuration=(6+Math.random()*5)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},11000);

}

setInterval(createHeart,1800);

// ------------------------------
// Floating Petals
// ------------------------------

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="🌸";

petal.style.left=Math.random()*100+"vw";

petal.style.animationDuration=(8+Math.random()*6)+"s";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},14000);

}

setInterval(createPetal,2500);

// ------------------------------
// Random Stars
// ------------------------------

for(let i=0;i<180;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*5+"s";

document.body.appendChild(star);

}

/* =====================================
   BHAVANI'S UNIVERSE
   SCRIPT - PART 2
===================================== */

// ================================
// Shooting Stars
// ================================

function shootingStar(){

    const star=document.createElement("div");

    star.className="shootingStar";

    star.style.top=Math.random()*40+"vh";

    star.style.left="-250px";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },3000);

}

setInterval(shootingStar,6000);

// ================================
// Photo Zoom on Scroll
// ================================

const photos=document.querySelectorAll(".left img");

const imageObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="scale(1)";

}

});

},{threshold:.4});

photos.forEach(photo=>{

photo.style.opacity="0";

photo.style.transform="scale(.8)";

photo.style.transition="1.2s";

imageObserver.observe(photo);

});

// ================================
// Text Animation
// ================================

const texts=document.querySelectorAll(".right");

const textObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateX(80px)"

},

{

opacity:1,

transform:"translateX(0)"

}

],{

duration:1200,

fill:"forwards"

});

}

});

});

texts.forEach(text=>{

textObserver.observe(text);

});

// ================================
// Background Color Change
// ================================

const colors=[

"#050816",

"#071A35",

"#111827",

"#1E1B4B",

"#0F172A"

];

let colorIndex=0;

setInterval(()=>{

document.body.style.background=colors[colorIndex];

colorIndex++;

if(colorIndex>=colors.length){

colorIndex=0;

}

},12000);

// ================================
// Love Meter
// ================================

const meter=document.createElement("div");

meter.style.position="fixed";

meter.style.right="20px";

meter.style.top="50%";

meter.style.transform="translateY(-50%)";

meter.style.width="70px";

meter.style.height="250px";

meter.style.background="rgba(255,255,255,.08)";

meter.style.borderRadius="50px";

meter.style.backdropFilter="blur(15px)";

meter.style.border="1px solid rgba(255,255,255,.2)";

meter.style.display="flex";

meter.style.justifyContent="flex-end";

meter.style.alignItems="center";

meter.style.flexDirection="column";

meter.style.paddingBottom="20px";

meter.style.zIndex="9999";

document.body.appendChild(meter);

const fill=document.createElement("div");

fill.style.width="100%";

fill.style.height="0%";

fill.style.background="linear-gradient(#FF4D9D,#7B2FF7)";

fill.style.borderRadius="50px";

fill.style.transition="1s";

meter.appendChild(fill);

let percent=0;

window.addEventListener("scroll",()=>{

const totalHeight=document.body.scrollHeight-window.innerHeight;

const progress=(window.scrollY/totalHeight)*100;

fill.style.height=progress+"%";

});

// ================================
// Compliment Popup
// ================================

const compliments=[

"✨ Beautiful smile!",

"🌸 Your elegance is effortless.",

"💙 This photo deserves its own spotlight.",

"🌼 Happiness looks wonderful on you.",

"❤️ Some moments become unforgettable."

];

setInterval(()=>{

const popup=document.createElement("div");

popup.innerHTML=compliments[Math.floor(Math.random()*compliments.length)];

popup.style.position="fixed";

popup.style.bottom="30px";

popup.style.left="50%";

popup.style.transform="translateX(-50%)";

popup.style.background="rgba(0,0,0,.65)";

popup.style.color="white";

popup.style.padding="15px 30px";

popup.style.borderRadius="50px";

popup.style.backdropFilter="blur(15px)";

popup.style.zIndex="99999";

popup.style.fontWeight="600";

popup.style.opacity="0";

popup.style.transition=".5s";

document.body.appendChild(popup);

setTimeout(()=>{

popup.style.opacity="1";

},100);

setTimeout(()=>{

popup.style.opacity="0";

},3500);

setTimeout(()=>{

popup.remove();

},4200);

},15000);

// ================================
// Replay Button Effect
// ================================

replay.addEventListener("mouseenter",()=>{

replay.style.transform="scale(1.08) rotate(-2deg)";

});

replay.addEventListener("mouseleave",()=>{

replay.style.transform="scale(1)";

});

// ============================
// PLAY BACKGROUND MUSIC
// ============================

const music = document.getElementById("bgMusic");

startBtn.addEventListener("click", () => {

    music.volume = 0.5;

    music.play();

});
// ============================
// MUSIC BUTTON
// ============================

const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click",()=>{

    if(music.paused){

        music.play();

        musicBtn.innerHTML="🔊";

    }

    else{

        music.pause();

        musicBtn.innerHTML="🔇";

    }

});