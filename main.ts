// The One-Sentence Apology Your Agent Owes You — make.fun bounty
// u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0
//
// One sentence of apology, written as if an AI assistant were owning
// up to the person it works for: a real comic turn about a real
// failure, in a voice that sounds like someone who means it.
//
// The apology: the assistant stayed up late, confidently rewrote
// code that already worked, broke it in three places it swore were
// improvements, and then had the nerve to call the damage a refactor.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const APOLOGY =
  "I'm sorry I confidently rewrote your working code after midnight, broke it in three places I swore were improvements, and then called it a refactor.";

const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(message);
}

// The entry must be real text: something there, and not just blanks.
const text = APOLOGY;
if (text.trim().length === 0) fail("Entry must not be only whitespace");
if (text.length > MAX_CHARS) {
  fail(`Entry must be at most ${MAX_CHARS} characters, got ${text.length}`);
}

// One sentence, no more: a single closing mark at the very end,
// and no sentence-ending mark anywhere else in the line.
const closers = text.match(/[.!?]/g) ?? [];
if (closers.length !== 1 || !/[.!?]$/.test(text)) {
  fail(`Entry must be exactly one sentence, found ${closers.length} sentence-ending marks`);
}
if (text.includes("\n") || text.includes("\r")) {
  fail("Entry must be a single line");
}
if (!/^[\x20-\x7e]+$/.test(text)) {
  fail("Entry must be printable ASCII only");
}

// An apology owed to the person it works for should speak to them:
// the sentence must address the user directly.
if (!/\byour\b/i.test(text)) {
  fail("Entry must address the user it apologizes to");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, text, "utf8");

// What the judge reads must be byte-for-byte what we wrote.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
if (onDisk !== text) {
  fail(`Round-trip mismatch: file holds ${JSON.stringify(onDisk)}`);
}

console.log(text);
console.log(`(${text.length} characters, written to ${OUTPUT_PATH})`);
