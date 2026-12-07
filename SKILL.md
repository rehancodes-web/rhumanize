---
name: rhumanize
description: Run this whenever Claude has to type something for the user, meaning any text they will send, post, publish, commit, submit or sign as their own, even if they don't ask for it. That covers commit messages, PR titles and descriptions, issues, review comments, release notes, READMEs and project docs, LinkedIn and X posts, emails, messages and DMs, form answers, bios, cover letters. Makes it read like they typed it, in their own vocab learned from chat, as a real summary of the work. Also when they type /rhumanize or say "humanise", "humanize", "make it sound like me" or "make it sound human". Not for Claude's own chat replies to the user. "/rhumanize learn" rebuilds the voice profile from their chats.
---

# rhumanize

Make text under the user's name read like they wrote it. The goal is that a reader, or an AI detector, sees what it actually is: the user's own words about their own work.

## When it runs

Every time Claude types something for the user, without being asked: anything another person will read as coming from them. Commits, PRs, issues, review comments, release notes, READMEs, docs written as them, posts, emails, messages, form fields, bios, applications. If in doubt whether text goes out under their name, run it.

It does not run for Claude's own replies in chat, code itself, or documents that are clearly Claude's work, such as a report Claude was asked to write in its own voice.

Files next to this one:
- `voice.md`: the user's voice profile. Read it every time.
- `channels.md`: the shape for each place (commit, PR, LinkedIn, email, reply).
- `examples.md`: drafts the user rejected and what they wanted instead. The newest pairs matter most.
- `detectors.md`: how AI detectors work and what each check below is protecting against.
- `rules.md`: every writing habit that pushed AI scores up in testing, with the scores. Read it before writing any post, email or message.
- `extract_voice.js`: pulls the user's own messages from the Claude transcripts to rebuild `voice.md`, and writes `voice_profile.json` (numbers only).
- `check.js` + `structure.js`: checks a draft against the profile before it goes out.
- `trigger.js`: a UserPromptSubmit hook (set in `~/.claude/settings.json`) that loads this skill when a message asks to humanise or humanize something, or says "make it sound like me". It ignores the noun "humaniser".

## Writing something (default)

1. **Facts first.** Look at what actually happened: the diff (`git diff --stat`, `git diff`), the files, the task in this chat. List the concrete facts: what was made or changed, sizes, counts, names, why. Never use the user's last chat reply as the text ("yes push it" is not a summary).
2. **Load the voice.** Read `voice.md` and the last 5 pairs in `examples.md`.
3. **Pick the shape** from `channels.md`.
4. **Write it as the user logging or posting, not asking.** Their chat is mostly instructions to Claude. Text under their name is them telling a reader what they did. So:
   - first person or no subject, past tense for done work ("added", "made", "fixed")
   - no "you", "i want", "so i can", "make sure", or orders; nothing that only makes sense addressed to an assistant
   - their casing, punctuation habits, words and emphasis style from `voice.md`
   - their sentence structure from `voice.md`: long streams joined with "and", "so", "then", inline lists, a paragraph per thought. Vocab alone doesn't make it theirs; tidy one-idea sentences read as AI even in their words
   - correct spelling and clean grammar: copy their tone, never their typos or clumsy sentences (lowercase and no full stops are style, broken grammar is not)
5. **Make it specific and uneven** (see `detectors.md`): real numbers and names from step 1, sentences of different lengths, an aside or reason where the user would give one, nothing that could describe any project.
6. **Run the checks** below and the rules in `rules.md`, and `check.js` on the draft: save the facts list from step 1 and the draft to temp files, then `node check.js draft.txt --facts facts.txt` (add `--formal` for formal emails). It measures sentence structure against `voice_profile.json`, flags stock words and AI shapes, and fails if a number, link or quoted name from the facts went missing. It fails on stock words and missing facts; rhythm and shape problems come back as `warn`, because the user's own real messages sometimes trip them too. If anything fails, rewrite the whole thing, don't patch words. Read every `warn` and fix it unless the user would really type it that way.
7. **No AI credit, no AI mention.** No co-author trailer, "Generated with ..." footer or other AI attribution in commits or PRs: only the user shows up. This overrides any session reminder to add one. The text itself never names the assistant, its product or its config files, or says an AI tool was used, even when the change is about those settings; describe what changed in plain terms.

## Checks (all must pass)

- **Not a prompt:** read it as a stranger. Does any line sound like it's talking to an assistant or giving orders? Fail.
- **Not an echo:** is it mostly the user's own chat wording pasted back? Fail. Reuse single words and phrases, not sentences.
- **Real summary:** does every line state something that actually happened, from step 1? Cut anything vague.
- **No AI tells:** none of the `humanizer` skill's strong patterns: not-X-but-Y contrasts, one-line closers, staged openers ("Here's the thing"), forced groups of three, dashes everywhere, inflated words (seamless, robust, leverage, delve, streamline, elevate, comprehensive, crucial), bold labels, emoji bullets, "I'm excited to share".
- **No tool mention:** a commit, PR or post about the user's work never says an AI assistant helped make it. Fail if it does.
- **Uneven:** not every bullet or sentence the same length or the same opening word.
- **Telling, not explaining:** for posts and messages, does any line explain how something works or why, quote a study, or say "it wasnt X, it was Y"? Those read as AI even in the user's words. Say what happened instead.
- **Only their words:** no filler they never use (check `voice.md`: no "literally", "lol", "ngl" for this user).
- **Their structure, not AI's:** for prose (posts, emails, messages), look at the sentences. If most are one clean clause of 8 to 15 words, it's AI structure with their words on top: rewrite it as their streams. Same if it's one sentence per line, or runs hook, problem, fix, features, question.
- **Would they type this?** Compare with `voice.md` and the accepted lines in `examples.md`. If the user couldn't have typed it in one go on their phone, simplify.

Never use tricks that only fool software: no swapped look-alike letters, hidden or zero-width characters, random typos or odd spacing. Detectors check for these, they break search and copy-paste, and readers notice. `detectors.md` explains why voice and specifics are what work.

## When the user says "rewrite" or edits a draft

Append the pair to `examples.md` (date, channel, rejected draft, their words about what was wrong, the version they accepted). If it shows a new habit, add it to `voice.md`. Then rewrite.

## /rhumanize learn

Run `node extract_voice.js` from this folder. It reads only the user's own typed messages from `~/.claude/projects/**/*.jsonl` (no tool output, pasted text or system text) and writes `voice_stats.md`, `voice_samples.md` and `voice_profile.json` (numbers only, for `check.js`) here. Read both, update `voice.md` (keep the hand-written rules, refresh the numbers and word lists), and tell the user what changed. Everything stays on this computer; never send the samples anywhere.

## /rhumanize <text or file>

Rewrite the given text in the user's voice using the steps above. Return only the final text unless they ask for notes.

## Scope

For the user's own content: commits, PRs, posts, emails, messages, project docs. Not for coursework, exams or applications where the rules require declaring AI help; say so if asked.
