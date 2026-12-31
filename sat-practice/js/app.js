/*
 * Each data/*.js file adds one test to an object keyed by test ID:
 *   window.SAT_TESTS = window.SAT_TESTS || {};
 *   window.SAT_TESTS["<testId>"] = { testId, title, durationMinutes, ...,
 *     questions: [{ id, type, skill, question, options: ["..."],
 *                   answerEncoded, explanation }] };
 * answerEncoded is base64 of "B", "7/2" or a JSON array of accepted answers.
 */
(() => {
  const { createApp } = Vue;

  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // Turn a data file's test into the shape the app uses
  function normalize(raw) {
    const { questions, durationMinutes, ...meta } = raw;
    return {
      meta: { ...meta, duration: durationMinutes },
      questions: questions.map((q) => {
        const text = SATGrading.decode(q.answerEncoded).trim();
        return {
          ...q,
          stem: q.question,
          accepted: text.startsWith('[') ? JSON.parse(text).map(String) : [text],
          // Option letters come from their position in the file
          options: (q.options || []).map((o, i) => ({ key: 'ABCDEFGH'[i], text: o })),
        };
      }),
    };
  }

  // A bad test is reported on the home page instead of crashing it
  const problems = [];
  const tests = Object.entries(window.SAT_TESTS || {}).flatMap(([id, raw]) => {
    try {
      if (!raw.testId || !(raw.durationMinutes > 0)) throw new Error('testId or durationMinutes is missing');
      return [normalize(raw)];
    } catch (e) {
      problems.push(`${id} could not be loaded: ${e.message}`);
      return [];
    }
  });

  createApp({
    data: () => ({
      tests,
      problems,
      loadErrors: window.SAT_ERRORS || [],
      view: 'home',
      test: null,
      questions: [],
      index: 0,
      answers: {},
      marked: {},
      results: [],
      mistakesOnly: false,
      confirming: false,
      remaining: 0,
      endsAt: 0,
      timeUsed: '',
      letters: 'ABCDEFGH',
    }),

    computed: {
      current() { return this.questions[this.index]; },
      clock() { return this.format(this.remaining); },
      unanswered() { return this.questions.filter((q) => !this.answers[q.id]).length; },
      score() { return this.results.filter((r) => r.correct).length; },
      shown() { return this.results.filter((r) => !this.mistakesOnly || !r.correct); },
      bySkill() {
        const skills = {};
        for (const r of this.results) {
          const s = (skills[r.q.skill] ||= { skill: r.q.skill, right: 0, total: 0 });
          s.total++;
          if (r.correct) s.right++;
        }
        return Object.values(skills);
      },
    },

    watch: {
      index() { this.confirming = false; },
    },

    mounted() {
      window.addEventListener('beforeunload', (e) => {
        if (this.view === 'test') { e.preventDefault(); e.returnValue = ''; }
      });
    },

    methods: {
      format(seconds) {
        return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
      },

      start(test) {
        const { shuffleQuestions, shuffleOptions, duration } = test.meta;
        const list = shuffleQuestions ? shuffle(test.questions) : test.questions;
        this.questions = list.map((q) =>
          q.type === 'mcq' && shuffleOptions ? { ...q, options: shuffle(q.options) } : q);
        Object.assign(this, {
          test, view: 'test', index: 0, answers: {}, marked: {},
          results: [], mistakesOnly: false, confirming: false,
          remaining: duration * 60,
          endsAt: Date.now() + duration * 60000,
        });
        clearInterval(this.ticker);
        // Based on the clock, so background tabs do not slow the timer
        this.ticker = setInterval(() => {
          this.remaining = Math.max(0, Math.ceil((this.endsAt - Date.now()) / 1000));
          if (!this.remaining) this.submit();
        }, 500);
      },

      submit() {
        clearInterval(this.ticker);
        this.timeUsed = this.format(this.test.meta.duration * 60 - this.remaining);
        this.results = SATGrading.grade(this.questions, this.answers);
        this.view = 'report';
        window.scrollTo(0, 0);
      },

      exportCsv() { SATExport.csv(this.test.meta, this.results); },
      exportMistakes() { SATExport.mistakes(this.test.meta, this.results); },

      goHome() {
        if (this.view === 'test' && !window.confirm('Leave this test? Your answers will be lost.')) return;
        clearInterval(this.ticker);
        this.view = 'home';
        this.test = null;
      },
    },
  }).mount('#app');
})();
