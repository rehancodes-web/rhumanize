// rhumanize · UserPromptSubmit hook. If a chat message asks to humanise / humanize something,
// tell Claude to load the rhumanize skill before answering. Prints nothing otherwise.
let input = '';
process.stdin.on('data', d => (input += d));
process.stdin.on('end', () => {
  let prompt = '';
  try { prompt = JSON.parse(input).prompt || ''; } catch { return; }
  // the verb only: "humanise this", "humanized", "make it sound like me". not "humaniser" the noun, not /rhumanize
  const asked = /\bhumani[sz](e|ed|ing)\b/i.test(prompt) || /\bmake (it|this) sound (like me|human)\b/i.test(prompt);
  if (!asked || /(^|\s)\/rhumanize\b/.test(prompt)) return;
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'UserPromptSubmit',
      additionalContext: 'The user said "humanise". Load the rhumanize skill with the Skill tool (skill: "rhumanize") and follow it for this request: rewrite the text they mean (their message, a file, or the last thing Claude wrote for them) in their own voice.',
    },
  }));
});
