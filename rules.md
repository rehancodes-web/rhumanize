# What pushes AI scores up

Every rule here came from a real test on 7 Dec 2026: the same post run through ZeroGPT, isgen, Decopy, Undetectable and QuillBot, changing one thing at a time. The score in brackets is what the broken version got and what the fixed version got. `check.js` catches the ones marked **auto**. The rest are on you when writing.

These matter most for posts, emails and messages. Commits and PRs are short lists and mostly don't trip them.

## Content

1. **Don't explain.** Lines that explain how something works or why it happened read as AI even in the user's exact words. Say what happened and stop. (Explaining paragraph: ZeroGPT 100%, isgen 65%, Decopy "mixed". Without it: 0%.) **auto** for the usual markers: "turns out", "the reason is", "which is why", "thats because", "it was how"
2. **No "it wasnt X, it was Y".** Any not-X-but-Y line, even a casual one. (ZeroGPT 100% with it, 16% without.) **auto**
3. **No studies or stats in a personal post.** "a study this year found ...", "35 to 65% of documents". (isgen and ZeroGPT both highlighted it.) Put numbers like that in a README or doc instead. **auto**
4. **Don't talk about AI detectors in a post.** Every version with a line about detector scores ("two of them said 100% ai", "got 100% ai on two detectors") went to 100% on ZeroGPT, 5 out of 5, however it was worded. One post that passed did mention a detector in passing ("until the detector stops flagging it"), so a passing mention isn't always fatal, but scores and results were every time. Put those in the README. **auto**
5. **Features go in as what they like, not as pitch lines.** "it remembers what was wrong so it doesnt happen again" (ZeroGPT 59 to 100%) passes as "the part i like the most is when something sounds off i just say rewrite and it remembers what was wrong" (0%).
6. **The problem talks to the reader, the product talks about the user.** Problem lines in "you" are fine. The product pitched to "you" ("it learns how you type", "writes for you") got 52% on isgen; the same lines about "me" got 0%. **auto** for lines that start with "it" and talk to "you"
7. **No side-by-side comparisons.** "sites do X, grammarly does Y, mine does Z" got ZeroGPT 100% even with detector words removed. "what i like about it compared to the humaniser sites is ..." got 12% and isgen 0%. Comparison tables belong in the README. **auto** for a paragraph where two or more lines start with a rival or "mine"

## Shape

8. **No matching parallel lines.** "your cover letter sounds like every other cover letter and your linkedin post sounds like every other linkedin post" got isgen 43%. String the list together with "and" in one line instead. **auto** for "your X sounds like" twice, and three lines in a row starting with the same word
9. **Not every line a neat 8 to 15 word sentence.** The first post, written one tidy sentence per line, got ZeroGPT and Phrasly 100% and Grammarly 80% even in the user's words, all lowercase. **auto** (warning only, the user's own messages sometimes land there too)
10. **Uneven line lengths.** Throw in a short line ("so i made a skill called rhumanize", "also its free") between long ones. **auto** (warning)

## Words

11. **No stock AI words.** delve, seamless, robust, leverage, thrilled, excited to share, game-changer and the rest of the list in `check.js`. **auto**, fails
12. **No words the user never types.** For this user: literally, lol, ngl, idk. The list is in `voice.md` under "Words they never type". **auto**
13. **No long dashes, no "what do you think?" ending, no neat lists of three.** **auto**

## What doesn't matter (tested, no change)

- lowercase vs normal capitals
- line breaks vs one block
- their vocab alone, without fixing the shape
- swapping single words

## About the detectors themselves

- ZeroGPT is unstable: cutting a passing post short took it from 0% to 38%, and one extra comma took that to 66%. Don't chase a single comma.
- Phrasly flagged every version tried, and sells its own humaniser.
- Grammarly and Phrasly need a sign-up after one free scan.
- So check at least two (ZeroGPT and isgen are free and quick) and log the scores in `detectors.md`.
- No tricks, ever: hidden characters, swapped letters or random typos get caught and wreck the text.
