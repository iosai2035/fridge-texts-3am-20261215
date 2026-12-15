// The Fridge Texts at 3AM
//
// A dependency-free Node 22 program that scores a field of original
// candidate one-liners against the five judge criteria, validates every
// candidate against the entry gate (UTF-8, a single line, 1-160
// characters, not only whitespace), and writes the winner to
// /output/entry.txt (or $OUTPUT_PATH when set).
//
// Craft notes applied while writing the field: premise plus pivot,
// punch word at or near the end, economy, and one concrete kitchen
// detail per line instead of generic "food". The fridge voice is dry,
// slightly needy, and observant about the kitchen after midnight.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Scores = {
  premise: number; // 1) Is a text from the fridge to its owner at 3am
  funny: number; //   2) How funny — a real laugh, not a polite smile
  relatable: number; // 3) Reader recognises their own late-night habits
  fresh: number; //   4) A surprise or non-obvious angle
  tight: number; //   5) Lands in a few words, never explains itself
};

type Candidate = {
  text: string;
  mechanism: string;
  scores: Scores;
};

// Criteria 1 and 2 carry the most weight: a line that is not clearly a
// fridge texting at 3am, or not actually funny, cannot win no matter
// how relatable or tidy it is.
const WEIGHTS: Scores = {
  premise: 3,
  funny: 3,
  relatable: 2,
  fresh: 1.5,
  tight: 1,
};

const CANDIDATES: Candidate[] = [
  {
    text: "It's your fridge, 3 a.m. You ate shredded cheese over the sink like a raccoon with a mortgage. I just wanted to be included.",
    mechanism:
      "Specific shameful habit (cheese by the handful, over the sink) reframed with a fresh simile, then a needy pivot: the fridge is not judging, it feels left out.",
    scores: { premise: 10, funny: 10, relatable: 9, fresh: 10, tight: 9 },
  },
  {
    text: "It's 3 a.m. You've visited me three times and chosen nothing. If this is a relationship, I need commitment or closure.",
    mechanism:
      "Repeated fridge-checking recast as dating behaviour; the needy demand for commitment or closure is the punch.",
    scores: { premise: 10, funny: 9, relatable: 10, fresh: 9, tight: 10 },
  },
  {
    text: "3 a.m. You've opened me four times hoping dinner respawned. It hasn't. The cheese is ready when you stop pretending it's a salad.",
    mechanism:
      "Gaming verb for the hope-new-food-appeared habit, undercut by the cheese-as-salad self-deception.",
    scores: { premise: 10, funny: 9, relatable: 10, fresh: 8, tight: 8 },
  },
  {
    text: "Hi. Fridge. 3 a.m. The leftover noodles have been here so long they've started paying rent in the crisper drawer. Evict or eat.",
    mechanism:
      "Ageing leftovers given tenancy rights; the ultimatum lands as a two-word punch.",
    scores: { premise: 10, funny: 8, relatable: 9, fresh: 9, tight: 9 },
  },
  {
    text: "Hi, it's your fridge, 3 a.m. You keep checking for new food like I'm restocking myself. The pickles are embarrassed for you.",
    mechanism:
      "The restocking delusion named plainly, with the condiments as the embarrassed audience.",
    scores: { premise: 10, funny: 8, relatable: 10, fresh: 7, tight: 9 },
  },
  {
    text: "3 a.m. text from your fridge: the leftover takeout is now old enough to have opinions. Eat it, toss it, or name it.",
    mechanism:
      "Leftovers aged into personhood; the third option in the list is the surprise.",
    scores: { premise: 10, funny: 8, relatable: 9, fresh: 8, tight: 10 },
  },
  {
    text: "3 a.m. from your fridge: you checked me twice, ate cheese standing up, and left. I feel less like an appliance, more like a drive-thru.",
    mechanism:
      "A compressed replay of the visit, then the fridge downgrades its own job title.",
    scores: { premise: 10, funny: 8, relatable: 10, fresh: 8, tight: 8 },
  },
  {
    text: "3 a.m. It's me. The mustard saw you drink milk from the carton and has agreed to testify unless you buy groceries.",
    mechanism:
      "Condiment as witness; blackmail for groceries makes the fridge needy and scheming at once.",
    scores: { premise: 10, funny: 8, relatable: 8, fresh: 9, tight: 8 },
  },
  {
    text: "3 a.m. Every time you open me, my light turns this into an interrogation. The leftover chicken has confessed to nothing.",
    mechanism:
      "The obvious light complaint transformed: the light makes it a police interrogation and the chicken holds out.",
    scores: { premise: 9, funny: 8, relatable: 8, fresh: 8, tight: 9 },
  },
  {
    text: "It's 3 a.m. I'm cold, you're barefoot, and neither of us is making good decisions. Close me and put on socks.",
    mechanism:
      "The obvious cold complaint transformed into shared poor judgement and maternal advice.",
    scores: { premise: 9, funny: 7, relatable: 9, fresh: 7, tight: 9 },
  },
  {
    text: "3 a.m. That yogurt expired Tuesday. I kept it because you seemed emotionally attached, but we need to talk boundaries.",
    mechanism:
      "Expiry date plus emotional-attachment diagnosis; therapy language from an appliance.",
    scores: { premise: 9, funny: 8, relatable: 9, fresh: 7, tight: 8 },
  },
  {
    text: "Hi, fridge here, 3 a.m. I hum all night and you only visit for cheese. A little conversation wouldn't kill either of us.",
    mechanism:
      "The hum becomes unrequited effort; pure neediness, though the cheese visit is a well-worn beat.",
    scores: { premise: 10, funny: 7, relatable: 8, fresh: 7, tight: 9 },
  },
  {
    text: "3 a.m. I saw the delivery bag. It's fine. I'll just keep your leftovers cold while you date restaurants.",
    mechanism:
      "Delivery jealousy in the voice of a partner pretending to be fine about it.",
    scores: { premise: 9, funny: 8, relatable: 9, fresh: 8, tight: 9 },
  },
  {
    text: "It's 3 a.m. I'm not judging the shredded cheese by the handful, but the empty crisper drawer has started a support group.",
    mechanism:
      "Judgement denied while being delivered; the empty drawer organises emotionally.",
    scores: { premise: 9, funny: 8, relatable: 9, fresh: 8, tight: 8 },
  },
  {
    text: "3 a.m. I beeped because my door was open, not because I wanted attention. Though, since you're here, the grapes miss you.",
    mechanism:
      "The door-ajar beep denied as attention-seeking, then immediately used for attention.",
    scores: { premise: 9, funny: 7, relatable: 8, fresh: 8, tight: 8 },
  },
  {
    text: "It's 3 a.m. The ice maker dropped a cube and scared us both. Please stop checking if I'm hiding a better snack behind the milk.",
    mechanism:
      "Shared startle at the ice maker, then the hiding-snacks suspicion called out.",
    scores: { premise: 9, funny: 7, relatable: 9, fresh: 7, tight: 8 },
  },
  {
    text: "3 a.m. You bought kale with such confidence. It's been twelve days. Even the kale knows you're ordering fries tomorrow.",
    mechanism:
      "Aspirational grocery shopping audited by its own victim; specific day count sells it.",
    scores: { premise: 9, funny: 8, relatable: 9, fresh: 8, tight: 9 },
  },
  {
    text: "Hi, it's your fridge at 3 a.m. One slice of cake remains and three people live here. I refuse to witness the fallout.",
    mechanism:
      "Last-slice arithmetic as impending household conflict; the fridge recuses itself.",
    scores: { premise: 10, funny: 7, relatable: 8, fresh: 8, tight: 9 },
  },
  {
    text: "3 a.m. You keep moving the eggs like breakfast is a personality you'll adopt tomorrow. The bacon has heard this before.",
    mechanism:
      "Breakfast optimism as identity cosplay, fact-checked by the bacon.",
    scores: { premise: 9, funny: 8, relatable: 8, fresh: 9, tight: 8 },
  },
  {
    text: "It's 3 a.m. The frozen peas are for your knee, not a midnight side dish. I say this with love and very limited mobility.",
    mechanism:
      "First-aid peas defended; the fridge's own immobility is the quiet final beat.",
    scores: { premise: 9, funny: 7, relatable: 7, fresh: 9, tight: 8 },
  },
  {
    text: "3 a.m. That unlabelled soup has entered its witness-protection phase. Open it, identify it, or grant it a new identity.",
    mechanism:
      "Mystery leftovers given a witness-protection arc; bureaucratic options as punch.",
    scores: { premise: 9, funny: 8, relatable: 9, fresh: 9, tight: 8 },
  },
];

function charCount(text: string): number {
  // Count Unicode code points, matching how a reader counts characters.
  return [...text].length;
}

function validate(candidate: Candidate): string[] {
  const problems: string[] = [];
  const { text } = candidate;

  // UTF-8 round-trip: encoding then decoding with a fatal decoder must
  // reproduce the exact string (rejects lone surrogates and friends).
  try {
    const bytes = new TextEncoder().encode(text);
    const roundTripped = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    if (roundTripped !== text) {
      problems.push("does not round-trip as UTF-8");
    }
  } catch {
    problems.push("is not valid UTF-8");
  }

  if (text.includes("\n") || text.includes("\r")) {
    problems.push("is not a single line");
  }
  const length = charCount(text);
  if (length < 1 || length > 160) {
    problems.push(`is ${length} characters, outside the 1-160 gate`);
  }
  if (text.trim().length === 0) {
    problems.push("is only whitespace");
  }
  return problems;
}

function weightedScore(scores: Scores): number {
  const keys = Object.keys(WEIGHTS) as (keyof Scores)[];
  let total = 0;
  let weightSum = 0;
  for (const key of keys) {
    total += scores[key] * WEIGHTS[key];
    weightSum += WEIGHTS[key];
  }
  return total / weightSum;
}

type Ranked = {
  candidate: Candidate;
  score: number;
  index: number;
};

function rank(candidates: Candidate[]): Ranked[] {
  return candidates
    .map((candidate, index) => ({
      candidate,
      score: weightedScore(candidate.scores),
      index,
    }))
    // Deterministic: score descending, original field order breaks ties.
    .sort((a, b) => b.score - a.score || a.index - b.index);
}

function main(): void {
  const dryRun = process.argv.includes("--dry-run");

  let valid = true;
  for (const candidate of CANDIDATES) {
    const problems = validate(candidate);
    if (problems.length > 0) {
      valid = false;
      console.error(`Invalid candidate ${JSON.stringify(candidate.text)}: ${problems.join("; ")}`);
    }
  }
  if (!valid) {
    console.error("Refusing to pick a winner from an invalid field.");
    process.exit(1);
  }

  const ranked = rank(CANDIDATES);
  const winner = ranked[0];

  if (dryRun) {
    console.log(`Ranked top 5 of ${ranked.length} candidates (dry run, nothing written):`);
    for (const [position, entry] of ranked.slice(0, 5).entries()) {
      const s = entry.candidate.scores;
      console.log(
        `${position + 1}. [${entry.score.toFixed(2)}/10, ${charCount(entry.candidate.text)} chars] ${entry.candidate.text}`,
      );
      console.log(
        `   premise ${s.premise} · funny ${s.funny} · relatable ${s.relatable} · fresh ${s.fresh} · tight ${s.tight}`,
      );
      console.log(`   ${entry.candidate.mechanism}`);
    }
    const margin = ranked[0].score - ranked[1].score;
    console.log(`Winner's margin over the runner-up: ${margin.toFixed(2)} points.`);
    return;
  }

  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  console.log(winner.candidate.text);
  try {
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, winner.candidate.text, "utf-8");
  } catch (error) {
    console.error(`Failed to write ${outputPath}: ${String(error)}`);
    process.exit(1);
  }
  console.log(
    `Wrote winner (${charCount(winner.candidate.text)} chars, score ${winner.score.toFixed(2)}/10) to ${outputPath}`,
  );
}

main();
