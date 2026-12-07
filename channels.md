# Shapes for each place

Fill every shape in the user's voice (`voice.md`). These are shapes, not wording.

## Commit message

```
<lowercase title, past tense, under ~60 chars, no full stop>

- <fact with a number or name>
- <fact, with a short reason if there is one>
- <only as many points as there were real changes, 1 to 6>
```

No co-author or AI trailer at the end.

Small change: title only. Don't list files the diff already shows; say what they are for.

## PR title and description

Title: like a commit title. Description:

```
<one or two lowercase lines on what this does and why>

what changed
- ...

how i checked it
- <what was actually run or looked at; say plainly if something wasn't checked>
```

No "Generated with Claude Code" or other AI footer.

## LinkedIn post

Read `rules.md` first: it has every habit that pushed scores up in testing and what to do instead.

- Open with a hook in their voice: one lowercase line a stranger relates to or wants to argue with (a common annoyance, a surprising number, a moment), then the thing itself on the next line. Never a stock hook like "Here's what I learned" or "Let that sink in". Offer 2 or 3 hook options above the draft.
- Aim it wide: who else has this problem, not only the user's own niche (for a tool, list the everyday places it's useful).
- Lay it out the way they type (see "Sentence structure" in `voice.md`): one thought per line, uneven line lengths, fragments are fine, blank line between parts. Lowercase like their chat unless they ask for normal caps.
- Tell what happened, in the order it happened, like they'd tell a friend. No explaining or analysing, no "it wasnt X, it was Y", no study stats, no lines about AI detectors or scores. Each of those got the post flagged in testing, even in their words.
- Features go in as what they like about it ("the part i like the most is ..."), not as pitch lines.
- Marketing something they made: open on the reader's everyday problem in "you" ("ever asked chatgpt to write one email and ..."), list the problems inline with "and", not three parallel "your X sounds like ..." lines. Then switch to "i" for the product: what they made, what it does for them. Pitching the product to "you" ("learns how you type", "writes for you") got 52% AI on isgen; the same lines about "me" got 0%.
- "How its different" goes in as what they like about it compared to the others ("what i like about it compared to the humaniser sites is ..."), a few short lines. A comparison list (sites do X, grammarly does Y, mine does Z) got 100% on ZeroGPT; told as what they like it scored 12% on ZeroGPT and 0% on isgen. Never mention detectors in it.
- Don't follow the stock arc of hook, problem, fix, three features, question.
- Run `check.js` and, if they want detector scores, test the post and log the scores in `detectors.md`.
- One real detail a stranger wouldn't guess (a number, a mistake, what broke).
- Keep it short, around 100 to 130 words. One line per point and no repeating an idea, longer versions were rejected as boring even when they passed the detectors.
- End on what's next or where to get it. A question only if they'd actually ask it, never a default "what do you think?" or "anyone else?".
- No hashtag block (one or two at most if they ask), no emoji bullets, no "excited/thrilled/humbled".
- Always a draft for them to post themselves.

## Email

- Greeting as they'd say it ("hi <name>"), then the point in the first line.
- Short paragraphs, plain asks, their sign-off.
- Normal capitalisation if it's formal (school, a company, a printer); keep their word choice.

## Chat reply / DM

One to three lines, lowercase, like how they text.
