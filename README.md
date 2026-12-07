# rhumanize

makes chatgpt or claude write like you
like actually you, the way you type

ever read a message and just knew chatgpt wrote it
it starts with "i hope this message finds you well" and theres a dash in every sentence
you use ai to save time and then spend ages rewriting it so it sounds like you

rhumanize goes through your own old messages and learns how you type, and then anything it writes for you comes out like that from the start

## how its different

there are kinda two types of tools for this rn
humaniser sites like undetectable, stealthgpt and writehuman, and the newer "write in my style" stuff like grammarly voice profiles and the chatgpt writing style setting

| | humaniser sites | grammarly voice / chatgpt style | rhumanize |
|---|---|---|---|
| whose voice | a "human" style thats the same for everyone | yours, from one 200+ word sample (grammarly) or your connected accounts (chatgpt) | yours, from every message you typed, about 1,100 for me |
| what it copies | nothing, it swaps words till the score drops | tone and style | your words and how you put sentences together |
| your facts | a 2026 study found 11 paid humanisers changed or dropped a number, name or date in 35 to 65% of documents | no check | `check.js` fails the draft if a number or link from your facts goes missing |
| when you say no | starts from zero every time | you can edit the profile | every draft you rejected and why goes in `examples.md` so it doesnt do it again |
| can you see the profile | no | inside their app | plain text files, open them and change whatever |
| when it runs | copy, paste, click | inside their app | by itself whenever something gets written for you, or say "humanise this" |
| tricks | some hide characters or swap letters | no | none, those get caught and mess up the text |
| cost | monthly plan and word limits | part of their paid plans | free, MIT |

your voice profile, samples and checks stay on your computer, the only thing that sees your text is the ai you were already using

## what it actually looks like

i asked for a commit message for some card sheets i made for my board game
first try was normal ai voice:

```
A4 cutting sheets for each card size; rebuild all print files

Three A4 PDFs in a4/ (64x88, 68x93.5, 96x132 mm) place every card side
at actual size on one side of the sheet, 2 mm apart, labelled
'N front' / 'N back'. Print files and component book re-exported.
```

second try it just pasted my own request back so it read like a prompt i sent
i told it that, it saved it, and now it writes like this:

```
added a4 cutting sheets for all 3 card sizes

- 64x88, 68x93.5 and 96x132 cards laid out at actual size on a4, one side only
- 2mm gap between cards so theyre easy to cut
- label under every card (1 front, 1 back etc)
- 68x93.5 cards turned sideways so 6 fit on a sheet instead of 4
```

all 3 tries and whats wrong with each one are in `examples.md`, thats what it learns from

## where you can use it

anywhere something goes out with your name on it

- emails to a teacher, a client, a company, whoever
- linkedin and X posts, captions, bios
- cover letters and job applications (where ai is allowed)
- whatsapp, slack and discord replies
- cold DMs and outreach
- product descriptions, newsletters, blog posts
- READMEs, docs, PRs and commit messages if you code

## how it works

1. it reads only the messages you typed and works out how you type, like how often you use capitals and full stops, which words you use a lot and which ones you never use, how long your lines are and all. mine came out at 82% lowercase, full stops in 2% of messages and apostrophes in 4% ("dont", "theyre"). that goes into `voice.md` and `voice_profile.json`
2. before writing anything it looks at what actually happened, the details and numbers and stuff, never just your last reply
3. it picks the shape for where its going, linkedin, email, commit etc, those are in `channels.md`
4. it writes it like youre telling someone what you did, so no "i want you to" or "so i can" ends up in an email
5. it checks the draft and runs `check.js` on it, anything that fails gets rewritten from scratch
6. when you say rewrite it saves the bad draft and what you wanted in `examples.md` and new habits go in `voice.md`

## check.js

`node check.js draft.txt --facts facts.txt` checks a draft against your own numbers on your computer

- **fails** if theres stock ai words (delve, seamless, thrilled and all that) or if a number, link or "quoted" name from your facts list went missing
- **warns** about long dashes, "its not X its Y" lines, neat lists of three, a "what do you think?" at the end, and sentence lengths that are way more even than how you type
- casing and punctuation get compared to yours, `--formal` skips that for proper emails, and bullet points like in commits get left out of the rhythm stuff

it also warns about the stuff that pushed my scores up when i tested, like explaining things, quoting a study, talking about ai detectors, pitching the product to "you" and comparing tools side by side. all of those with the scores are in `rules.md`

i tested it on my own 22 longest messages and none of them fail, so it shouldnt go off on stuff you actually typed

## what i found testing it on ai detectors

- my first post about this was in my words and all lowercase and zerogpt and phrasly still said 100% ai, grammarly said 80%
- one of my own messages typed exactly how i sent it got 0% on zerogpt
- zerogpt is all over the place tho, adding one comma took part of a post from 38% to 66%
- any line explaining how ai detectors work pushed it to 100%, and so did lines like "it wasnt the words, it was how the sentences were put together"
- once the post was just me saying what happened, zerogpt said 0%, isgen 0% and undetectable 1%
- phrasly flagged everything i tried, and it sells its own humaniser so make of that what you want

so no detector is reliable and nothing can promise you a pass
rhumanize doesnt use tricks like hidden characters, it just writes how you write
all the scores are in `detectors.md`

## files

| file | what it is |
|---|---|
| `SKILL.md` | the steps it follows |
| `voice.md` | the voice profile, mine is in here so swap in yours |
| `channels.md` | the shape for each place |
| `examples.md` | drafts i said no to and what i actually wanted |
| `detectors.md` | how ai detectors work and all my test scores |
| `rules.md` | everything that pushed the ai scores up when i tested and what to do instead |
| `extract_voice.js` | builds the voice profile from your own chat history |
| `check.js`, `structure.js` | checks a draft against your profile before it goes out |
| `trigger.js` | loads the skill when you say "humanise this" or "make it sound like me", not when you just mention a humaniser |

## setup

the full thing with the auto learning and the "humanise" trigger runs in claude code since thats where the skill folder and chat history are

1. copy this folder into `~/.claude/skills/rhumanize`
2. run `node extract_voice.js` in it (needs node). it reads only the messages you typed from `~/.claude/projects` and makes `voice_stats.md`, `voice_samples.md` and `voice_profile.json`. pasted briefs and code get left out so its only your actual typing, and all 3 files stay on your computer (theyre in `.gitignore`)
3. type `/rhumanize learn` and it rewrites `voice.md` from them
4. thats it, it kicks in whenever something gets typed for you, and `/rhumanize <text>` rewrites anything you give it
5. optional, so it sticks every session: add a line to `~/.claude/CLAUDE.md` saying to load rhumanize whenever something gets typed for you, and add `trigger.js` as a hook in `~/.claude/settings.json`:

```json
"hooks": {
  "UserPromptSubmit": [
    { "hooks": [ { "type": "command", "command": "node \"<path to>/rhumanize/trigger.js\"", "timeout": 5 } ] }
  ]
}
```

for chatgpt, paste `SKILL.md`, `voice.md` and `channels.md` into a project or custom instructions. theres no trigger or auto learning there so you update `voice.md` yourself

`voice.md` and `examples.md` in here are mine, from about 1,100 of my messages, so replace them with yours or itll write like me

## not for

schoolwork or applications where you have to say you used ai

## sources for the comparison

- grammarly voice profiles: [support.grammarly.com](https://support.grammarly.com/hc/en-us/articles/38552339652109)
- chatgpt writing style setting: [pcworld.com](https://www.pcworld.com/article/3229378/)
- humanisers changing facts: [Humanized but Still True? (arxiv, 2026)](https://arxiv.org/pdf/2611.00359)
- detectors catching humanised text: [DAMAGE (arxiv, 2025)](https://arxiv.org/abs/2501.03437)

## license

MIT, use it however you want, just keep the license file in
