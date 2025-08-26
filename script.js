let hourE1=document.getElementById("hour");
const minutesE1=document.getElementById("minutes");
const secondsE1=document.querySelector("#seconds");

const ampmE1=document.querySelector("#ampm");

function updateClock(){
    let h=new Date().getHours();
    let m=new Date().getMinutes();
    let s=new Date().getSeconds();

    if(h>12){
        h=h-12;
        ampmE1.innerText="PM"
    }
    h=h<10 ? "0" +h:h;

    hourE1.innerText=h;
    minutesE1.innerText=m <10 ? "0" + m:m;
    secondsE1.innerText=s<10 ? "0" + s:s;
    ampmE1,(innerText=ampm);

    setTimeout(()=>{
        updateClock();
    },1000)

}

updateClock();