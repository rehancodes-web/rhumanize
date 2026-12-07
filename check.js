// rhumanize · check a draft before it goes out. Runs on this computer, sends nothing anywhere.
//   node check.js draft.txt                  voice, structure and AI-tell checks
//   node check.js draft.txt --facts f.txt    also checks every number, link and "quoted" bit in f.txt survived
//   node check.js draft.txt --formal         skip casing and punctuation checks (formal email etc)
//   echo "text" | node check.js -            read the draft from stdin
// Compares against voice_profile.json (made by extract_voice.js). Exit code 1 if anything fails.
const fs = require('fs'), path = require('path');
const { words, segments, structure } = require('./structure');

const args = process.argv.slice(2);
const flag = f => args.includes(f);
const opt = f => (args.indexOf(f) >= 0 ? args[args.indexOf(f) + 1] : null);
const file = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--facts');
if (!file) { console.log('usage: node check.js <draft file or -> [--facts file] [--formal]'); process.exit(2); }
const draft = fs.readFileSync(file === '-' ? 0 : file, 'utf8').replace(/\r\n/g, '\n').trim();

let profile = null;
try { profile = JSON.parse(fs.readFileSync(path.join(__dirname, 'voice_profile.json'), 'utf8')); } catch {}
const P = profile || { lowercaseStart: 0.5, capitalI: 0.5, fullStopEnd: 0.5, apostrophe: 0.5, tidyShare: 0.3, spread: 0.8 };

const out = [];
const res = (level, name, detail) => out.push({ level, name, detail });

// ---------- structure: the thing detectors actually caught ----------
// links and bare urls aren't sentences
// bullet points (commits, PRs) are lists, not prose: they don't count for rhythm
const isLink = l => /^\s*(https?:\/\/|www\.|[\w-]+\.(com|io|dev|ai|org)\/)\S*\s*$/.test(l);
const isBullet = l => /^\s*([-*•]|\d+[.)])\s+/.test(l);
const prose = draft.split('\n').filter(l => !isLink(l) && !isBullet(l)).join('\n');
const bullets = draft.split('\n').filter(isBullet).length;
if (bullets) res('info', 'list', `${bullets} bullet point(s) left out of the rhythm checks`);
const segs = segments(prose);
const allSegs = segments(draft.split('\n').filter(l => !isLink(l)).map(l => l.replace(/^\s*([-*•]|\d+[.)])\s+/, '')).join('\n'));
const st = structure(segs);
const paras = prose.split(/\n\s*\n/).filter(p => p.trim());
// these are warnings, not fails: tested on the user's own 22 longest messages, real typing lands in
// the same range as a post detectors flagged, so rhythm numbers alone can't prove who wrote something.
// the limits sit where 90% of the user's real messages pass
const evenParas = paras.filter(p => { const ls = p.trim().split('\n'); return ls.length > 2 && ls.every(l => words(l) >= 8 && words(l) <= 15); }).length;
if (st.count < 4) {
  res('info', 'structure', `only ${st.count} sentence(s), too short to judge rhythm`);
} else {
  const tidyMax = Math.max(0.6, P.tidyShare + 0.3);
  if (st.tidyShare > tidyMax)
    res('warn', 'structure', `${Math.round(100 * st.tidyShare)}% of sentences are 8 to 15 words (yours: ${Math.round(100 * P.tidyShare)}%). lots of neat one-idea sentences, the AI shape`);
  else res('pass', 'structure', `${Math.round(100 * st.tidyShare)}% of sentences in the 8 to 15 word zone (warns over ${Math.round(100 * tidyMax)}%)`);
  if (st.spread < 0.4)
    res('warn', 'rhythm', `sentence lengths very even (spread ${st.spread.toFixed(2)}, yours ${P.spread.toFixed(2)})`);
  else res('pass', 'rhythm', `spread ${st.spread.toFixed(2)} (warns under 0.4, yours ${P.spread.toFixed(2)})`);
  if (evenParas)
    res('warn', 'layout', `${evenParas} paragraph(s) where every line is a neat 8 to 15 word sentence`);
}

// ---------- voice: casing and punctuation habits ----------
if (!flag('--formal') && profile && allSegs.length >= 2) {
  const share = f => allSegs.filter(f).length / allSegs.length;
  const lettered = allSegs.filter(s => /^[A-Za-z]/.test(s));
  const lower = lettered.length ? lettered.filter(s => /^[a-z]/.test(s)).length / lettered.length : P.lowercaseStart;
  if (Math.abs(lower - P.lowercaseStart) > 0.35)
    res('warn', 'casing', `${Math.round(100 * lower)}% of sentences start lowercase, yours is ${Math.round(100 * P.lowercaseStart)}%`);
  if (P.capitalI < 0.05 && /\bI\b/.test(draft)) res('warn', 'casing', `uses capital "I", you almost never do (${Math.round(100 * P.capitalI)}%)`);
  const stops = share(s => /\.$/.test(s));
  if (stops - P.fullStopEnd > 0.35)
    res('warn', 'punctuation', `${Math.round(100 * stops)}% of sentences end in a full stop, yours is ${Math.round(100 * P.fullStopEnd)}%`);
  if (P.apostrophe < 0.1 && /\b\w+'(t|s|re|ll|ve|m|d)\b/i.test(draft))
    res('warn', 'punctuation', `has apostrophes ("${draft.match(/\b\w+'(t|s|re|ll|ve|m|d)\b/i)[0]}"), you use them in ${Math.round(100 * P.apostrophe)}% of messages`);
}

// ---------- AI tells ----------
const STOCK = /\b(delve|seamless(ly)?|robust|leverag(e|ing)|streamlin(e|ed|ing)|utili[sz]e|comprehensive|elevate|enhance|crucial|pivotal|tapestry|landscape|realm|unlock|empower(ing)?|game[- ]changer|cutting[- ]edge|thrilled|humbled|journey|testament|navigat(e|ing) the|in today's|fast[- ]paced|excited to (share|announce))\b/gi;
const stock = [...new Set((draft.match(STOCK) || []).map(w => w.toLowerCase()))];
if (stock.length) res('fail', 'stock words', stock.join(', '));
else res('pass', 'stock words', 'none');

const SHAPES = [
  [/\b(it'?s|this is|is)n?'?t? (not )?just (about )?\w+[^.\n]{0,40}(,|—|-) (it'?s|but)\b/i, 'not-just-X-but-Y contrast'],
  [/\bnot (because|just|only)\b[^.\n]{0,60}\bbut\b/i, 'not-X-but-Y contrast'],
  [/\b(here'?s the thing|let that sink in|the best part\??|the result\?|and honestly\?|spoiler:|plot twist)/i, 'staged opener or reveal'],
  [/[—–]/, 'long dash (people mostly type commas or nothing)'],
  [/(^|\n)\s*[-*•]\s*\*\*[^*]+\*\*:/, 'bold labels on bullets'],
  [/[\u{1F300}-\u{1FAFF}]\s*\S+.*\n\s*[\u{1F300}-\u{1FAFF}]/u, 'emoji bullets'],
];
for (const [re, name] of SHAPES) if (re.test(draft)) res('warn', 'AI shape', `${name}: "${draft.match(re)[0].trim().slice(0, 60)}"`);
const threes = (draft.match(/\b\w+(?: \w+)?, \w+(?: \w+)?,? and \w+/g) || []).length;
if (threes >= 2) res('warn', 'AI shape', `${threes} neat lists of three`);
const lastLine = segments(draft).pop() || '';
if (/\?\s*$/.test(lastLine) && /\b(what|anyone|would you|have you|do you|thoughts|agree)\b/i.test(lastLine))
  res('warn', 'ending', `ends on a stock engagement question: "${lastLine.trim()}"`);

// ---------- what pushed scores up in testing (rules.md has the numbers) ----------
const lines = draft.split('\n').map(l => l.trim());
const quote = m => `"${m.trim().slice(0, 70)}"`;
const CONTENT = [
  [/\b(turns out|the reason (is|was|why)|which is (why|how|just)|that'?s (why|because)|this is (why|because)|it was how|thats how it works|the way it works)\b[^\n]*/i, 'explaining (rule 1): say what happened, cut the why'],
  [/\b(it |that |this )?(was ?n'?t|is ?n'?t|was not|is not) [^.\n,]{1,40}, (it|that|this) ?('?s|was|is)\b[^\n]*/i, 'it wasnt X, it was Y (rule 2)'],
  [/\b(a (new )?study|studies (show|found)|research(ers)? (found|shows|says)|according to|a survey|\d+(\.\d+)?(%| percent) of (the )?(people|users|documents|companies|readers))\b[^\n]*/i, 'study or stat (rule 3): keep it for the readme'],
  [/\b(ai detectors?|detectors?|zerogpt|gptzero|turnitin|originality\.ai|isgen|copyleaks|pangram|flagg(ed|ing) (it|as)|\d+% ai\b|ai score)[^\n]*/i, 'detector talk (rule 4): lines about detector scores took 5 of 5 posts to 100% on ZeroGPT'],
];
for (const [re, name] of CONTENT) { const m = draft.match(re); if (m) res('warn', 'content', `${name}: ${quote(m[0])}`); }

// rule 6: product pitched to "you"
const pitched = lines.filter(l => /^(and |then |so )?(anything )?it( also)? \w+/i.test(l) && /\b(you|your)\b/i.test(l));
if (pitched.length >= 2) res('warn', 'content', `product pitched to "you" (rule 6), say it about yourself: ${quote(pitched[0])}`);

// rule 7: side-by-side comparison
const RIVAL = /^(most |other |the other |all the |some )?(\w+ )?(humani[sz]er|grammarly|chatgpt|quillbot|undetectable|tools?|sites?|apps?)\b|^(mine|ours|our one|this one)\b/i;
for (const p of draft.split(/\n\s*\n/)) {
  const hits = p.split('\n').filter(l => RIVAL.test(l.trim()));
  if (hits.length >= 2) { res('warn', 'content', `side-by-side comparison (rule 7), say what you like about yours instead: ${quote(hits[0])}`); break; }
}

// rule 8: matching parallel lines
const yourX = (draft.match(/\byour \w+(?: \w+)? (sounds|looks|reads|comes out|feels) like/gi) || []).length;
if (yourX >= 2) res('warn', 'shape', `${yourX} matching "your X sounds like" bits (rule 8), string them together with "and"`);
const SKIP_START = /^(and|so|then|i|like|but|or)$/i;
for (let i = 0; i + 2 < lines.length; i++) {
  const w = lines.slice(i, i + 3).map(l => (l.match(/^[a-z']+/i) || [''])[0].toLowerCase());
  if (w[0] && !SKIP_START.test(w[0]) && w[0] === w[1] && w[1] === w[2]) { res('warn', 'shape', `3 lines in a row start with "${w[0]}" (rule 8)`); break; }
}

// rule 12: words the user never types, read from voice.md
try {
  const v = fs.readFileSync(path.join(__dirname, 'voice.md'), 'utf8');
  const m = v.match(/Words they never type:([^\n]+)/i);
  if (m) {
    const never = m[1].split(/[,.]/).map(s => s.trim()).filter(s => s && !/\(/.test(s));
    const used = never.filter(w => new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(draft));
    if (used.length) res('warn', 'words', `words you never type (rule 12): ${used.join(', ')}`);
  }
} catch {}

// ---------- facts: humanisers drop numbers and names, this one shouldn't ----------
const factsFile = opt('--facts');
if (factsFile) {
  const facts = fs.readFileSync(factsFile, 'utf8');
  const norm = s => s.toLowerCase().replace(/(\d),(\d)/g, '$1$2');
  const d = norm(draft);
  const keys = new Set([
    ...(facts.match(/\d[\d,.]*\d|\d/g) || []),
    ...(facts.match(/\b[\w-]+\.(com|io|dev|ai|org|net)(\/[\w./-]*)?/g) || []),
    ...[...facts.matchAll(/"([^"]+)"|`([^`]+)`/g)].map(m => m[1] || m[2]),
  ].map(norm));
  const missing = [...keys].filter(k => !d.includes(k));
  if (missing.length) res('fail', 'facts', `missing from the draft: ${missing.join(', ')}`);
  else res('pass', 'facts', `all ${keys.size} numbers, links and quoted bits kept`);
}

// ---------- report ----------
const icon = { pass: 'ok  ', fail: 'FAIL', warn: 'warn', info: '    ' };
if (!profile) console.log('no voice_profile.json yet, run node extract_voice.js first. using rough defaults\n');
for (const r of out) console.log(`${icon[r.level]}  ${r.name}: ${r.detail}`);
const fails = out.filter(r => r.level === 'fail').length, warns = out.filter(r => r.level === 'warn').length;
console.log(`\n${fails ? `${fails} fail` : 'no fails'}${warns ? `, ${warns} to look at` : ''} · ${st.count} sentences, median ${st.median} words`);
process.exit(fails ? 1 : 0);
