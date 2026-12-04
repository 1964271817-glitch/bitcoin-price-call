// bitcoin-price-call — make.fun bounty entry
// Writes the prediction to /output/entry.txt after validating it.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "BTC/USD $53,800 by Dec 5, 21:00 WIB. After the quantum-panic flush to $50,923, a ~34% retracement of the $59,365-$50,923 drop points to $53,800, still below $55,100 resistance. Risk: Fed hike fears and ETF outflows could retest $51,000 support.";

if (!ENTRY || ENTRY.length === 0) {
  throw new Error("entry must not be empty");
}
if (ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, over the 280 limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// Prediction must name a USD price (e.g. $53,800) and the target time.
const priceMatch = ENTRY.match(/\$([\d,]+(?:\.\d+)?)/);
if (!priceMatch) {
  throw new Error("entry must include a USD price like $53,800");
}
const price = Number(priceMatch[1].replace(/,/g, ""));
if (!Number.isFinite(price) || price <= 0) {
  throw new Error(`entry price must be a positive finite number, got ${priceMatch[1]}`);
}
if (!ENTRY.includes("21:00 WIB")) {
  throw new Error('entry must include the target time "21:00 WIB"');
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} characters)`);
