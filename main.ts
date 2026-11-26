import fs from "node:fs";
import path from "node:path";

const here = import.meta.dirname;
const LIMIT = 200;

function loadLine(): string {
  const raw = fs.readFileSync(path.join(here, "entry.txt"), "utf8");
  return raw.replace(/\r?\n$/, "");
}

function main(): void {
  const line = loadLine();
  if (line.length < 1 || line.length > LIMIT) {
    throw new Error(`entry must be 1-${LIMIT} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", line, "utf8");
  console.log(line);
  console.log(`chars: ${line.length} (limit ${LIMIT})`);
}

main();
