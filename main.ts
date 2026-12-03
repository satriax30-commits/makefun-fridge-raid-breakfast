// Fridge Raid Breakfast: The $5 Student Recipe Contest
//
// Writes one fixed recipe text to /output/entry.txt (or the output directory
// the grader passes with --output, or $MAKEFUN_OUTPUT_DIR).
//
// Node 22, standard library only. No network, no clock, no randomness:
// the recipe is a fixed string, so two runs write byte-identical files.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** --name <value> out of the arguments, or the fallback. */
function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const ENTRY = `The Dorm-Raid Cheddar Oat Scramble — 10 minutes, one pan, ~36g protein.

Ingredients (1 serving):
- 2 eggs
- 40g rolled oats
- 60ml milk
- 100g Greek yogurt
- 30g mature Cheddar, grated
- 80g frozen pea-and-sweetcorn mix
- 1 tsp butter or oil
- 1/2 tsp smoked paprika, salt, pepper, hot sauce to taste

1. Melt the butter in a pan over medium heat; tip in the frozen veg and cook 90 seconds until it stops steaming.
2. Stir in the oats, milk and paprika; cover and simmer 1 minute until soft.
3. Beat the eggs with a pinch of salt, pour in, and scramble gently for 2 minutes until just set — pull them off a touch early, they finish in the pan's own heat.
4. Off the heat, fold in the Cheddar until it melts into ribbons, then dollop the cold yogurt on top: hot scramble, cold yogurt, crunchy-sweet veg.
5. Season, add hot sauce, eat straight from the pan.

Protein: ~36g per serving (eggs 12g, yogurt 10g, Cheddar 7g, oats 5g, milk 2g). Costs about a pound; washing-up is the pan and a bowl.`;

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// Self-check against the gate: UTF-8 text of 1 to 1000 characters, not only
// white space. Fail loudly instead of handing in a refused entry.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 1000) {
  process.stderr.write(`fridge-raid-breakfast: entry is ${charCount} chars, the gate wants 1..1000\n`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  process.stderr.write('fridge-raid-breakfast: entry is only white space\n');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

process.stdout.write(`fridge-raid-breakfast: wrote ${join(out, 'entry.txt')} (${ENTRY.length} chars)\n`);
