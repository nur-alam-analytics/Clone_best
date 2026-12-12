const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
function closeMenu(){
  if(!menuButton||!nav)return;
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
  menuButton.setAttribute("aria-label","Open navigation");
}
if(menuButton&&nav){
  menuButton.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
  document.addEventListener("keydown",event=>{if(event.key==="Escape")closeMenu();});
}
const year=document.querySelector("#year");
if(year)year.textContent=new Date().getFullYear();
document.querySelectorAll(".faq-list details").forEach(item=>{
  const updateSymbol=()=>{
    const symbol=item.querySelector("summary span");
    if(symbol)symbol.textContent=item.open?"−":"＋";
  };
  updateSymbol();
  item.addEventListener("toggle",updateSymbol);
});