import fs from "fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const swapped = text
  .split("\n")
  .map((line) => line.replace(/(.)(.)/gsu, "$2$1"))
  .join("\n");
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), swapped);
