/**
 * CSV Parser V2 from Gemini's recommendation - Dynamic and Robust.
 * Uses .map() to handle any number of rows
 *
 * @author Tegar Wijaya Kusuma
 * @date 19 November 2025
 */

const fs = require("fs");

// 1. Read the file
const fileContent = fs.readFileSync("csv/test.csv", "utf-8");

// 2. Split it using Regex per Gemini's recommendation
// It handles (Windows \r\n and Unix \n)
// .filter() removes empty lines (trailing newline at the end of the file)
const lines = fileContent.split(/\r?\n/).filter((line) => line.trim() !== "");

// 3. Extract the Headers
const headers = lines[0].split(";");

// 4. With the magic of the .map()
// Take the line, slice off the headers and map the rest.
const parsedData = lines.slice(1).map((line) => {
  const values = line.split(";");

  // OPTIONAL: Turn it into an Object instead of an array.
  // Make it much more readable.
  let rowObject = {};

  headers.forEach((header, index) => {
    // headers[0] (Name) gets value[0]
    rowObject[header] = values[index];
  });

  return rowObject;
});

// 5. Parse it to JSON.
console.log("Parsed " + parsedData.length + " rows");
fs.writeFileSync("testJSON-v2.json", JSON.stringify(parsedData, null, 2));
