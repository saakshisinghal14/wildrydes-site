const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const out = path.join(root, "dist");
const skip = new Set(["dist", "node_modules", ".git", "scripts", "package.json", "package-lock.json", "README.md"]);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const entry of fs.readdirSync(root)) {
  if (skip.has(entry)) continue;
  fs.cpSync(path.join(root, entry), path.join(out, entry), { recursive: true });
}
console.log("Static site copied to dist/");
