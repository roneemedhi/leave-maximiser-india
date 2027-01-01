import assert from "node:assert";
import { readFileSync, existsSync } from "node:fs";
const html = readFileSync("index.html","utf8");
assert.ok(html.includes('<script src="theme.js"></script>'),"external pre-paint theme");
assert.ok(!/<script(?![^>]*\bsrc=)(?![^>]*type="(?:application\/ld\+json|importmap)")[^>]*>/.test(html),"no inline executable script");
assert.ok(!/\son\w+=/.test(html),"no inline handlers");
assert.ok(html.includes('aria-pressed'),"theme toggle aria");
const headers=readFileSync("_headers","utf8");
assert.ok(headers.includes("script-src 'self' https://auth.productbyronee.me"),"csp script-src");
assert.ok(!/script-src[^;]*unsafe-inline/.test(headers),"no unsafe-inline script");
assert.ok(existsSync("theme.js") && readFileSync("theme.js","utf8").includes("prefers-color-scheme: dark"));

import { clampNumber, planBreaks, FIXED_HOLIDAYS } from "../src/logic.js";
assert.equal(clampNumber(2000000),1000000); assert.equal(clampNumber(-5),0); assert.equal(clampNumber("x"),0);
assert.equal(clampNumber(2000000,1,30),30);
const r=planBreaks(2027,FIXED_HOLIDAYS(2027).map(h=>h[0]),2000000); assert.ok(r.leaveUsed<=30);
assert.ok(html.includes('id="clamp-note"') && html.includes("1,000,000"),"clamp explained");

console.log("leave-maximiser-india csp/theme audit tests passed");
