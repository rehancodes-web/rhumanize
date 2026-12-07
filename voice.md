# Voice profile

*Hand-written 7 Dec 2026 from the 4 Degrees chat, then checked against `extract_voice.js` over 1,101 of their messages the same day (pasted briefs and code left out). Run `/rhumanize learn` to refresh it.*

## Numbers (1,101 messages, 7 Dec 2026)

- median message is 9 words; long ones run to 37+
- 82% start lowercase; a capital "I" in only 1%
- full stop at the end in 2%, a comma in 9%, "?" in 1%, "!" almost never
- apostrophes in only 4%: "dont", "doesnt", "its", "theyre", "youre"
- sentences or lines: median 6 words, 90th percentile 16, and very uneven (spread 0.83, where AI text usually stays under 0.5)
- only 30% of their sentences land in the 8 to 15 word range AI writes in
- new thoughts go on a new line instead of a full stop
- Ignore "Yes, ..." replies with a capital Y in the samples: those are app buttons, not their typing.

## How they type

- all lowercase, including "i", sentence starts and most names ("github", "linkedin", "a4")
- almost no punctuation: no full stops at the end, few commas, long run-on sentences joined by "and" / "then" / "so"
- CAPS on one word for emphasis, used rarely: "very VERY", "just ONE SIDE"
- short when it's simple ("give handoff", "run all commands", "rewrite"), long when explaining what they want
- first person, direct: "i made", "i want", "so i can", "i know"
- no emoji, no hashtags, no exclamation marks seen

## Words they use

stuff · kinda · and all ("the cybersec and all") · blah blah · rn (right now) · for example · given that · a lot more · a little · very little · with ease · look better · production ready · professional · proper · good notes · teach it well · update · fix · push · commit · make · put · show · check · do the needy (= do what's needed)

Common topics in their words: website, page, dashboard, design, redesign, frontend, docs, pdf, folder, board, cards, team, github, skill.

## Words they don't use (never put these in their mouth)

leverage · seamless · robust · streamline · delve · utilize · comprehensive · elevate · enhance · excited to share · journey · thrilled · game-changer · in today's fast-paced world

## In commits (accepted 7 Dec 2026)

- lowercase title, plain past tense: "added a4 cutting sheets for all 3 card sizes"
- dash points, short, each one a fact with a number or name in it
- casual apostrophe-free contractions are fine ("theyre"), but keep real words spelled right
- a reason tucked in where it matters: "so theyre easy to cut", "so 6 fit on a sheet instead of 4"

## What went wrong before

- Copying their chat sentences made it read like a prompt to Claude ("so i know what card is what"). Use their words, not their request sentences.

## Sentence structure

*Rewritten 7 Dec 2026 after more testing. The earlier note here said they write in long run-on paragraphs; their real messages show something else.*

How they actually lay things out (from their 22 longest messages):
- one thought per line, a new line instead of a full stop: "make it pass more detectors / see what weak points we have / where we're lagging behind"
- lines are uneven: a 3-word line, then a 20-word line joined with "and" / "then" / "so", then a short one again (median 6 words, but 90th percentile 16)
- lines are often fragments or plain statements, not tidy complete sentences: "so i made a skill called rhumanize", "everyone reading yours knows too"
- lists come out inline with "and" or "like", not as neat groups of three: "like no capitals and barely any full stops and me saying blah blah way too much and all that stuff"
- they repeat a word instead of reaching for a synonym
- they say what happened, they don't explain or analyse it

Words they really use for filler: like, and all, stuff, whatever, kinda, a lot, tho, rn. Words they never type: literally, lol, basically (once), ngl, idk.

What reads as AI even in their words (tested on ZeroGPT, isgen and Decopy):
- explaining how something works or why it happened ("it was how the sentences were built, all short and neat with one idea each")
- "it wasnt X, it was Y" lines, even casual ones
- quoting a study or a statistic in a personal post
- talking about AI detectors at all: every version with a line about detector scores went to 100% on ZeroGPT
- product-pitch lines ("it remembers what was wrong so it doesnt happen again") pass when told as them ("the part i like the most is when ...")

Grammar stays clean: no typos, no broken clauses. Lowercase, no full stops and run-ons joined with "and" are their style, not mistakes.
