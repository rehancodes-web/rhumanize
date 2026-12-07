// rhumanize · shared sentence-structure maths for extract_voice.js and check.js
const words = t => (t.match(/\S+/g) || []).length;

// a "segment" is a sentence or a line, whichever ends first. links and "e.g." don't split
function segments(text) {
  return text
    .replace(/\b(e\.g|i\.e|etc|vs)\./gi, '$1')
    .split(/\n+|(?<=[.!?])\s+(?=[A-Za-z0-9"'(])/)
    .map(s => s.trim()).filter(s => words(s) > 0);
}

function structure(segs) {
  const lens = segs.map(words).sort((a, b) => a - b);
  const n = lens.length || 1;
  const mean = lens.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / n);
  return {
    count: lens.length,
    median: lens[Math.floor(n / 2)] || 0,
    p90: lens[Math.floor(n * 0.9)] || 0,
    mean,
    spread: mean ? sd / mean : 0, // how uneven: people bounce around, AI stays level
    tidyShare: lens.filter(l => l >= 8 && l <= 15).length / n, // AI's favourite sentence length
  };
}
module.exports = { words, segments, structure };
