# rhumanize

a skill that makes chatgpt or claude write like you instead of like chatgpt or claude

anything they write for you gives itself away in the first line. "i hope this message finds you well", "excited to share", "delve", a dash in every sentence. people can tell, and it doesnt sound like you anyway. when i asked for my own words it just pasted my prompt back at me. so i made this

## where its useful

pretty much anywhere something goes out with your name on it

- emails, to a teacher, a client, a company, a printer, anyone
- linkedin and X posts, captions, bios
- cover letters and job applications (where using AI is allowed)
- whatsapp, slack and discord replies
- cold DMs and outreach
- product descriptions, newsletters, blog posts
- READMEs, docs, PRs and commit messages if you code

## what it does

- starts from the real facts (what happened, the details, the numbers) and writes from those, never from your last chat reply
- writes it as you telling someone, not you asking chatgpt or claude for stuff, so no "i want you to" or "so i can" in an email or post
- uses a voice profile in `voice.md` built from your own messages. mine is lowercase, barely any punctuation, a new line instead of a full stop, words like "stuff" and "blah blah"
- has a shape for each place in `channels.md` (linkedin with a proper hook, email, chat reply, PR, commit)
- runs checks before anything goes out: does it read like a prompt, is it just my words pasted back, any stock AI phrases like "seamless" or "excited to share"
- every time i say "rewrite", the bad draft and the one i wanted get saved in `examples.md` so it doesnt make the same mistake twice

## AI detectors

`detectors.md` has my notes on how they work (perplexity, burstiness, trained classifiers like turnitin and pangram, watermarks). short version: they look for text thats too predictable and too even. what gets past them is real details and an uneven rhythm, which is what this does anyway

no tricks like look-alike letters, hidden characters or fake typos. detectors check for those directly and they wreck the text. also no detector is reliable, they flag stuff people typed by hand too, so theres no guarantee either way

## files

| file | what it is |
|---|---|
| `SKILL.md` | the steps it follows |
| `voice.md` | my voice profile, swap in your own |
| `channels.md` | shape for each place |
| `examples.md` | rejected drafts and what i actually wanted |
| `detectors.md` | how AI detectors work |
| `extract_voice.js` | pulls your own typed messages out of your chat history to build the profile |
| `trigger.js` | hook that loads the skill whenever a message says humanise or humanize |

## using it

the full setup with the hook and auto-learning is for claude code, since thats where the skill folder and chat history live

1. copy this folder into `~/.claude/skills/rhumanize`
2. run `node extract_voice.js` in it (needs node). it reads only the messages you typed from `~/.claude/projects` and writes `voice_stats.md` and `voice_samples.md`. those stay on your computer and are in `.gitignore`
3. type `/rhumanize learn` and it rewrites `voice.md` from them
4. after that it kicks in by itself whenever something gets typed for you: emails, posts, messages, cover letters, form answers, docs, PRs, commits. not for replies to you in chat. or run `/rhumanize <text>` to rewrite something
   - to make it stick in every session, i also put one line in `~/.claude/CLAUDE.md` saying to load rhumanize whenever something gets typed for me
5. optional: add `trigger.js` as a UserPromptSubmit hook in `~/.claude/settings.json` so just saying "humanise" in chat loads the skill every time:

```json
"hooks": {
  "UserPromptSubmit": [
    { "hooks": [ { "type": "command", "command": "node \"<path to>/rhumanize/trigger.js\"", "timeout": 5 } ] }
  ]
}
```

with chatgpt, paste `SKILL.md`, `voice.md` and `channels.md` into a project or custom instructions. no hook or auto-learning there, so update `voice.md` by hand

`voice.md` and `examples.md` in here are mine, built from about 1,100 of my messages. replace them with yours or itll write like me

## not for

schoolwork or applications where you have to say you used AI

## license

MIT, use it however you want, just keep the license file in
