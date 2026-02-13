const heartIcon=document.querySelector('.valentine_container #heartIcon');
const valentineContainer=document.querySelector('.valentine_container');
const yes=document.querySelector('.valentine_btn #yes_btn');
const no=document.querySelector('.valentine_btn #no_btn')
let timer=null
let clickCount=2

const eventType = "ontouchstart" in window ? "touchstart" : "click";

valentineContainer.addEventListener("click",(e)=>{
const container = valentineContainer.getBoundingClientRect()
let x = e.clientX - container.left - (heartIcon.clientWidth/2);
let y = e.clientY - container.top - (heartIcon.clientHeight/2);
heartIcon.style.setProperty('--xPosition',x+'px')
heartIcon.style.setProperty('--yPosition',y+'px')
heartIcon.classList.add('levitate')
timer = setTimeout(()=>{
 heartIcon.classList.remove('levitate');
 clearTimeout(timer)
},800)

})

no.addEventListener(eventType,(e)=>{
    e.preventDefault();
    clickCount++;
    valentineContainer.classList.contains('shake')&&valentineContainer.classList.remove('shake');
    yes.style.transform=`scale(${clickCount/2})`;
})

yes.addEventListener(eventType,(e)=>{
    e.preventDefault();
    clickCount=2
    valentineContainer.classList.contains('shake')&&valentineContainer.classList.remove('shake');
    yes.style.transform=`scale(1)`
    document.querySelector('.valentine_container .front_card').classList.add('flip')
    document.querySelector('.valentine_container #valentine_gif').classList.add('flip')
    document.querySelector('.valentine_container #luv_gif').classList.add('hidden')
})


