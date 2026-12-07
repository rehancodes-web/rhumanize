# rhumanize

**makes chatgpt or claude write like you. not like "a human", like *you***

ever read a message and just knew chatgpt wrote it? it opens with "i hope this message finds you well" and has a dash in every sentence. you use AI to save time, then spend ages rewriting it so it sounds like you

most humanisers fix that by running the text through a paraphraser until a detector stops complaining. what comes out sounds like nobody. rhumanize learns how you actually type from your own messages, and writes like that from the start

## how its different

| | most AI humanisers | rhumanize |
|---|---|---|
| whose voice | a generic "human" style, same for everyone | yours, learned from your own messages |
| how | paraphrase and swap words in text AI already wrote | starts from the real facts and writes fresh in your voice |
| learns from you | no, every run starts from zero | every time you say "rewrite", it saves what was wrong and doesnt do it again |
| where your text goes | pasted into their website | nowhere. voice profile and chat history stay on your computer |
| when it runs | when you copy, paste and click | by itself, whenever something gets written for you. or just say "humanise" |
| tricks | some hide characters or swap letters to fool detectors | none. those get caught and wreck the text |
| cost | monthly plan, word limits | free and open source |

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

1. learns your voice. `extract_voice.js` reads only the messages you typed in your chat history and works out how you write: how often you use capitals, full stops, commas, which words you lean on, which words you never use. mine came out at 80% lowercase, full stops in 4% of messages, apostrophes in 6% ("dont", "theyre"). that goes into `voice.md`
2. facts first. before writing anything it looks at what actually happened, the details, the numbers, the changes. never your last chat reply
3. right shape for the place. `channels.md` has a shape for each one. linkedin gets a hook, an email gets the point in the first line, a commit gets short points
4. writes as you telling someone, not you asking an AI. no "i want you to" or "so i can" leaking into an email
5. checks before it goes out. does it read like a prompt, is it just your words pasted back, any stock AI words like delve or seamless, every sentence the same length, is it your sentence structure or just AI sentences with your words in them, would you actually type this on your phone. any fail means a full rewrite
6. remembers. say "rewrite" and the bad draft plus what you wanted go into `examples.md`. new habits go into `voice.md`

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
| `trigger.js` | loads the skill whenever a message says humanise or humanize |

## setup

the full version, with auto-learning and the "humanise" trigger, runs in claude code since thats where the skill folder and chat history live

1. copy this folder into `~/.claude/skills/rhumanize`
2. run `node extract_voice.js` in it (needs node). it reads only the messages you typed from `~/.claude/projects` and writes `voice_stats.md` and `voice_samples.md`. those stay on your computer and are in `.gitignore`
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

## license

MIT, use it however you want, just keep the license file in
