import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const apiEvidence = "Verify library APIs against installed packages before use";
const fixEvidence = "when fixing, turn failures into failing checks, then confirm they pass";
const uncertainty = "if either cannot be done, name what remains unverified";

const sentence = `${apiEvidence}; ${fixEvidence}; ${uncertainty}.`;
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), sentence, "utf8");
