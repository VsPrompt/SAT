/* Grading rules. No Vue or DOM dependency. */
window.SATGrading = (() => {
  const LETTERS = 'ABCDEFGH';

  // Obfuscation only: anyone can decode this.
  const decode = (b64) =>
    new TextDecoder().decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)));

  function toNumber(text) {
    const m = /^(-?(?:\d+\.?\d*|\.\d+))(?:\/(\d+\.?\d*|\.\d+))?$/.exec(text);
    if (!m) return NaN;
    return Number(m[1]) / (m[2] === undefined ? 1 : Number(m[2]));
  }

  // Equal values match. A long decimal also matches if it fills the answer box
  // and is the truncated or rounded exact value.
  function matchesNumber(given, accepted) {
    const g = toNumber(given);
    const x = toNumber(accepted);
    if (!Number.isFinite(g) || !Number.isFinite(x)) return false;
    if (Math.abs(g - x) < 1e-9) return true;
    const d = /^-?\d*\.(\d+)$/.exec(given);
    if (!d || given.length < (given.startsWith('-') ? 6 : 5)) return false;
    const scale = 10 ** d[1].length;
    const typed = Math.round(g * scale);
    return typed === Math.trunc(x * scale) || typed === Math.round(x * scale);
  }

  function grade(questions, answers) {
    return questions.map((q, i) => {
      const given = answers[q.id] || '';
      const { accepted } = q;
      const mcq = q.type === 'mcq';
      // Letter as displayed, which may differ from the key after shuffling
      const letter = (key) => LETTERS[q.options.findIndex((o) => o.key === key)];
      return {
        q,
        number: i + 1,
        correct: mcq ? accepted.includes(given) : accepted.some((a) => matchesNumber(given, a)),
        given: !given ? 'none' : mcq ? letter(given) : given,
        expected: mcq ? accepted.map(letter).join(', ') : accepted.join(' or '),
        explanation: q.explanation,
      };
    });
  }

  return { decode, grade, matchesNumber };
})();
