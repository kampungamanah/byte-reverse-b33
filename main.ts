const fs = require("fs");
const { MAKEFUN_INPUT_DIR: input = "/input", MAKEFUN_OUTPUT_DIR: output = "/output" } = process.env;
const file = fs.readdirSync(input)[0];
const text = fs.readFileSync(input + "/" + file, "utf8");
const lines = text.split("\n");
if (!text || text.endsWith("\n")) lines.pop();
const result = lines.map(line => [...line].reverse().join("")).join("\n");
fs.writeFileSync(output + "/" + file.slice(0, -3) + ".out", lines.length ? result + "\n" : "");
