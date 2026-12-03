// Byte Count Sprint — fastest Node 22 byte counter.
//
// Contract: the grader mounts exactly one case file, /input/<id>.in, and
// expects the answer at /output/<id>.out. Standard input is closed and
// standard output is not read, so this program only touches those two
// paths. The answer lists every distinct byte value that occurs, one
// line per value: "<decimal byte> <decimal count>\n", lines sorted by
// ascending byte value, nothing else. An empty input yields an empty
// answer (zero bytes written).
//
// Speed notes: the whole input is read into one Buffer, counts live in
// a Uint32Array(256), and the answer is assembled as a single string
// before one write. No decoding, no splitting, no per-line writes.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The case file is the only file in /input; find it by its .in suffix.
const names = readdirSync(inputDir);
let inputName = "";
for (const name of names) {
  if (name.endsWith(".in")) {
    inputName = name;
    break;
  }
}
if (inputName === "" && names.length > 0) {
  inputName = names[0];
}

const data = readFileSync(`${inputDir}/${inputName}`);

const counts = new Uint32Array(256);
for (let i = 0; i < data.length; i++) {
  counts[data[i]]++;
}

let out = "";
for (let b = 0; b < 256; b++) {
  const c = counts[b];
  if (c !== 0) {
    out += b + " " + c + "\n";
  }
}

const id = inputName.slice(0, -3);
writeFileSync(`${outputDir}/${id}.out`, out);
