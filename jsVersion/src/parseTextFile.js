import { readFileSync } from "fs";
import { resolve } from "path";

// file helpers
/**
 * Reads a file from disk and returns its raw contents as a string.
 * @param {string} filePath - Relative or absolute path to the file
 * @returns {string} raw file contents
 */
function readFile(filePath) {
  const absolute = resolve(filePath);
  const rawFileContent = readFileSync(absolute, "utf-8");
  return rawFileContent;
}

// Splits the file into non-empty trimmed lines
/**
  * Splits raw file contents into non-empty trimmed lines.
 * @param {string} rawFileContent raw file content
 * @returns {string[]} An array of trimmed, non-empty strings
 */
function parseLines(rawFileContent) {
  return rawFileContent
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

//TODO: solve the thing
function solve(lines) {

  const results = [];

  for (const line of lines) {
    const parts = line.split(/\s+/); // split on whitespace
    // do something here probably
    results.push(parts);
  }

  return results;
}

/**
 * Example Entry point.
 * Entry point. Reads the file path from CLI args, parses it, and runs solve().
 */
function example() {
  const filePath = process.argv[2];

  if (!filePath) {
    console.error("Usage: node solution.js <path-to-input-file>");
    process.exit(1);
  }

  let rawFileContent;
  try {
    rawFileContent = readFile(filePath);
  } catch (err) {
    console.error(`Could not read file: ${filePath}`);
    console.error(err.message);
    process.exit(1);
  }

  const lines = parseLines(rawFileContent);
  console.log(`Read ${lines.length} lines from ${filePath}\n`);

  const result = solve(lines);

  console.log("Result:");
  console.log(result);
}

example();