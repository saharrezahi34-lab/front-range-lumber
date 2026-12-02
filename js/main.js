
(function(){
"use strict";
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const selectedYard=()=>localStorage.getItem("frlc-yard")||"lakewood";
function updateYard(){
 const yard=selectedYard(), data=window.YARD_DATA?.[yard]; if(!data)return;
 const sw=$("#yard-switch"); if(sw)sw.value=yard;
 $$("[data-yard-phone]").forEach(a=>{a.href="tel:"+data.tel;a.textContent=data.phone});
 $$("[data-yard-call]").forEach(a=>a.href="tel:"+data.tel);
 $$("[data-yard-default]").forEach(s=>s.value=yard);
 $$("[data-footer-hours]").forEach(el=>{const key=el.dataset.footerHours;el.innerHTML=key==="lakewood"?'Mon–Fri 7:00 AM–5:00 PM · Sat 8:00 AM–1:00 PM · Sun Closed <span class="confirm">[Confirm with client]</span>':'Hours: <span class="confirm">[Confirm with client]</span>';el.classList.toggle("selected-yard",key===yard)});
}
function initHeader(){
 updateYard(); const sw=$("#yard-switch"); sw?.addEventListener("change",()=>{localStorage.setItem("frlc-yard",sw.value);updateYard()});
 const toggle=$(".menu-toggle"), nav=$("#primary-nav");
 toggle?.addEventListener("click",()=>{let open=toggle.getAttribute("aria-expanded")==="true";toggle.setAttribute("aria-expanded",String(!open));toggle.setAttribute("aria-label",open?"Open navigation":"Close navigation");nav.classList.toggle("open",!open)});
 nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{if(toggle&&nav.classList.contains("open")){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation")}}));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav?.classList.contains("open")){nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");toggle.focus()}});
 $$("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
}
function initLanguage(){
 const page=location.pathname.split("/").pop()||"index.html", supported=["index.html","locations.html","contact.html"];
 const current=localStorage.getItem("frlc-lang")||"en"; document.documentElement.lang=current;
 $$("[data-lang]").forEach(btn=>{btn.setAttribute("aria-pressed",String(btn.dataset.lang===current));btn.addEventListener("click",()=>{localStorage.setItem("frlc-lang",btn.dataset.lang);location.reload()})});
 if(current==="es"&&supported.includes(page)){
 const dict=window.TRANSLATIONS?.es;if(!dict)return;
 const set=(sel,key)=>{const el=$(sel);if(el)el.textContent=dict[key]};
 if(page==="index.html"){set(".hero .eyebrow","heroEyebrow");const h=$(".hero h1");if(h)h.textContent=dict.heroTitle;set(".hero-lede","heroText");const c=$(".hero-actions .button");if(c)c.textContent=dict.quote;const call=$(".hero-actions .button-outline-light");if(call)call.textContent=dict.call;set(".trust-grid div:nth-child(1) span","since");set(".trust-grid div:nth-child(2) span","yards");set(".trust-grid div:nth-child(3) span","delivery");set(".section-heading h2","homeIntro");set(".section-heading>p:last-child","homeIntroText");}
 if(page==="locations.html"){const h=$(".page-hero h1");if(h)h.textContent="Dos ubicaciones. Una fuente confiable.";$$(".location-copy h2")[0].textContent=dict.lakewood;$$(".location-copy h2")[1].textContent=dict.fortlupton;$$(".location-copy .button").forEach(a=>a.textContent=dict.directions+" ↗");}
 if(page==="contact.html"){const h=$(".page-hero h1");if(h)h.textContent="Conéctese con su sucursal local.";$$(".contact-locations h2")[0].textContent=dict.lakewood;$$(".contact-locations h2")[1].textContent=dict.fortlupton;}
 } else if(current==="es"&&!supported.includes(page)){const note=document.createElement("p");note.className="language-note";note.textContent="Spanish version coming soon";$("#main")?.prepend(note)}
}
function initProducts(){
 const result=$("#product-results");if(!result)return;const search=$("#product-search"),count=$("#product-count");let filter="all";
 function render(){const q=(search.value||"").trim().toLowerCase();const items=window.PRODUCT_DATA.filter(([cat,name,key])=>(filter==="all"||key===filter)&&(name.toLowerCase().includes(q)||cat.toLowerCase().includes(q)));
 count.textContent=`Showing ${items.length} of ${window.PRODUCT_DATA.length} products`;result.innerHTML=items.length?items.map(([cat,name])=>`<article class="product-card"><small>${cat.toUpperCase()}</small><h3>${name}</h3><p>Ask our team for availability and special-order information.</p></article>`).join(""):'<div class="empty-state"><h3>No matching materials found.</h3><p>Try another search term or reset the category filter.</p><button type="button" class="button button-outline" id="reset-products">Reset filters</button></div>';$("#reset-products")?.addEventListener("click",()=>{search.value="";filter="all";$$(".filter-button").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));render()})}
 search.addEventListener("input",render);$$(".filter-button").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;$$(".filter-button").forEach(x=>x.classList.toggle("active",x===b));render()}));render();
}
function calculateDeck(length,width,type,spacing,direction){
 // Transparent estimating assumptions: 5/4x6, 2x6 and composite are each modelled at 5.5 in. clear coverage. Board count is the number of rows across the deck width, plus 10% waste. Joists are spaced along the board-run dimension at the selected spacing, with one additional perimeter joist. Screws are estimated at two per board/joist intersection, plus 10% waste. Stock board lengths, blocking, stairs, picture framing and structural design are not included.
 const area=length*width, boardCoverage=5.5/12, run=direction==="length"?length:width, across=direction==="length"?width:length;
 const baseBoards=Math.ceil(across/boardCoverage);const boards=Math.ceil(baseBoards*1.10);
 const joists=Math.ceil((run*12)/spacing)+1;const intersections=boards*joists;const screws=Math.ceil(intersections*2*1.10);
 return {area,boards,joists,screws,boardType:type,spacing,direction};
}
function initEstimator(){
 const form=$("#estimator-form");if(!form)return;const out=$("#estimate-output"),err=$("#estimator-error");
 form.addEventListener("submit",e=>{e.preventDefault();const l=Number($("#deck-length").value),w=Number($("#deck-width").value),type=$("#board-type").value,spacing=Number($("#joist-spacing").value),direction=$("#board-direction").value;
 if(!$("#deck-length").value||!$("#deck-width").value||!Number.isFinite(l)||!Number.isFinite(w)||l<=0||w<=0||l>100||w>100){err.textContent="Enter a valid length and width greater than 0 and no more than 100 feet.";return}err.textContent="";
 const r=calculateDeck(l,w,type,spacing,direction);const label={wood54:"5/4×6 wood",wood26:"2×6 wood",composite:"Composite"}[type];
 out.innerHTML=`<p class="eyebrow">02 / YOUR ESTIMATE</p><h2>Materials snapshot.</h2><div class="estimate-stats"><div class="estimate-stat"><strong>${r.area.toFixed(1)} ft²</strong><span>Total deck area</span></div><div class="estimate-stat"><strong>${r.boards}</strong><span>Approx. boards (includes 10% waste)</span></div><div class="estimate-stat"><strong>${r.joists}</strong><span>Approx. joists at ${spacing}" spacing</span></div><div class="estimate-stat"><strong>${r.screws}</strong><span>Approx. screws</span></div></div><p><strong>Board:</strong> ${label} · <strong>Direction:</strong> ${direction==="length"?"Along length":"Along width"}</p><p class="disclaimer">Estimate only. Our staff will confirm exact quantities with you.</p><div class="estimate-actions"><a class="button" href="request-a-quote.html" id="send-estimate">Send to Quote ↗</a><button type="button" class="button button-outline" id="print-estimate">Print</button></div>`;
 $("#send-estimate").addEventListener("click",()=>sessionStorage.setItem("frlc-estimate",`Deck estimate: ${r.area.toFixed(1)} sq ft; ${r.boards} approximate boards including 10% waste; ${r.joists} approximate joists; ${r.screws} approximate screws; board type ${label}; joist spacing ${spacing} inches. Estimate only; staff to confirm.`));
 $("#print-estimate").addEventListener("click",()=>window.print());
 });
}
function initQuote(){
 const form=$("#quote-form");if(!form)return;let step=1,files=[];const steps=$$(".quote-step",form),back=$("#quote-back"),next=$("#quote-next"),submit=$("#quote-submit"),err=$("#quote-error"),input=$("#quote-files");
 const setStep=()=>{steps.forEach(s=>s.classList.toggle("active",Number(s.dataset.step)===step));$("#step-label").textContent=step===5?"REVIEW YOUR REQUEST":`STEP ${step} OF 4`;$("#progress-percent").textContent=step===5?"100%":`${step*25}%`;$("#progress-fill").style.width=`${step*25}%`;back.hidden=step===1||step===5;next.hidden=step===5;submit.hidden=step!==5;};
 const valid=()=>{const section=steps.find(s=>Number(s.dataset.step)===step);for(const field of $$("input,select,textarea",section)){if(field.type==="file")continue;if(field.required&&!field.value.trim()){field.focus();return false}if(field.type==="email"&&field.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)){field.focus();return false}if(field.name==="phone"&&field.value.replace(/\D/g,"").length!==10){field.focus();return false}}
 if(step===3){const date=$("#requested-date").value;if(date){const d=new Date(date+"T12:00:00");if(d<new Date(new Date().toDateString())||d.getDay()===0){$("#requested-date").focus();return false}}if($("#fulfilment").value==="Delivery"&&!$("#delivery-address").value.trim()){ $("#delivery-address").focus();return false}}
 return true};
 const renderFiles=()=>{$("#quote-file-list").innerHTML=files.map((f,i)=>`<li>${f.name} · ${(f.size/1024/1024).toFixed(2)} MB <button type="button" data-remove="${i}" aria-label="Remove ${f.name}">Remove</button></li>`).join("");$$("[data-remove]").forEach(b=>b.addEventListener("click",()=>{files.splice(Number(b.dataset.remove),1);renderFiles()}))};
 input?.addEventListener("change",()=>{const incoming=[...input.files];for(const f of incoming){if(!/\.(pdf|jpe?g|png)$/i.test(f.name)||f.size>10*1024*1024){err.textContent=`${f.name} was not added. Use PDF, JPG or PNG files up to 10 MB.`;continue}if(files.length>=3){err.textContent="You can attach up to 3 files.";break}files.push(f)}input.value="";renderFiles()});
 $("#fulfilment")?.addEventListener("change",()=>{$(".delivery-address").hidden=$("#fulfilment").value!=="Delivery";$("#delivery-address").required=$("#fulfilment").value==="Delivery"});
 const minDate=new Date();$("#requested-date")?.setAttribute("min",minDate.toISOString().slice(0,10));
 const estimate=sessionStorage.getItem("frlc-estimate");if(estimate){$("#quote-materials").value=estimate;sessionStorage.removeItem("frlc-estimate")}
 next.addEventListener("click",()=>{err.textContent="";if(!valid()){err.textContent="Please complete the required fields correctly before continuing.";return}if(step===4){buildSummary();step=5}else step++;setStep()});
 back.addEventListener("click",()=>{if(step===5)step=4;else step=Math.max(1,step-1);err.textContent="";setStep()});
 function buildSummary(){const data=new FormData(form);const fields=[["Project",data.get("projectType")],["Customer",data.get("customerType")],["Materials",data.get("materials")],["Files",files.map(f=>f.name).join(", ")||"None"],["Fulfilment",data.get("fulfilment")],["Yard",data.get("yard")],["Delivery address",data.get("deliveryAddress")||"—"],["Requested date",data.get("requestedDate")||"—"],["Name",data.get("fullName")],["Phone",data.get("phone")],["Email",data.get("email")]];$("#quote-summary").innerHTML=fields.map(([k,v])=>`<div class="summary-row"><strong>${k}</strong><span>${String(v||"—").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}</span></div>`).join("")}
 form.addEventListener("submit",e=>{e.preventDefault();$("#quote-success").hidden=false;form.querySelectorAll(".quote-step,.quote-actions,.quote-progress").forEach(el=>el.hidden=true)});
 $("#quote-reset").addEventListener("click",()=>{form.reset();files=[];renderFiles();$("#quote-success").hidden=true;form.querySelectorAll(".quote-step,.quote-actions,.quote-progress").forEach(el=>el.hidden=false);step=1;setStep();err.textContent=""});
 setStep();
}
function initBrowserForms(){
 ["trade-form","career-form","contact-form"].forEach(id=>{const form=$("#"+id);if(!form)return;form.addEventListener("submit",e=>{e.preventDefault();const error=$(".form-error",form);error.textContent="";if(!form.reportValidity())return;if(id==="career-form"){const file=$("#resume-file").files[0];if(file&&(!/\.(pdf|doc)$/i.test(file.name)||file.size>5*1024*1024)){error.textContent="Resume must be a PDF or DOC file no larger than 5 MB.";return}}form.reset();const success=$(".form-success",form);if(success)success.hidden=false;});});
 const resume=$("#resume-file");resume?.addEventListener("change",()=>{const f=resume.files[0];const error=$(".form-error",$("#career-form"));if(f&&(!/\.(pdf|doc)$/i.test(f.name)||f.size>5*1024*1024)){error.textContent="Choose a PDF or DOC resume no larger than 5 MB.";resume.value="";$("#resume-name").textContent="No file selected.";return}error.textContent="";$("#resume-name").textContent=f?`${f.name} · ${(f.size/1024/1024).toFixed(2)} MB`:"No file selected."});
 $("#remove-resume")?.addEventListener("click",()=>{$("#resume-file").value="";$("#resume-name").textContent="No file selected.";});
}
function initDelivery(){const amount=$("#order-amount"),result=$("#minimum-result");amount?.addEventListener("input",()=>{const n=Number(amount.value);if(!amount.value||n<0){result.textContent="Enter a valid order amount.";return}result.textContent=n>=500?"This amount meets the historical $500 minimum. Current minimum requires confirmation with the client.":"This amount is below the historical $500 minimum. Current minimum requires confirmation with the client."})}
function initStatus(){
 // Lakewood hours are explicitly marked unconfirmed; Fort Lupton hours are unpublished. Never show a live status until hours are confirmed.
 $$('[data-yard-status]').forEach(el=>{el.textContent="Hours require confirmation";el.classList.add("status-muted")});
}
function initReveal(){
 const targets=$$("main section, .section-heading, .audience-card, .category-grid a, .product-card, .location-preview-grid article, .panel, .yard-card, .info-card");
 targets.forEach((el,index)=>{if(!el.classList.contains("reveal")){el.classList.add("reveal");el.style.transitionDelay=`${Math.min(index%4,3)*55}ms`}});
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){targets.forEach(el=>el.classList.add("is-visible"));return}
 if(!("IntersectionObserver" in window)){targets.forEach(el=>el.classList.add("is-visible"));return}
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
 targets.forEach(el=>observer.observe(el));
}
function init(){initHeader();initLanguage();initProducts();initEstimator();initQuote();initBrowserForms();initDelivery();initStatus();initReveal()}
document.addEventListener("DOMContentLoaded",init);
})();