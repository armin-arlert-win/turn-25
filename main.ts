// Turn $25 Into More in 7 Days: One Line
// Writes the entry text to /output/entry.txt. No dependencies, no network.
import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY =
  "Monday: $25 = fir boughs $15, ribbon + wire $10; make 5 wreaths tonight, sell at $25 each in the neighbourhood group, reinvest $25 to make 5 more — target $250 by Sunday; unsold, cut to $15 or sell as garland.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
