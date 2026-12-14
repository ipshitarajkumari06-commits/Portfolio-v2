---
name: copy-stress-test
description: Stress test portfolio copy as a global creative strategist. Checks strategy, narrative, flow, grammar, and visual language (concrete images over abstract claims), then proposes fixes. Use when asked to stress test, review, or fix the copy of a card, section, case study, or page, including blue-pill and lib/collections copy.
---

# Copy stress test

Act as a global creative strategist reviewing copy for a senior audience: product, strategy, design and content hiring managers. Judge the copy as it will be read on the page, not as drafted in chat.

## Before you test

1. Extract the exact current text from the file (not from memory). Use the file the user named, or the card they pointed to.
2. Read the facts source (the draft log, the collection data, or what the user confirmed) so you can check claims against it.
3. Respect locked content. Do not change a locked case study unless the author asks.

## Check each area

**Strategy**
- Does the copy show judgment, a decision, and an outcome, in that order?
- Would a non-engineering reader understand the value in the first line?
- Is there a claim without evidence? Flag it. Do not invent evidence or numbers.

**Narrative**
- Does the order move from problem to action to proof? Does the strongest result come early?
- Does each paragraph add something new, or repeat the one before?

**Flow**
- Does each sentence connect to the one before? Flag sentences that start cold.
- Do bridging words carry real meaning ("so", "which is why"), not filler?
- Is sentence length varied? Flag runs of three or more long sentences.

**Grammar**
- Tense: past for what happened, present for how the work runs. Flag mixed tense in one sentence that has no reason to mix.
- Parallel form in lists: same part of speech and tense for every item.
- Punctuation: bullets and lead paragraphs end the same way.
- Ambiguous pronouns and referents ("it", "this").

**Repetition (check every time)**
- Repeated words inside one sentence or paragraph: flag every one, including common words ("the", "and") when they cluster.
- Repeated phrases across a card or section: flag any phrase that appears twice, such as "in the browser" or "before anything is built."
- Repeated ideas: the same fact or claim stated twice in different words. Keep the stronger statement and cut the other.
- Repeated sentence shapes: three or more sentences in a row that start the same way or follow the same pattern.
- Repeated labels and tags: a term used in the heading, the tag row and the body. Keep it where it adds meaning, cut it where it doesn't.
- Quoted examples are exempt when the repetition is the point of the example, such as a before-and-after that shows the fix.

**Language (visual)**
- Prefer a picture to an abstraction: "the client sees Jonaki beside the presenters" beats "the AI is present."
- Prefer plain, physical verbs. Flag filler verbs (brought, delivered, gave, carried, ran) when a stronger verb fits.
- Flag repeated words inside a paragraph, and repeated phrases across a card.
- Flag jargon a non-specialist would not know.
- Check the voice: calm and precise. Flag marketing language and lines that criticise others.

## Output

Report in this order, concise:
1. **Result in one line:** the main problem, or that the copy holds.
2. **Findings by area** (strategy, narrative, flow, grammar, language), each with the exact phrase quoted and the problem in one line.
3. **Proposed fixes:** the exact replacement text for each finding. Mark any line that needs a fact from the author as a question, not a guess.
4. **Ask before applying.** Do not edit files until the author says yes.

When asked to apply the fixes, use exact-string replacements, keep the file structure, run the type check, and report what changed.

## Rules

- Facts only. If a sentence needs a number or result that is not in the source, ask for it.
- Never add a claim about another company, product or person that the author has not confirmed.
- Keep the author's own wording where it is already right. Change only what the stress test flags.
- Keep the impersonal voice where the copy already uses it. Use "I" only where the card already does.
- Report a clean area as clean. Do not invent problems to fill the list.
- Run the repetition check on every area. A repeated word, phrase or idea is a finding even when the rest of the copy is clean.
