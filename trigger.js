// rhumanize · UserPromptSubmit hook. If a chat message says humanise / humanize (any form),
// tell Claude to load the rhumanize skill before answering. Prints nothing otherwise.
let input = '';
process.stdin.on('data', d => (input += d));
process.stdin.on('end', () => {
  let prompt = '';
  try { prompt = JSON.parse(input).prompt || ''; } catch { return; }
  if (!/humani[sz]/i.test(prompt) || /(^|\s)\/rhumanize\b/.test(prompt)) return;
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'UserPromptSubmit',
      additionalContext: 'The user said "humanise". Load the rhumanize skill with the Skill tool (skill: "rhumanize") and follow it for this request: rewrite the text they mean (their message, a file, or the last thing Claude wrote for them) in their own voice.',
    },
  }));
});
