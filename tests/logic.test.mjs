
import assert from "node:assert"; import {FIXED_HOLIDAYS,planBreaks,isOff} from "../src/logic.js";
const hol=FIXED_HOLIDAYS(2027).map(h=>h[0]);
assert.equal(isOff("2027-01-26",new Set(hol)),true); // Republic Day, Tuesday
assert.equal(isOff("2027-01-27",new Set(hol)),false); // Wednesday
for(const budget of [1,3,5,10,15]){const r=planBreaks(2027,hol,budget);
  assert.ok(r.leaveUsed<=budget,`budget ${budget}`); assert.ok(r.totalDaysOff>r.leaveUsed);
  const seen=new Set(); for(const b of r.breaks){assert.ok(b.total>b.leave.length);
    for(const l of b.leave){assert.ok(!seen.has(l));seen.add(l);assert.equal(isOff(l,new Set(hol)),false)}}}
const r5=planBreaks(2027,hol,5); console.log("5 leave days ->",r5.totalDaysOff,"days off:",r5.breaks.map(b=>b.start+".."+b.end).join(" | "));
assert.ok(r5.totalDaysOff>=12);
console.log("leave-maximiser: all tests passed");
