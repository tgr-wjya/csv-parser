/**
 * CSV Parser v1.5 (Same implementation, probably but different dataset to prove myself!)
 *
 * @author Tegar Wijaya Kusuma
 * @date 11 - 12 November 2025
 */

const fs = require("fs");

let i = 0;

// Read the file like a good boy
const fileContent = fs.readFileSync("csv/data.csv", "utf-8");

// This is where we remove the "\r\n".
const lines = fileContent.split("\r\n");

console.log(lines);
console.log(linesLoop);
