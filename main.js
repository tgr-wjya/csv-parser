/**
 * My simple JSON CSV Parser
 *
 * @author Tegar Wijaya Kusuma
 * @date 11-12 October 2025
 */

const fs = require("fs");
const { validateHeaderName } = require("http");

// Keep it simple at first without error handling. I'm already confused as is. No need to burden myself more with proper error handling.
// Use readFileSync because performance doesn't matter here, it's a simple CSV file anyway and I want to make sure it reads all the content before proceeding.
const fileContent = fs.readFileSync("csv/test.csv".toString(), "utf-8");

// I fixed the problem for when the CSV can't parser \r \r.
const lines = fileContent.split("\r\n");

// Call the lines const and make the array to target [0].
const headers = lines[0].split(";");

// Let's just hardcoded it to simplify
const rows1 = lines[1].split(";");
const rows2 = lines[2].split(";");

// Merge it together as an array or object, I don't know??
const myRows = [headers, rows1, rows2];

// Store to JSON, finally.
fs.writeFileSync("testJSON.json", JSON.stringify(myRows, null, 2));
