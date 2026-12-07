function copyIP(){
  navigator.clipboard.writeText("firebornsmp.falixsvr.me");
  alert("Server IP copied!");
}
let seconds=60;
function updateCountdown(){
  const element=document.getElementById("refresh");
  if(!element)return;
  seconds--;
  if(seconds<=0){seconds=60;checkServer();}
  element.textContent="Refresh in "+seconds+"s";
}
function checkServer(){
  const status=document.getElementById("status");
  if(status)status.textContent="Check server in Minecraft";
}
setInterval(updateCountdown,1000);
checkServer();

const lightning=document.querySelector(".lightning");
function createStreak(){
  if(!lightning)return;
  const streak=document.createElement("div");
  streak.className="streak";
  streak.style.left=Math.random()*100+"%";
  streak.style.animationDuration=(2+Math.random()*3)+"s";
  lightning.appendChild(streak);
  setTimeout(()=>streak.remove(),5000);
}
setInterval(createStreak,350);
let lastScroll=0;
window.addEventListener("scroll",()=>{
  const currentScroll=window.scrollY;
  if(currentScroll>lastScroll){createStreak();createStreak();}
  lastScroll=currentScroll;
});
