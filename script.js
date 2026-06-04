const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const counter = document.getElementById("counter");
const music = document.getElementById("bgMusic");

let clicks = 0;

const lines = [
"Try again laddoo 🥺",
"Aise nahi bachogi 😌💕",
"Mera pyaar loading... ❤️",
"Oyee NO kyu 😭",
"Dil tod diya 💔",
"Ek YES se kya jayega 🥹",
"Main toh tumhara hi hu 💗",
"Laddoo maan jao 🌸",
"Bas ek aur click 😭",
"Ab YES hi banta hai 💖"
];

function showPopup(text){

popupText.innerText=text;
popup.style.display="block";

setTimeout(()=>{
popup.style.display="none";
},2000);

}

document.body.addEventListener("click",()=>{

music.play().catch(()=>{});

},{once:true});

noBtn.addEventListener("click",()=>{

clicks++;

showPopup(lines[clicks-1]);

counter.innerText=
`NO clicked ${clicks}/10 times 😭💖`;

let x=Math.random()*(window.innerWidth-250);
let y=Math.random()*(window.innerHeight-200);

noBtn.style.left=x+"px";
noBtn.style.top=y+"px";

yesBtn.style.transform=
`scale(${1+clicks*0.2})`;

if(clicks===10){

counter.innerText=
"Challenge Complete 😌💖";

showPopup(
"Finally samajh aaya 😌💕 Now press YES"
);

}

});

yesBtn.addEventListener("click",()=>{

if(clicks<10){

showPopup(
`NO button ${10-clicks} more times 😭`
);

return;
}

heartBlast();

setTimeout(()=>{

document.getElementById("page1").style.display="none";

document.getElementById("page2").style.display="flex";

},2000);

});

function heartBlast(){

const hearts=["❤️","💖","💕","💗","💘"];

for(let i=0;i<120;i++){

let h=document.createElement("div");

h.className="blast";

h.innerHTML=
hearts[Math.floor(Math.random()*hearts.length)];

h.style.left="50%";
h.style.top="50%";

h.style.setProperty(
"--x",
(Math.random()*1200-600)+"px"
);

h.style.setProperty(
"--y",
(Math.random()*1200-600)+"px"
);

document.body.appendChild(h);

setTimeout(()=>{
h.remove();
},2000);

}

}

setInterval(()=>{

const emojis=[
"❤️",
"🌹",
"🧸",
"💕",
"🌸"
];

let e=document.createElement("div");

e.className="heart";

e.innerHTML=
emojis[Math.floor(Math.random()*emojis.length)];

e.style.left=Math.random()*100+"vw";

document.body.appendChild(e);

setTimeout(()=>{
e.remove();
},8000);

},300);