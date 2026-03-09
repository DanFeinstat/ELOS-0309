import fs from "fs";
import path from "path";

// TODO: define types/interfaces
interface Result {
  // example: replace with actual result shape
  [key: string]: unknown;
}

// read file helpers

function readFile(filePath: string): string {
  const absolute = path.resolve(filePath);
  return fs.readFileSync(absolute, "utf-8");
}

// Splits the file into non-empty trimmed lines
function parseLines(raw: string): string[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}



// TODO: answer the question
function solve(lines: string[]): Result[] {

  const results: Result[] = [];

  // example parse
  for (const line of lines) {
    // const parts = line.split(/\s+/); // split on whitespace
    const parts = line.split(/\s*\|\s*|\s+/) // split on whitespace and pipe
    results.push({ parts });
  }

  return results;
}

// Example Entry point
function example(): void {
  const filePath = process.argv[2];

  if (!filePath) {
    console.error("Usage: npx ts-node solution.ts <path-to-input-file>");
    process.exit(1);
  }

  let raw: string;
  try {
    raw = readFile(filePath);
  } catch (err) {
    console.error(`Could not read file: ${filePath}`);
    console.error((err as Error).message);
    process.exit(1);
  }

  const lines = parseLines(raw);
  console.log(`Read ${lines.length} lines from ${filePath}\n`);

  const result = solve(lines);

  console.log("Result:");
  console.log(result);
}

example();