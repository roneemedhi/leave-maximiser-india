
import {FIXED_HOLIDAYS,planBreaks,fmt,clampNumber} from "./logic.js";
const $=id=>document.getElementById(id); let holidays=[];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function loadYear(){holidays=FIXED_HOLIDAYS(+$("year").value).map(([date,name])=>({date,name}));renderHolidays()}
function renderHolidays(){$("holidays").innerHTML=holidays.sort((a,b)=>a.date.localeCompare(b.date)).map((h,i)=>
 `<span class="badge">${esc(fmt(h.date))} · ${esc(h.name)} <button type="button" class="remove-holiday" data-i="${i}" aria-label="Remove ${esc(h.name)}">✕</button></span>`).join("");
 document.querySelectorAll("#holidays .remove-holiday").forEach(a=>a.onclick=()=>{holidays.splice(+a.dataset.i,1);renderHolidays()});}
$("year").onchange=loadYear;
$("addh").onclick=()=>{if(!$("hdate").value)return alert("Pick a date first.");
 holidays.push({date:$("hdate").value,name:$("hname").value.trim()||"Holiday"});$("hname").value="";renderHolidays();plan();};
let lastText="";
function plan(){const raw=+$("budget").value;const budget=clampNumber(raw||5,1,30);if(raw&&raw!==budget){$("clamp-note").textContent=`Leave days are limited to 1 to 30, so ${raw.toLocaleString("en-IN")} was limited to ${budget}. Numeric inputs are also capped at 1,000,000 in code.`;$("budget").value=budget;}
 const r=planBreaks(+$("year").value,holidays.map(h=>h.date),budget);
 lastText=`🌴 My ${$("year").value} leave plan: ${r.leaveUsed} leave days = ${r.totalDaysOff} days off!\n`+
  r.breaks.map(b=>`• ${fmt(b.start)} – ${fmt(b.end)} (${b.total} days, book ${b.leave.map(fmt).join(", ")})`).join("\n");
 $("out").innerHTML=`<h2>${r.leaveUsed} leave days → ${r.totalDaysOff} days off 🎉</h2>`+r.breaks.map(b=>
  `<div class="card out-card"><strong>${esc(fmt(b.start))} – ${esc(fmt(b.end))}</strong>
   <span class="badge">${b.total} days off</span> <span class="badge">${b.efficiency}× return</span>
   <p>Book leave on: <strong>${b.leave.map(d=>esc(fmt(d))).join(", ")}</strong></p></div>`).join("")+
  `${r.leaveUsed<budget?`<p class="sub">You have ${budget-r.leaveUsed} leave day(s) spare — add your festival/company holidays above and re-run to use them well.</p>`:""}<p class="sub">Tip: book these dates early — everyone else finds the same long weekends. Confirm holidays with your employer before booking travel.</p>`;
 $("wa").href="https://wa.me/?text="+encodeURIComponent(lastText);}
$("plan").onclick=plan;
$("copy").onclick=async()=>{if(!lastText)plan();await navigator.clipboard.writeText(lastText);$("copy").textContent="Copied ✓"};
$("alogin").onclick=async()=>{try{const r=await fetch("/api/admin",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({email:$("aemail").value,password:$("apass").value})});
 const d=await r.json();$("aresult").textContent=d.ok?"✅ Admin signed in — full access.":d.setupRequired?"Admin setup required on server (env vars not set yet).":"Invalid admin credentials.";}
 catch{$("aresult").textContent="Admin setup required on server (local preview has no server function)."}};
loadYear();plan();

// Theme toggle: flips data-theme, persists the choice, keeps aria-pressed honest.
(function () {
  var btn = document.getElementById('themeToggle');
  if (!btn) return;
  var KEY = 'leave-maximiser-india-theme';
  function sync() {
    var dark = document.documentElement.dataset.theme === 'dark';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    btn.textContent = dark ? 'Light theme' : 'Dark theme';
  }
  btn.addEventListener('click', function () {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { window.localStorage.setItem(KEY, next); } catch (e) {}
    sync();
  });
  sync();
})();

document.getElementById('printBtn').addEventListener('click',()=>window.print());
document.getElementById('privacyLink').addEventListener('click',e=>{e.preventDefault();alert('Privacy: no data is collected or uploaded. Holiday dates vary by state/employer — confirm before booking travel.');});
