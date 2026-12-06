import { mkdirSync, writeFileSync } from "node:fs";

// One funny line, spoken by a quantum computer: a breakup text that blames
// the observer effect — the moment you look at the relationship, it stops
// being together.
const line =
  "My quantum computer broke up with me by text: 'It's not you, it's the observer — the moment you looked at us, we stopped being together.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
