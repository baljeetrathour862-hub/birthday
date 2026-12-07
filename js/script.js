window.onload=()=>{

setTimeout(()=>{
document.getElementById('loader').style.display='none';
},2500);

};

document.body.addEventListener('click',()=>{

document.getElementById('coverMusic').play();

},{once:true});

document.getElementById("surpriseBtn")
.addEventListener("click",()=>{

document.getElementById("letter")
.classList.remove("hidden");

document.getElementById("memoryMusic").pause();
document.getElementById("coverMusic").pause();

document.getElementById("surpriseMusic")
.play();

});

function updateCounter(){

const start=new Date("2022-12-24T00:00:00");
const now=new Date();

const diff=now-start;

const days=Math.floor(diff/(1000*60*60*24));
const hours=Math.floor(diff/(1000*60*60))%24;
const minutes=Math.floor(diff/(1000*60))%60;
const seconds=Math.floor(diff/1000)%60;

document.getElementById("counter").innerHTML=
`
${days} Days ❤️<br>
${hours} Hours ❤️<br>
${minutes} Minutes ❤️<br>
${seconds} Seconds ❤️
`;

}

updateCounter();

setInterval(updateCounter,1000);