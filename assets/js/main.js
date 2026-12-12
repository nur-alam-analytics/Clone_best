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


// Interactive portfolio case-study laboratory.
const caseTabs=[...document.querySelectorAll(".case-lab-tab")];
const casePanel=document.querySelector("#case-panel");
const caseFields={
 source:document.querySelector("#case-source"),
 domain:document.querySelector("#case-domain"),
 result:document.querySelector("#case-result"),
 resultLabel:document.querySelector("#case-result-label"),
 question:document.querySelector("#case-question"),
 method:document.querySelector("#case-method"),
 finding:document.querySelector("#case-finding"),
 limit:document.querySelector("#case-limit"),
 tags:document.querySelector("#case-method-tags"),
 link:document.querySelector("#case-link")
};
const caseStudies={
 repeat:{
  source:"SYNTHETIC DATA · 2023–2025",domain:"CUSTOMER RETENTION",result:"35.90%",resultLabel:"90-DAY REPEAT PURCHASE",
  question:"When do customers return — and how should repeat revenue be measured?",
  method:"Reconciled paid orders and refunds, defined eligible customer windows and examined repeat purchasing across matured observation periods.",
  finding:"The 365-day repeat-purchase rate is 80.61%, with a 137.64-day median time to second paid order. A 90-day view alone misses later returns.",
  limit:"This is synthetic portfolio data. It does not establish a live store's retention performance or prove that a campaign caused repeat purchasing.",
  tags:"PAID-ORDER RECONCILIATION · COHORT WINDOWS · REFUND HANDLING",
  url:"https://nuralamanalytics.com/case-studies/repeat-revenue/"
 },
 value:{
  source:"CDNOW PUBLIC HISTORICAL DATA · 1997–1998",domain:"CUSTOMER VALUE MODELLING",result:"69.3%",resultLabel:"HOLDOUT REVENUE CAPTURED BY TOP 20%",
  question:"Can purchase history identify customers likely to contribute more future revenue?",
  method:"Compared XGBoost, probabilistic and simple RFM ranking approaches on the same 39-week future-spend holdout, with a separate 91-day forward-chaining test.",
  finding:"XGBoost captured 69.3% of holdout revenue in the top-ranked 20% of customers. A simple RFM heuristic captured 67.9% — a 1.4 percentage-point difference.",
  limit:"Revenue concentration is not campaign lift, incremental revenue or ROI. The benchmark is historical CDNOW data, not a modern Shopify store.",
  tags:"RFM · XGBOOST · 39-WEEK HOLDOUT · 91-DAY TEMPORAL TEST",
  url:"https://nuralamanalytics.com/case-studies/cdnow/"
 },
 demand:{
  source:"UCI ONLINE RETAIL · PUBLIC DATA",domain:"SKU DEMAND FORECASTING",result:"−9.9%",resultLabel:"RELATIVE MEAN SKU-LEVEL WAPE REDUCTION",
  question:"Can a practical model improve SKU-level demand forecasts over a simple baseline?",
  method:"Built product-level demand features and compared forecasts with a last-28-day average baseline using three expanding-history, non-overlapping 21-day test windows per SKU.",
  finding:"Mean SKU-level WAPE was reduced by 9.9% relative to the baseline. Forecast error improved for 9 of 10 selected products.",
  limit:"One SKU performed worse. A portfolio average can conceal product-level failures; the backtest does not guarantee better stock availability or lower inventory cost.",
  tags:"SKU FEATURES · BASELINE COMPARISON · EXPANDING-HISTORY VALIDATION",
  url:"https://nuralamanalytics.com/case-studies/stocksense/"
 },
 sales:{
  source:"ROSSMANN PUBLIC DATA · 100-STORE SAMPLE",domain:"RETAIL SALES FORECASTING",result:"13.2%",resultLabel:"XGBOOST EVALUATION RMSPE",
  question:"How accurately can daily store sales be forecast across a changing retail calendar?",
  method:"Compared XGBoost with a linear-regression baseline using time-aware features and a 42-day rolling evaluation on a 100-store sample.",
  finding:"XGBoost achieved 13.2% RMSPE compared with 22.3% for linear regression — about 40.8% lower relative forecast error in this evaluation.",
  limit:"This is a historical backtest on a selected sample, not a sales increase, causal result or guarantee of performance in another retailer.",
  tags:"TIME FEATURES · XGBOOST · LINEAR BASELINE · ROLLING EVALUATION",
  url:"https://nuralamanalytics.com/case-studies/rossmann/"
 }
};
function selectCase(key,focusPanel=false){
 const item=caseStudies[key];
 if(!item)return;
 caseTabs.forEach(tab=>{
  const active=tab.dataset.case===key;
  tab.classList.toggle("is-active",active);
  tab.setAttribute("aria-selected",String(active));
  tab.tabIndex=active?0:-1;
 });
 Object.entries(caseFields).forEach(([field,node])=>{
  if(!node)return;
  const prop=field==="link"?"url":field==="tags"?"tags":field;
  if(field==="link")node.href=item[prop];
  else node.textContent=item[prop];
 });
 const activeTab=caseTabs.find(tab=>tab.dataset.case===key);
 if(activeTab&&casePanel)casePanel.setAttribute("aria-labelledby",activeTab.id);
 if(focusPanel&&casePanel)casePanel.focus();
}
caseTabs.forEach((tab,index)=>{
 tab.addEventListener("click",()=>selectCase(tab.dataset.case));
 tab.addEventListener("keydown",event=>{
  let next=index;
  if(event.key==="ArrowRight"||event.key==="ArrowDown")next=(index+1)%caseTabs.length;
  else if(event.key==="ArrowLeft"||event.key==="ArrowUp")next=(index-1+caseTabs.length)%caseTabs.length;
  else if(event.key==="Home")next=0;
  else if(event.key==="End")next=caseTabs.length-1;
  else return;
  event.preventDefault();
  caseTabs[next].focus();
  selectCase(caseTabs[next].dataset.case);
 });
});
