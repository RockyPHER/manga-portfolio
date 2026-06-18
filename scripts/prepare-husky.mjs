import { constants } from "node:fs";
import { access } from "node:fs/promises";
import { resolve } from "node:path";
import { spawn } from "node:child_process";

async function hasGitDirectory() {
  try {
    await access(resolve(process.cwd(), ".git"), constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

if (!(await hasGitDirectory())) {
  console.log("Skipping Husky installation because .git was not found.");
  process.exit(0);
}

const huskyBin = resolve(process.cwd(), "node_modules", "husky", "bin.js");

const child = spawn(process.execPath, [huskyBin], {
  cwd: process.cwd(),
  stdio: "inherit",
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
