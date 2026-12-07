# rhumanize

a claude code skill that writes my commits, PRs, linkedin posts and emails the way i actually type them

i kept getting commit messages from claude that sounded nothing like me, and when i asked it to use my words it just pasted my own prompt back as the commit. so i made this

## what it does

- reads what actually changed first (the diff, the files, the task) and writes from those facts, never from my last chat reply
- writes it as me logging the work, not me asking claude for stuff, so no "i want you to" or "so i can" in a commit
- uses my voice profile in `voice.md`: lowercase, barely any punctuation, a new line instead of a full stop, words like "stuff" and "blah blah"
- has a shape for each place in `channels.md` (commit, PR, linkedin, email, chat reply)
- runs checks before anything goes out: does it read like a prompt, is it just my words pasted back, any stock AI phrases like "seamless" or "excited to share"
- every time i say "rewrite", the bad draft and the one i wanted get saved in `examples.md` so it doesnt make the same mistake twice

## AI detectors

`detectors.md` has my notes on how they work (perplexity, burstiness, trained classifiers like turnitin and pangram, watermarks). short version: they look for text thats too predictable and too even. what gets past them is real details and an uneven rhythm, which is what this does anyway

no tricks like look-alike letters, hidden characters or fake typos. detectors check for those directly and they wreck the text. also no detector is reliable, they flag stuff people typed by hand too, so theres no guarantee either way

## files

| file | what it is |
|---|---|
| `SKILL.md` | the steps claude follows |
| `voice.md` | my voice profile, swap in your own |
| `channels.md` | shape for each place |
| `examples.md` | rejected drafts and what i actually wanted |
| `detectors.md` | how AI detectors work |
| `extract_voice.js` | pulls your own typed messages out of your claude code chats to build the profile |
| `trigger.js` | hook that loads the skill whenever a message says humanise or humanize |

## using it

1. copy this folder into `~/.claude/skills/rhumanize`
2. run `node extract_voice.js` in it (needs node). it reads only the messages you typed from `~/.claude/projects` and writes `voice_stats.md` and `voice_samples.md`. those stay on your computer and are in `.gitignore`
3. type `/rhumanize learn` in claude code and it rewrites `voice.md` from them
4. after that it kicks in by itself whenever claude types anything for you: commits, PRs, issues, docs, posts, emails, messages, form answers. not for claude's own replies to you. or run `/rhumanize <text>` to rewrite something
   - to make it stick in every session, i also put one line in `~/.claude/CLAUDE.md` saying to load rhumanize whenever claude types something for me
5. optional: add `trigger.js` as a UserPromptSubmit hook in `~/.claude/settings.json` so just saying "humanise" in chat loads the skill every time:

```json
"hooks": {
  "UserPromptSubmit": [
    { "hooks": [ { "type": "command", "command": "node \"<path to>/rhumanize/trigger.js\"", "timeout": 5 } ] }
  ]
}
```

`voice.md` and `examples.md` in here are mine, built from about 1,100 of my messages. replace them with yours or itll write like me

## not for

schoolwork or applications where you have to say you used AI

## license

MIT, use it however you want, just keep the license file in
