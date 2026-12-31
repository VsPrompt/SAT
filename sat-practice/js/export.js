/* Report downloads. Uses Blob links, which work on file:// and https://. */
window.SATExport = (() => {
  function save(name, type, text) {
    const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // Quote every cell; stop spreadsheets from running text as a formula
  const cell = (v) => {
    let s = String(v ?? '');
    if (/^[=+@]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };

  // All questions, one per row
  function csv(meta, results) {
    const rows = [['Number', 'ID', 'Domain', 'Skill', 'Result', 'Your answer', 'Correct answer'],
      ...results.map((r) => [r.number, r.q.id, r.q.domain, r.q.skill,
        r.correct ? 'Correct' : 'Incorrect', r.given, r.expected])];
    const body = rows.map((row) => row.map(cell).join(',')).join('\r\n');
    save(`${meta.testId}-results.csv`, 'text/csv', '\ufeff' + body);
  }

  // Mistakes only, with explanations
  function mistakes(meta, results) {
    const wrong = results.filter((r) => !r.correct);
    const parts = wrong.map((r) => [
      `## Question ${r.number}: ${r.q.skill}`,
      r.q.stem,
      (r.q.options || []).map((o, i) => `${'ABCDEFGH'[i]}. ${o.text}`).join('\n'),
      `Your answer: ${r.given}. Correct answer: ${r.expected}.`,
      r.explanation,
    ].filter(Boolean).join('\n\n'));
    const head = `# ${meta.title}: mistake report\n\n${results.length - wrong.length} of ${results.length} correct`;
    save(`${meta.testId}-mistakes.md`, 'text/markdown', [head, ...parts].join('\n\n'));
  }

  return { csv, mistakes };
})();
