# Rejected drafts and what the user wanted

Newest at the bottom. Add a pair every time the user says "rewrite" or changes a draft.

---

## 7 Dec 2026 · commit · 4 Degrees a4 sheets

**Rejected (1):** written in Claude's normal voice.
```
A4 cutting sheets for each card size; rebuild all print files

Three A4 PDFs in a4/ (64x88, 68x93.5, 96x132 mm) place every card side
at actual size on one side of the sheet, 2 mm apart, labelled
'N front' / 'N back'. Print files and component book re-exported.
```
**What was wrong:** didn't sound like them at all.

**Rejected (2):**
```
made a4 cutting sheets for every card size

put all the cards from the size folders onto a4 sheets with a very little gap so i can cut them with ease, everything on just ONE side, each card labelled like 1 front 1 back so i know what card is what. also rebuilt all the print files and the component book
```
**What was wrong (their words):** "this still looks like a prompt i sent to you. i want it to be like i typed the github summary myself"

**Accepted:**
```
added a4 cutting sheets for all 3 card sizes

- 64x88, 68x93.5 and 96x132 cards laid out at actual size on a4, one side only
- 2mm gap between cards so theyre easy to cut
- label under every card (1 front, 1 back etc)
- 68x93.5 cards turned sideways so 6 fit on a sheet instead of 4
- re-exported all the print files and the component book, no design changes
```
**Lesson:** their words, not their request sentences. A commit is a log of what got done.

---

## 7 Dec 2026 · linkedin · rhumanize launch post

**Rejected:** opened with "made a skill that writes my commit messages the way i actually type" and was all about commits.

**What was wrong (their words):** "not commits / i want a broader target / where this skill could be used a lot more kinda stuff / then write the linkedin post with hooks as well"

**Lesson:** aim posts at everyone who has the problem, not the user's niche. Open with a hook line in their voice, and give hook options.

**Follow-up (same post):** "use hook 2 and i want it to be more like telling them a problem that they face everyday and that i solved it"

**Lesson:** for posts about something they made: hook, then the reader's everyday problem in a few lines, then "i had it too so i fixed it", then what it is. Problem first, product second.

**Hook rejected:** "everything AI writes for you sounds like AI wrote it" ("the first line sounds kinda weird"). Saying "AI" twice in one line reads clunky. **Lesson:** hooks should sound like something they'd actually say out loud.

**Accepted hook:** "ever read a message and just knew chatgpt wrote it / everyone reading yours knows too", followed by the everyday problem, then "i had the same problem so i fixed it".

**Line rejected:** "\"i hope this message finds you well\" and a dash in every sentence give it away" ("dont make grammatical mistakes like that tho"). **Lesson:** casual is fine, clumsy grammar isn't. Every sentence must read cleanly; no quote-as-subject constructions.

---

## 7 Dec 2026 · linkedin · detector test

**Caught (100% on ZeroGPT and Phrasly, 80% Grammarly):** the launch post, in their vocab and lowercase, but each line a short complete sentence:
```
ever read a message and just knew chatgpt wrote it
everyone reading yours knows too
i had the same problem so i fixed it
```

**What they asked:** "why did we get caught by so many even though youre using my vocab / is it the structure we're using to write it?"

**Answer, from testing:** yes. The same facts written as one of their streams scored 0% on ZeroGPT:
```
so i was making a board game called 4 degrees and every time i got chatgpt or claude to write the github summaries for it they sounded nothing like me and when i told it to use my words it literally just pasted my own prompt back in as the commit
```

**Lesson:** vocab is the easy part. Write in their structure: long "and ... so ... then" streams, one paragraph per thought, inline lists, no one-line-per-sentence posts.

---

## 7 Dec 2026 · linkedin · final post

**Flagged (ZeroGPT 100%, isgen 65%):** a version that added
```
so i kept changing one thing at a time ... it was how the sentences were built, all short and neat with one idea each, which is not how anyone actually types
also a study this year found that humaniser sites change or drop a number or a name in 35 to 65% of the documents they rewrite
```
Explaining, a contrast and a study stat. The personal paragraphs around them passed.

**Also wrong:** "literally" got put in their mouth. They never type it.

**What they asked:** "rewrite the readme and linkedin posts like me one final time / it has to be completely like me"

**Final (ZeroGPT 0%, isgen 0%, Undetectable 1%):**
```
ever read a message and just knew chatgpt wrote it
everyone reading yours knows too

i was making a board game called 4 degrees and every time i got chatgpt or claude to write the github summaries for it they sounded nothing like me
and when i told it to use my words it just pasted my own prompt back in as the commit

so i made a skill called rhumanize
it goes through my old messages, about 1,100 of them, and learns how i actually type
like no capitals and barely any full stops and me saying blah blah way too much and all that stuff
then anything it writes for me like emails or posts or whatever comes out sounding like me

the part i like the most is when something sounds off i just say rewrite and it remembers what was wrong so it doesnt do it again

its free on github if anyone wants to try it with their own messages
github.com/rehancodes-web/rhumanize
```
**Lesson:** one thought per line like their chat, say what happened, features as "the part i like the most", no explaining, no stats, no detector talk.

---

## 7 Dec 2026 · linkedin · marketing version

**What they asked:** "write the linkedin post linkedin specific like how i would market something i made / target issues that people actually face with the solution we offer"

**Flagged on isgen:** three parallel problem lines ("your cover letter sounds like every other cover letter and your linkedin post sounds like ...") at 43%, then the product pitched to "you" ("it learns how you actually type ... writes for you") at 52%.

**Passed (isgen 0%, ZeroGPT 0%):** reader's problem in "you" with the list inline, product in "i":
```
ever asked chatgpt to write one email and it starts with "i hope this message finds you well"
and then you end up rewriting the whole thing anyway

if you use ai to write stuff you probably know this
cover letters and linkedin posts and even whatsapp replies all come out sounding like the same person
and telling it to make it sound like you doesnt help since it has no idea how you type

i had the same problem with the github summaries for a board game im making so i made a skill called rhumanize
...
```
**Lesson:** problem as "you", solution as "i". No parallel lists, no pitching.

---

## 7 Dec 2026 · linkedin · problems / solution / how its different

**What they asked:** "what problems they face everyday / how we solve it / how we are different"

**Flagged (ZeroGPT 100%):** the different part as a comparison list: "most humaniser sites just swap words around till a detector stops flagging it ... grammarly and chatgpt have a write in my style thing now too but that all stays inside their apps / mine learns from every message i typed ...". Still 100% with the detector phrase taken out.

**Passed (ZeroGPT 12%, isgen 0%):**
```
what i like about it compared to the humaniser sites is it actually sounds like me since it learned from my own messages
and when something sounds off i just say rewrite and it remembers what was wrong so it doesnt do it again
its just text files on my computer so i can open them and change whatever
also its free
```
**Lesson:** the difference as what they like, not a side-by-side.

---

## 7 Dec 2026 · linkedin · shorter version

**Rejected:** the 230-word problems / solution / difference post (it passed the detectors). Their words: "this is very boring / make it shorter and point specific while covering what all stuff i asked you to cover"

**Accepted direction (117 words, ZeroGPT 0%, isgen 0%):**
```
ever asked chatgpt to write one email and it starts with "i hope this message finds you well"

cover letters and posts and even whatsapp replies all come out sounding like the same person
and telling it to sound like you doesnt help since it has no idea how you type

so i made rhumanize
it read about 1,100 of my old messages and now anything it writes for me sounds like me, no capitals and blah blah and all
if something sounds off i just say rewrite and it remembers for next time

what i like about it over the humaniser sites is it learned how i type from my own messages
and its free

github.com/rehancodes-web/rhumanize
```
**Lesson:** posts stay short, around 100 to 130 words. One line per point, no backstory padding, no repeating the same idea twice. Passing the detectors isn't enough if it's boring.
