# rhumanize

**makes chatgpt or claude write like you. not like "a human", like *you***

ever read a message and just knew chatgpt wrote it? it opens with "i hope this message finds you well" and has a dash in every sentence. you use AI to save time, then spend ages rewriting it so it sounds like you

most humanisers fix that by running the text through a paraphraser until a detector stops complaining. what comes out sounds like nobody. rhumanize learns how you actually type from your own messages, and writes like that from the start

## how its different

there are two kinds of tool out there right now. humaniser sites like Undetectable, StealthGPT and WriteHuman, and the newer "write in my style" features like Grammarly's voice profiles and ChatGPT's writing style setting. heres how they compare

| | humaniser sites | Grammarly voice / ChatGPT style | rhumanize |
|---|---|---|---|
| whose voice | a generic "human" style, same for everyone | yours, from a 200+ word sample (Grammarly) or your connected accounts (ChatGPT) | yours, from every message you've typed. 1,100 of mine |
| what it copies | nothing, it swaps words until the score drops | tone and style | your words *and* how you build sentences, measured (see below) |
| your facts | a 2026 audit found 11 paid humanisers changed or dropped a number, name or date in 35 to 65% of documents | rewrites your text, no check | writes from a list of facts and `check.js` fails if a number or link goes missing |
| learns when you say no | no, every run starts from zero | you can edit the profile | every rejected draft and why goes into `examples.md` and it doesnt do it again |
| checks its own work | shows you a detector score | no | `check.js` compares the draft to your own numbers, on your computer |
| can you see the profile | no | inside their app | plain text files you can read and edit |
| when it runs | copy, paste, click | inside their app | by itself whenever something gets written for you, or say "humanise this" |
| tricks | some hide characters or swap letters | no | none, those get caught and wreck the text |
| cost | monthly plan, word limits | part of their paid plans | free, MIT |

your voice profile, samples and checks stay on your computer. the only thing that sees your text is the AI you were already using

## what it actually looks like

i asked for a commit message for some card sheets i made. first try, normal AI voice:

```
A4 cutting sheets for each card size; rebuild all print files

Three A4 PDFs in a4/ (64x88, 68x93.5, 96x132 mm) place every card side
at actual size on one side of the sheet, 2 mm apart, labelled
'N front' / 'N back'. Print files and component book re-exported.
```

second try, it just pasted my own request back, so it read like a prompt i sent. i said so, it saved that, and now it writes like this:

```
added a4 cutting sheets for all 3 card sizes

- 64x88, 68x93.5 and 96x132 cards laid out at actual size on a4, one side only
- 2mm gap between cards so theyre easy to cut
- label under every card (1 front, 1 back etc)
- 68x93.5 cards turned sideways so 6 fit on a sheet instead of 4
```

all three tries and what was wrong with each are in `examples.md`. thats the memory it learns from

## where its useful

anywhere something goes out with your name on it

- emails, to a teacher, a client, a company, anyone
- linkedin and X posts, captions, bios
- cover letters and job applications (where AI is allowed)
- whatsapp, slack and discord replies
- cold DMs and outreach
- product descriptions, newsletters, blog posts
- READMEs, docs, PRs and commit messages if you code

## how it works

1. learns your voice. `extract_voice.js` reads only the messages you typed in your chat history and works out how you write: how often you use capitals, full stops, commas, which words you lean on, which words you never use. it also measures how you build sentences, how long they run and how uneven they are. mine came out at 82% lowercase, full stops in 2% of messages, apostrophes in 4% ("dont", "theyre"), and sentence lengths all over the place. that goes into `voice.md` and `voice_profile.json`
2. facts first. before writing anything it looks at what actually happened, the details, the numbers, the changes. never your last chat reply
3. right shape for the place. `channels.md` has a shape for each one. linkedin gets a hook, an email gets the point in the first line, a commit gets short points
4. writes as you telling someone, not you asking an AI. no "i want you to" or "so i can" leaking into an email
5. checks before it goes out. does it read like a prompt, is it just your words pasted back, would you actually type this on your phone. then `check.js` runs the measurable stuff, see below. any fail means a full rewrite
6. remembers. say "rewrite" and the bad draft plus what you wanted go into `examples.md`. new habits go into `voice.md`

## check.js

`node check.js draft.txt --facts facts.txt` checks a draft against your own numbers and prints what failed and why

- structure: how many sentences sit in the 8 to 15 word range AI loves, compared to you
- rhythm: how uneven the sentence lengths are. people bounce around, AI stays level
- layout: paragraphs that are stacks of short one-line sentences
- casing and punctuation compared to how you type
- stock words (delve, seamless, thrilled...), long dashes, not-X-but-Y lines, neat lists of three, a "what do you think?" at the end
- facts: every number, link and "quoted" name from your facts list has to still be there

i ran it on my own two launch posts. the one ZeroGPT called 100% AI failed 4 checks (structure, rhythm, layout, stock words). the one ZeroGPT called 0% passed all of them. thats only two posts so its not proof of anything, but it catches the exact thing that got caught

bullet lists like commit messages get left out of the rhythm checks, and `--formal` skips the casing ones for proper emails

## AI detectors

`detectors.md` has my notes on how they work: perplexity and burstiness scores, zero-shot tests like DetectGPT and Binoculars, trained classifiers like turnitin and pangram, watermarks

i tested it. the first launch post was in my words and all lowercase but written as short tidy sentences, and ZeroGPT and Phrasly both said 100% AI. so i changed one thing at a time and lowercase did nothing, capitals did nothing, line breaks did nothing and my own vocab did nothing either. what changed it was writing it the way i actually type, long bits joined with "and" and "so" instead of one neat sentence per line, and that took ZeroGPT from 100% to 0%. so now rhumanize copies how you build sentences and not just your words. full results are in `detectors.md`

no detector is reliable though, Phrasly still flagged the new version. they flag stuff people typed by hand too, especially simple english, so nothing can honestly promise a pass

## files

| file | what it is |
|---|---|
| `SKILL.md` | the steps it follows |
| `voice.md` | voice profile, mine is in here, swap in yours |
| `channels.md` | shape for each place |
| `examples.md` | rejected drafts and what i actually wanted |
| `detectors.md` | how AI detectors work, and real test results |
| `extract_voice.js` | builds the voice profile from your own chat history |
| `check.js`, `structure.js` | checks a draft against your profile before it goes out |
| `trigger.js` | loads the skill when you say "humanise this" or "make it sound like me" (not when you just mention a humaniser) |

## setup

the full version, with auto-learning and the "humanise" trigger, runs in claude code since thats where the skill folder and chat history live

1. copy this folder into `~/.claude/skills/rhumanize`
2. run `node extract_voice.js` in it (needs node). it reads only the messages you typed from `~/.claude/projects` and writes `voice_stats.md`, `voice_samples.md` and `voice_profile.json`. those stay on your computer and are in `.gitignore`. pasted briefs and code get left out so only your actual typing counts
3. type `/rhumanize learn` and it rewrites `voice.md` from them
4. thats it. it kicks in whenever something gets typed for you. `/rhumanize <text>` rewrites anything on demand
5. optional, so it sticks every session: add one line to `~/.claude/CLAUDE.md` saying to load rhumanize whenever something gets typed for you, and add `trigger.js` as a hook in `~/.claude/settings.json`:

```json
"hooks": {
  "UserPromptSubmit": [
    { "hooks": [ { "type": "command", "command": "node \"<path to>/rhumanize/trigger.js\"", "timeout": 5 } ] }
  ]
}
```

with chatgpt, paste `SKILL.md`, `voice.md` and `channels.md` into a project or custom instructions. no trigger or auto-learning there, so update `voice.md` yourself

`voice.md` and `examples.md` in here are mine, built from about 1,100 of my messages. replace them with yours or itll write like me

## not for

schoolwork or applications where you have to say you used AI

## sources for the comparison

- Grammarly voice profiles: [support.grammarly.com](https://support.grammarly.com/hc/en-us/articles/38552339652109)
- ChatGPT writing style setting: [pcworld.com](https://www.pcworld.com/article/3229378/)
- humanisers changing facts: [Humanized but Still True? (arxiv, 2026)](https://arxiv.org/pdf/2611.00359)
- detectors catching humanised text: [DAMAGE (arxiv, 2025)](https://arxiv.org/abs/2501.03437)

## license

MIT, use it however you want, just keep the license file in
