// Morning patience often turns waiting into quiet preparation.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Gold: central-bank buying and low volatility best guard a year's purchasing power, even if rising real yields cap gains.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
