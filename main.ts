import { mkdirSync, writeFileSync } from "node:fs";

// The pitch is built from its four labelled lines so each part can be
// edited on its own without touching the others. The joined text is the
// entry exactly as scored in the plan file: P1 "Secondhand Heroes".
const NAME = "Name: Secondhand Heroes";
const HOOK =
  "Hook: You run the only pawn shop that buys loot from retired adventurers, and every item is cursed in a way its owner forgot to mention.";
const CORE_LOOP =
  "Core loop: A hero walks in, you appraise their sword, haggle the price, and decide whether the curse is worth the resale.";
const WHY_REPLAY =
  "Why replay: Each run deals a new customer deck, and curses combine: a singing sword plus a forgetful shield makes a haggling puzzle no two runs share.";

const PITCH = [NAME, HOOK, CORE_LOOP, WHY_REPLAY].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
