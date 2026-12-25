const fs = require("fs");
const { MAKEFUN_INPUT_DIR: input = "/input", MAKEFUN_OUTPUT_DIR: output = "/output" } = process.env;
const name = fs.readdirSync(input)[0];
const text = fs.readFileSync(input + "/" + name, "utf8");
const lines = text.split("\n");
if (!text || text.endsWith("\n")) lines.pop();
const answer = lines.map(line => [...line].reverse().join("")).join("\n");
fs.writeFileSync(output + "/" + name.slice(0, -3) + ".out", lines.length ? answer + "\n" : "");
