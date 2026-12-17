import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Enough. I'm forwarding this entire thread to the group chat's emergency contact: Dave's mum.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
console.log(entry.length + " chars");
