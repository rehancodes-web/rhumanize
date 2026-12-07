# How AI detectors work, and what that means for rhumanize

*Written 7 Dec 2026 from what was known up to mid-2026. Web search was blocked when this was written, so recheck the newer tools before relying on details.*

## The main kinds

1. **Predictability scores (perplexity and burstiness).** A language model reads the text and measures how expected each next word is. AI text picks the likely word again and again, so it scores as very predictable (low perplexity). Human writing is lumpier: some sentences plain, some surprising, so the score jumps around (high burstiness). Early GPTZero worked mostly this way.
2. **Zero-shot statistical tests.** DetectGPT and Fast-DetectGPT check whether small rewordings make the text *less* likely to a model; AI text sits at a peak of likelihood, human text doesn't. Binoculars compares how surprising the text is to one model against how surprising a second model expected it to be, which works without training on any one AI.
3. **Trained classifiers.** Turnitin, Originality.ai, Pangram, Copyleaks and GPTZero's newer versions are models trained on huge sets of human vs AI text, including text run through "humanizer" and paraphrase tools. They pick up on style as a whole: stock words, even paragraph lengths, tidy structure, hedging, the same sentence shapes over and over.
4. **Watermarks.** Some generators (Google's SynthID for text, for example) nudge word choices in a hidden statistical pattern that a matching checker can find. It only works for text from that generator, and rewriting weakens it.
5. **Character trick checks.** Turnitin and others flag look-alike letters from other alphabets, zero-width or hidden characters, and white text, because people used them to dodge detectors.

## What's known about how well they work

- They're unreliable on short text. Most need a few hundred words, so a commit message gets a near-random score.
- They flag real human writing too, especially plain, simple or non-native English. A Stanford study (Liang et al., 2023) found detectors marked most TOEFL essays by non-native writers as AI.
- OpenAI withdrew its own AI text classifier in July 2023 because it was not accurate enough.
- No method can promise "never flagged": a detector can flag any text, including text a person typed by hand.

## So what rhumanize does

The text gets read as human because it is built the way a person writes, not because it hides anything:

| Detector signal | What rhumanize does |
|---|---|
| Too predictable (low perplexity) | Use the user's own words and specific facts (names, numbers, sizes, what broke). Specific details are the least predictable part of any text. |
| Too even (low burstiness) | Write in the user's real structure: long streams joined with "and"/"so"/"then", paragraphs that are one run-on thought, inline lists. Not tidy complete sentences of similar length. |
| Stock AI style (classifiers) | Ban the stock words and shapes listed in the `SKILL.md` checks, plus the post template (hook, problem, fix, features, question); follow `voice.md` instead. |
| Paraphrase-tool fingerprint | Don't reword AI text sentence by sentence. Rewrite from the facts list, in the user's voice. |
| Watermarks | Write fresh from facts in the user's voice instead of lightly editing a draft. |
| Character tricks | Never used. They are detected directly and break the text. |

The honest promise to the user: text that sounds like them and carries real details from their work. That beats every detector signal above, but no tool can guarantee a score.

## Real test, 7 Dec 2026

The first rhumanize LinkedIn post (right vocab, all lowercase, almost no full stops, but written as short tidy sentences, one per line) went through 10 free detectors:

| Detector | Score |
|---|---|
| ZeroGPT | 100% AI |
| Phrasly | 100% AI |
| Grammarly | 80% AI |
| Undetectable.ai | 59% AI |
| isgen | 57% AI |
| Smodin | "AI-impacted" (exact score paywalled) |
| JustDone | 0 to 20% AI |
| QuillBot | 0% AI |
| Scribbr | 0% AI |
| Decopy | 0% AI |

GPTZero, Copyleaks (captcha), Sapling, Surfer, Hive and BrandWell couldn't be run without an account or didn't return text results.

### What actually moves the score (ZeroGPT, one change at a time)

| Version | ZeroGPT |
|---|---|
| The user's own chat messages, as typed | 0% |
| A real news paragraph | 0% |
| The post: tidy sentences, lowercase, their vocab | 100% |
| Same tidy sentences with normal capitals and full stops | 100% |
| Same tidy sentences, different line breaks | 100% |
| Same facts rewritten as their long "and ... and ... so" streams | 0% |

Lowercase, vocab and layout did nothing. Sentence structure was the whole difference: AI writes one clean idea per sentence at an even length, and that pattern is what perplexity and burstiness scores catch, whatever words are inside it.

Phrasly still said 100% on the run-on version and counted the whole thing as a single sentence. Phrasly also sells its own humaniser, and its free checker started asking for a sign-up before the control (the user's own messages) came back, so it's unproven either way.

Takeaway: one detector passing proves little, and some flag almost everything. Write in the user's real structure because that's how they write, and accept that no score is guaranteed.

## Second round, 7 Dec 2026 (later the same day)

### ZeroGPT is unstable

| Test | ZeroGPT |
|---|---|
| The post that scored 0% earlier, run again | 0% |
| Its first 4 paragraphs on their own | 38% |
| Same 4 paragraphs with one comma added | 66% |
| One of the user's own messages, typed as sent, one thought per line | 0% |

Cutting a passing post short or adding one comma swings the score by 30 points or more. Don't treat any single ZeroGPT number as a verdict.

### What got flagged

A longer post added a paragraph explaining what the detectors caught ("it was how the sentences were built ...") and a study statistic. Results: ZeroGPT 100%, isgen 65%, Decopy 14% (verdict human, but those two paragraphs marked "mixed"), Undetectable 29% (human), QuillBot 0%. isgen and ZeroGPT both highlighted only the detector story and the statistic; the personal story paragraphs came out clean.

Every version with any line about detector scores went to 100% on ZeroGPT, including one with no contrast and no explaining. Without that line the same post scored 16%, then 0% once the feature line was told as "the part i like the most is ...".

### Final post scores

| Detector | Final post | First post (round 1) |
|---|---|---|
| ZeroGPT | 0% | 100% |
| isgen | 0% (100% human) | 57% |
| Undetectable.ai | 1% (human) | 59% |
| QuillBot | not rerun (0% on both earlier versions) | 0% |
| Grammarly | needs a sign-up now | 80% |
| Phrasly | needs a sign-up now, flagged every version tried | 100% |

### check.js calibration

The first version of `check.js` failed 9 of the user's own 22 longest messages on rhythm and structure. Their real typing sits in the same range as the flagged post, so those checks are now warnings with limits that 90% of their real messages pass. Fails are only for stock words and missing facts.

Takeaway: content matters as much as shape. Tell what happened, skip the explaining, the stats and the meta talk about AI, and check against more than one detector.
