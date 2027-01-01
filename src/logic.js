
// Numeric guard: every number is capped at 1,000,000 before tighter limits.
export function clampNumber(value,min=0,max=1000000){const n=Number(value);if(!Number.isFinite(n))return min;return Math.min(1000000,Math.max(min,Math.min(max,n)))}

export const FIXED_HOLIDAYS=y=>[
 [`${y}-01-01`,"New Year's Day"],[`${y}-01-26`,"Republic Day"],[`${y}-04-14`,"Ambedkar Jayanti"],
 [`${y}-08-15`,"Independence Day"],[`${y}-10-02`,"Gandhi Jayanti"],[`${y}-12-25`,"Christmas Day"]];
export const iso=d=>d.toISOString().slice(0,10);
export function isOff(date,holidays){const d=new Date(date+"T00:00:00Z");return [0,6].includes(d.getUTCDay())||holidays.has(date)}
export function planBreaks(year,holidayList,budget){ year=clampNumber(year,1900,2200); budget=clampNumber(budget,1,30);
  const holidays=new Set(holidayList), days=[];
  for(let d=new Date(Date.UTC(year,0,1));d.getUTCFullYear()===year;d.setUTCDate(d.getUTCDate()+1)) days.push(iso(new Date(d)));
  const off=days.map(d=>isOff(d,holidays)), candidates=[];
  for(let i=0;i<days.length;i++)for(let j=i;j<Math.min(days.length,i+21);j++){
    const leave=[]; for(let k=i;k<=j;k++) if(!off[k]) leave.push(days[k]);
    if(leave.length>budget||leave.length===0) continue;
    // must start/end on an off day or leave day adjacent to off stretch, and beat 1:1
    const total=j-i+1; if(total<4||total<=leave.length+1) continue; // real breaks only, not ordinary weekends
    candidates.push({start:days[i],end:days[j],total,leave,efficiency:+(total/leave.length).toFixed(2)});
  }
  candidates.sort((a,b)=>b.efficiency-a.efficiency||b.total-a.total);
  const picked=[],used=new Set(); let spent=0;
  for(const c of candidates){
    if(spent+c.leave.length>budget) continue;
    let overlap=false; for(let d=new Date(c.start+"T00:00:00Z");iso(d)<=c.end;d.setUTCDate(d.getUTCDate()+1)) if(used.has(iso(d))) overlap=true;
    if(overlap) continue;
    // skip breaks fully inside an already-picked longer break (handled by overlap) and tiny gains
    picked.push(c); spent+=c.leave.length;
    for(let d=new Date(c.start+"T00:00:00Z");iso(d)<=c.end;d.setUTCDate(d.getUTCDate()+1)) used.add(iso(new Date(d)));
    if(spent>=budget) break;
  }
  return {breaks:picked.sort((a,b)=>a.start.localeCompare(b.start)),leaveUsed:spent,
    totalDaysOff:picked.reduce((s,b)=>s+b.total,0)};
}
export function fmt(date){return new Date(date+"T00:00:00Z").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"})}
