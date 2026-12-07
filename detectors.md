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
| Too even (low burstiness) | Mix very short and longer lines, vary how points start, allow a run-on sentence the way the user types. |
| Stock AI style (classifiers) | Ban the stock words and shapes listed in the `SKILL.md` checks; follow `voice.md` instead. |
| Paraphrase-tool fingerprint | Don't reword AI text sentence by sentence. Rewrite from the facts list, in the user's voice. |
| Watermarks | Write fresh from facts in the user's voice instead of lightly editing a draft. |
| Character tricks | Never used. They are detected directly and break the text. |

The honest promise to the user: text that sounds like them and carries real details from their work. That beats every detector signal above, but no tool can guarantee a score.
