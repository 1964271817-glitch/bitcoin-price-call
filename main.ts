import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BTC/USD $54,150 at 21:00 WIB Dec 5. After the 14% quantum-scare flush to $50,923 wiped $2.7B of longs in 12 hours, a relief bounce retraces 38% of the $59,365-$50,923 drop to ~$54,150, capped by $55,100 resistance. Wrong if $51,000 support breaks: then $50,000 goes next.";

// The gate only accepts 1-280 characters of non-blank UTF-8 text on one line,
// so fail loudly instead of submitting an entry the gate would refuse.
if (
  LINE.length < 1 ||
  LINE.length > 280 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  LINE.includes("\r")
) {
  throw new Error(`entry line must be one line of 1-280 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
