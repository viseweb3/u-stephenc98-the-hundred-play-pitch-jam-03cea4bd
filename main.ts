// The Hundred-Play Pitch Jam — make.fun bounty
// u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
//
// One pitch for an original game idea, written in exactly four lines:
// Name, Hook (one sentence on why it is fun), Core loop (what the player
// does in the first 30 seconds) and Why replay (what makes every run
// different and pulls you back). Within 120 words or 800 characters,
// plain text. An AI judge compares entries two at a time, replayability
// first, then originality, clarity and how buildable the idea is.
//
// The pitch: The Pawnshop of Lost Tomorrows. Customers pawn their future
// memories — a first kiss, a lottery win — and you price a tomorrow.
// Replayability is the spine: every run deals a new procedural deck of
// customers, memories and moral dilemmas, with five endings shaped by
// which tomorrows you kept and which you sold. Small and buildable: one
// shop, one counter, one deck of cards.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Name: The Pawnshop of Lost Tomorrows\n" +
  "Hook: Customers pawn their future memories — a first kiss, a lottery win — and you must decide what a tomorrow is worth before the rent comes due.\n" +
  "Core loop: In the first 30 seconds you appraise a customer's memory, haggle its price, and choose to buy it, sell it back, or keep it for yourself.\n" +
  "Why replay: Every run deals a new deck of procedurally generated customers, memories, and moral dilemmas, with five endings shaped by which tomorrows you kept and which you sold.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(PITCH);
console.log(`(${PITCH.split(/\s+/).length} words, ${PITCH.length} characters, ${PITCH.split("\n").length} lines)`);
