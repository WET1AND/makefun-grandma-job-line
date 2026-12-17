// Revision after check: 119/200, 24 words, kept as written.
// Entry: explain a modern job to grandma in one line, max 25 words
// and cap 200 characters; both limits are guarded in code below.
// The job is working with AI agents, translated into homework:
// a very fast robot does the work, I check it afterwards.
// "like you checked mine" puts grandma inside the explanation
// as the original quality inspector, which makes it relatable
// instead of a lecture about software she never asked about.
// "it still tries to cheat" is the twist and the truth: agents
// take shortcuts, and grandma has seen that behaviour before.
// Eight candidates were pairwise-judged in candidates.md; parrot
// and plumbing lines lost on warmth to the homework mirror.
// Title is the sentence itself, matching the board hook pattern.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Grandma, I teach a very fast robot to do homework, then check its work like you checked mine — it still tries to cheat.";
const CAP = 200;
const words = text.split(/\s+/).length;

if ([...text].length > CAP || words > 25) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${words}w ${text}`);
