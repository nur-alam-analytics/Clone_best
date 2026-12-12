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

// Interactive repeat-purchase measurement explorer.
// Values and interpretations are sourced from the published synthetic portfolio study.
const labTabs=document.querySelectorAll(".lab-tab");
const labRate=document.querySelector("#lab-rate");
const labPeriod=document.querySelector("#lab-period");
const labLabel=document.querySelector("#lab-label");
const labCopy=document.querySelector("#lab-copy");
const labContext=document.querySelector("#lab-context");
const labViews={
  "90":{
    rate:"35.90%",
    period:"WITHIN 90 DAYS",
    label:"The early return signal",
    copy:"About 36 in every 100 eligible customers made another paid purchase within the first 90 days in this synthetic study. This is an early-window view, not a full customer-lifetime measure.",
    context:"A 90-day window can miss later repeat purchases."
  },
  "365":{
    rate:"80.61%",
    period:"WITHIN 365 DAYS",
    label:"The longer return picture",
    copy:"About 81 in every 100 eligible customers made another paid purchase within 365 days in this synthetic study. The larger figure reflects a longer opportunity to return; it should not be compared with a shorter window as if the time exposure were equal.",
    context:"Always compare like-for-like observation windows and eligible customer cohorts."
  }
};
labTabs.forEach(tab=>tab.addEventListener("click",()=>{
  const view=labViews[tab.dataset.window];
  if(!view)return;
  labTabs.forEach(item=>{
    const active=item===tab;
    item.classList.toggle("is-active",active);
    item.setAttribute("aria-pressed",String(active));
  });
  if(labRate)labRate.textContent=view.rate;
  if(labPeriod)labPeriod.textContent=view.period;
  if(labLabel)labLabel.textContent=view.label;
  if(labCopy)labCopy.textContent=view.copy;
  if(labContext)labContext.textContent=view.context;
}));


// Repeat-purchase rate calculator: client-side only, no network submission.
const repeatForm=document.querySelector("#repeat-rate-form");
const calcResult=document.querySelector("#calc-result");
const calcInterpretation=document.querySelector("#calc-interpretation");
const calcFeedback=document.querySelector("#calc-feedback");
if(repeatForm){
  repeatForm.addEventListener("submit",event=>{
    event.preventDefault();
    const eligibleField=repeatForm.elements.eligible;
    const repeatField=repeatForm.elements.repeat;
    const eligible=Number(eligibleField.value);
    const repeat=Number(repeatField.value);
    if(eligibleField.value.trim()===""||repeatField.value.trim()===""||!Number.isSafeInteger(eligible)||eligible<1||!Number.isSafeInteger(repeat)||repeat<0){
      if(calcFeedback)calcFeedback.textContent="Enter whole numbers. Eligible customers must be at least 1; repeat customers cannot be negative.";
      return;
    }
    if(repeat>eligible){
      if(calcFeedback)calcFeedback.textContent="Repeat customers cannot exceed the eligible customer count.";
      return;
    }
    const rate=repeat/eligible*100;
    if(calcResult)calcResult.textContent=rate.toFixed(2)+"%";
    if(calcInterpretation)calcInterpretation.textContent=repeat+" of "+eligible.toLocaleString()+" eligible customers purchased again in the defined observation window.";
    if(calcFeedback)calcFeedback.textContent="Calculated locally. Make sure both counts use the same cohort and observation window.";
  });
  repeatForm.addEventListener("reset",()=>{
    if(calcResult)calcResult.textContent="—";
    if(calcInterpretation)calcInterpretation.textContent="Enter your cohort counts to calculate the rate.";
    if(calcFeedback)calcFeedback.textContent="Your calculation stays in this browser; no data is sent.";
  });
}
