// rhumanize · pull the user's own typed messages out of the Claude Code transcripts.
// Reads ~/.claude/projects/**/*.jsonl, keeps only text the user typed (no tool results, pasted text,
// slash-command output or system text), and writes voice_stats.md, voice_samples.md and voice_profile.json (numbers only, read by check.js) next to this file.
// Everything stays on this computer.  Run: node extract_voice.js [maxSamples]
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.join(os.homedir(), '.claude', 'projects');
const MAX = +process.argv[2] || 300;

function* jsonlFiles(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'subagents' && e.name !== 'memory') yield* jsonlFiles(p); }
    else if (e.name.endsWith('.jsonl')) yield p;
  }
}
const SKIP = /<(command-name|command-message|local-command|system-reminder|task-notification|side-sessions-event|ci-monitor-event|bash-input|bash-stdout)|^\[Request interrupted|^Caveat:|This session is being continued/;
function userText(rec) {
  if (rec.type !== 'user' || rec.isMeta || rec.isSidechain || rec.isCompactSummary) return null;
  const c = rec.message && rec.message.content;
  let t = typeof c === 'string' ? c : Array.isArray(c) ? c.filter(b => b.type === 'text').map(b => b.text).join('\n') : '';
  if (!t || SKIP.test(t)) return null;
  t = t.replace(/<pasted_content[\s\S]*?<\/pasted_content[^>]*>/g, '').replace(/<[^>]+>[\s\S]*?<\/[^>]+>/g, '').trim();
  return t.length >= 2 ? t : null;
}

const msgs = [];
for (const f of jsonlFiles(ROOT)) {
  for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    let rec; try { rec = JSON.parse(line); } catch { continue; }
    const t = userText(rec);
    if (t) msgs.push({ t, at: rec.timestamp || '' });
  }
}
msgs.sort((a, b) => (a.at < b.at ? -1 : 1));
const seen = new Set();
// drop pasted briefs and code: they aren't how the user types
const pasted = t => /```|^#+ /m.test(t) || (t.match(/\S+/g) || []).length > 250;
const uniq = msgs.filter(m => !pasted(m.t) && !seen.has(m.t) && seen.add(m.t));

const STOP = new Set('the a an and or to of in on for it is be i you me my it that this with at as so do can just all now then them they are was its im if from by not your but have will what make put also'.split(' '));
const words = uniq.flatMap(m => m.t.match(/[A-Za-z']+/g) || []);
const freq = {};
for (const w of words) { const k = w.toLowerCase(); if (!STOP.has(k) && k.length > 2) freq[k] = (freq[k] || 0) + 1; }
const top = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 80);
const capsWords = {};
for (const w of words) if (w.length > 2 && w === w.toUpperCase() && /[A-Z]/.test(w)) capsWords[w] = (capsWords[w] || 0) + 1;
const n = uniq.length || 1;
const pct = f => Math.round(100 * uniq.filter(f).length / n) + '%';
const lens = uniq.map(m => (m.t.match(/\S+/g) || []).length).sort((a, b) => a - b);

// sentence structure: split on new lines and sentence ends, the way the user breaks up thoughts
const { segments, structure } = require('./structure');
const st = structure(uniq.flatMap(m => segments(m.t)));
const share = f => uniq.filter(f).length / n;
const profile = {
  made: new Date().toISOString().slice(0, 10),
  messages: uniq.length,
  lowercaseStart: share(m => /^[a-z]/.test(m.t)),
  capitalI: share(m => /\bI\b/.test(m.t)),
  fullStopEnd: share(m => /\.\s*$/.test(m.t)),
  apostrophe: share(m => /'/.test(m.t)),
  segmentWords: { median: st.median, p90: st.p90 },
  spread: st.spread,
  tidyShare: st.tidyShare,
  joinersPer100: 100 * words.filter(w => /^(and|so|then|like)$/i.test(w)).length / (words.length || 1),
};
fs.writeFileSync(path.join(__dirname, 'voice_profile.json'), JSON.stringify(profile, null, 2) + '\n');

const stats = `# Voice stats (made by extract_voice.js, ${new Date().toISOString().slice(0, 10)})

- messages: ${uniq.length} from ${ROOT}
- words per message: median ${lens[Math.floor(lens.length / 2)] || 0}, 90th percentile ${lens[Math.floor(lens.length * 0.9)] || 0}
- start with a lowercase letter: ${pct(m => /^[a-z]/.test(m.t))}
- use a capital "I" as a word: ${pct(m => /\bI\b/.test(m.t))}
- end with a full stop: ${pct(m => /\.\s*$/.test(m.t))}
- contain a comma: ${pct(m => m.t.includes(','))}
- contain "?": ${pct(m => m.t.includes('?'))} · "!": ${pct(m => m.t.includes('!'))}
- contain an apostrophe: ${pct(m => /'/.test(m.t))}
- words per sentence or line: median ${st.median}, 90th percentile ${st.p90}
- spread of sentence lengths: ${st.spread.toFixed(2)} (people bounce around; AI text usually stays under 0.5)
- sentences of 8 to 15 words, where AI sits: ${Math.round(100 * st.tidyShare)}%
- "and" / "so" / "then" / "like" per 100 words: ${profile.joinersPer100.toFixed(1)}

## Words typed in CAPS
${Object.entries(capsWords).sort((a, b) => b[1] - a[1]).slice(0, 30).map(([w, c]) => `${w} (${c})`).join(' · ') || 'none'}

## Most used words (common words removed)
${top.map(([w, c]) => `${w} (${c})`).join(' · ')}
`;
fs.writeFileSync(path.join(__dirname, 'voice_stats.md'), stats);
fs.writeFileSync(path.join(__dirname, 'voice_samples.md'),
  `# Latest ${Math.min(MAX, uniq.length)} messages the user typed\n\n` + uniq.slice(-MAX).map(m => '- ' + m.t.replace(/\s*\n\s*/g, ' / ').slice(0, 600)).join('\n') + '\n');
console.log(`messages ${uniq.length} · wrote voice_stats.md, voice_samples.md and voice_profile.json`);
