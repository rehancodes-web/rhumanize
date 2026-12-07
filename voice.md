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

## Sentence structure (the part detectors actually read)

*Found 7 Dec 2026 by testing on ZeroGPT: the same facts in their words scored 100% AI when written as tidy separate sentences, and 0% when written the way they really type. Vocab, lowercase and missing full stops didn't change the score at all. The structure did.*

- They think in long streams, not neat sentences. One thought runs into the next with "and", "so", "then", "like", "and then": "i was making a board game and every time i got it to write the summaries they sounded nothing like me and when i told it to use my words it just pasted my prompt back"
- A paragraph is often one sentence. A new paragraph is a new topic, not a new sentence.
- Lists come out inline, strung with "and" or "like", not as tidy groups of three: "like no capitals and barely any full stops and me saying blah blah way too much"
- They repeat a word instead of reaching for a synonym ("my words ... my own prompt ... my old messages")
- Small fillers sit in the middle of thoughts: "literally", "just", "like", "kinda", "or whatever", "and all"
- No setup lines, no punchline lines, no line that exists only to sound good

What AI does instead, and what gets caught: every sentence a complete clause of 8 to 15 words, one idea each, cleanly closed, then the next one. Lowercase doesn't hide that. Neither does swapping in their vocab.

Grammar stays clean inside the stream: run-ons joined with "and" are fine, broken clauses and typos aren't.
