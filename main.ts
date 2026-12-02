// Entry program for the make.fun one-line slogan bounty.
//
// The whole job: put our slogan into /output/entry.txt, byte for byte,
// with nothing before it and nothing after it. The text is fixed, so
// every run produces the identical file.

import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "Build. Battle. Bank.";
const OUT_DIR = "/output";
const OUT_FILE = OUT_DIR + "/entry.txt";

// The gate wants UTF-8 text of 1 to 140 characters, not only white
// space. Check the slogan against that shape before writing anything,
// so a bad edit here fails loudly instead of shipping an invalid entry.
function checkSlogan(text: string): Uint8Array {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error("slogan must be 1..140 characters, got " + chars.length);
  }
  if (text.trim().length === 0) {
    throw new Error("slogan must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("slogan must stay on one line");
  }
  const bytes = new TextEncoder().encode(text);
  // Round-trip through a strict decoder: proves the bytes are valid
  // UTF-8 and come back as exactly the slogan we started with.
  const back = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  if (back !== text) {
    throw new Error("slogan did not survive a UTF-8 round trip");
  }
  return bytes;
}

function main(): void {
  const bytes = checkSlogan(SLOGAN);
  mkdirSync(OUT_DIR, { recursive: true });
  // Write the raw bytes: no trailing newline, no BOM, nothing extra.
  writeFileSync(OUT_FILE, bytes);
}

main();
