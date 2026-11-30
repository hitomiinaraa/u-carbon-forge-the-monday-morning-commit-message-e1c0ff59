// Keep the generated output byte-stable across repeated runs.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "fix(db): add the index the migration skipped because Sunday traffic was too polite to complain and Monday traffic was not.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
