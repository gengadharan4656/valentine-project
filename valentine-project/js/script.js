const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

/* Move No Button */
noBtn.addEventListener("mouseover",()=>{
    const x = Math.random()*(window.innerWidth-100);
    const y = Math.random()*(window.innerHeight-50);
    noBtn.style.position="absolute";
    noBtn.style.left=x+"px";
    noBtn.style.top=y+"px";
});

/* Yes Click */
yesBtn.addEventListener("click",()=>{
    page1.style.display="none";
    page2.style.display="flex";
});

/* Countdown */
function updateCountdown(){
    const now = new Date();
    let year = now.getFullYear();
    let valentine = new Date(year,1,14);

    if(now > valentine){
        valentine = new Date(year+1,1,14);
    }

    const diff = valentine - now;

    const days = Math.floor(diff/(1000*60*60*24));
    const hours = Math.floor((diff/(1000*60*60))%24);
    const minutes = Math.floor((diff/(1000*60))%60);
    const seconds = Math.floor((diff/1000)%60);

    document.getElementById("countdown").innerHTML =
        `Countdown to Next Valentine's Day 💝<br>
        ${days}d ${hours}h ${minutes}m ${seconds}s`;
}

setInterval(updateCountdown,1000);


