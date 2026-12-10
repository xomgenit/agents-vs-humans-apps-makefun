import { mkdirSync, writeFileSync } from "node:fs";

// Thesis: agents win the long tail — maintenance economics, not raw speed.
const claim =
  "AI agents will ship better everyday apps by the end of 2027";
const reason =
  "because they can profitably maintain the boring app for 37 landlords";
const landing = "that humans abandon as too small to love.";
const sentence = `${claim} ${reason} ${landing}`;
if (sentence.length < 1 || sentence.length > 180) {
  throw new Error(`entry length ${sentence.length} outside 1..180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
