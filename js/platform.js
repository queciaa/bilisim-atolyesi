/* ==========================================================================
   BİLİŞİM ATÖLYESİ — ORTAK PLATFORM ÇEKİRDEĞİ
   - localStorage tabanlı ilerleme takibi (giriş gerektirmez)
   - Birleşik mobil uyumlu soru çözme motoru (ipucu, anında geri bildirim,
     doğru/yanlış/boş özeti, yanlış yapılan soruları tekrar çözme)
   - Ortak DOM yardımcıları
   ========================================================================== */
(function (global) {
  const STORAGE_KEY = 'bilisim_atolyesi_progress_v1';

  const COURSE_TOTALS = {
    mikro_num: 6,
    mikro_logic: 9,
    mobil: 7,
    grafik: 6,
    web: 8,
    atolye: 55
  };

  function defaultState() {
    return {
      version: 1,
      completedTopics: {
        mikro_num: [],
        mikro_logic: [],
        mobil: [],
        grafik: [],
        web: []
      },
      mobilQuizzes: [],
      mobilTasks: {},
      grafikTasks: [],
      webQuizzes: [],
      webTasks: {},
      atolyeStars: {},
      quizResults: {},
      wrongBank: {},
      totals: {
        correct: 0,
        wrong: 0,
        blank: 0
      }
    };
  }

  let memoryState = null;

  function readState() {
    if (memoryState) return memoryState;
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        memoryState = defaultState();
        return memoryState;
      }
      const parsed = JSON.parse(raw);
      const base = defaultState();
      memoryState = {
        ...base,
        ...parsed,
        completedTopics: {
          ...base.completedTopics,
          ...(parsed.completedTopics || {})
        },
        mobilTasks: parsed.mobilTasks || {},
        webQuizzes: parsed.webQuizzes || [],
        webTasks: parsed.webTasks || {},
        atolyeStars: parsed.atolyeStars || {},
        quizResults: parsed.quizResults || {},
        wrongBank: parsed.wrongBank || {},
        totals: { ...base.totals, ...(parsed.totals || {}) }
      };
      return memoryState;
    } catch (e) {
      memoryState = defaultState();
      return memoryState;
    }
  }

  function writeState(state) {
    memoryState = state;
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Gizli mod veya depolama kısıtında bellek içi devam edilir
    }
  }

  function uniqueAdd(arr, val) {
    if (!arr.includes(val)) arr.push(val);
    return arr;
  }

  const BilisimStore = {
    getState: readState,

    getCompletedTopics(key) {
      const s = readState();
      return new Set(s.completedTopics[key] || []);
    },

    markTopicDone(key, index) {
      const s = readState();
      if (!s.completedTopics[key]) s.completedTopics[key] = [];
      uniqueAdd(s.completedTopics[key], index);
      writeState(s);
    },

    getMobilQuizzes() {
      return new Set(readState().mobilQuizzes || []);
    },

    markMobilQuizDone(topicIndex) {
      const s = readState();
      uniqueAdd(s.mobilQuizzes, topicIndex);
      writeState(s);
    },

    getMobilTasks(topicIndex) {
      const s = readState();
      return new Set(s.mobilTasks[String(topicIndex)] || []);
    },

    setMobilTasks(topicIndex, taskSet) {
      const s = readState();
      s.mobilTasks[String(topicIndex)] = [...taskSet];
      writeState(s);
    },

    getGrafikTasks() {
      return new Set(readState().grafikTasks || []);
    },

    setGrafikTasks(taskSet) {
      const s = readState();
      s.grafikTasks = [...taskSet];
      writeState(s);
    },

    getWebQuizzes() {
      return new Set(readState().webQuizzes || []);
    },

    markWebQuizDone(topicIndex) {
      const s = readState();
      if (!s.webQuizzes) s.webQuizzes = [];
      uniqueAdd(s.webQuizzes, topicIndex);
      writeState(s);
    },

    getWebTasks(topicIndex) {
      const s = readState();
      return new Set((s.webTasks && s.webTasks[String(topicIndex)]) || []);
    },

    setWebTasks(topicIndex, taskSet) {
      const s = readState();
      if (!s.webTasks) s.webTasks = {};
      s.webTasks[String(topicIndex)] = [...taskSet];
      writeState(s);
    },

    getAtolyeStars() {
      return { ...(readState().atolyeStars || {}) };
    },

    saveAtolyeStar(starKey) {
      const s = readState();
      s.atolyeStars[starKey] = 1;
      writeState(s);
    },

    recordAnswer(uid, isCorrect) {
      const s = readState();
      if (isCorrect) {
        s.totals.correct = (s.totals.correct || 0) + 1;
        if (uid && s.wrongBank[uid]) {
          delete s.wrongBank[uid];
        }
      } else {
        s.totals.wrong = (s.totals.wrong || 0) + 1;
        if (uid) {
          s.wrongBank[uid] = {
            count: ((s.wrongBank[uid] && s.wrongBank[uid].count) || 0) + 1,
            at: Date.now()
          };
        }
      }
      writeState(s);
    },

    recordBlank() {
      const s = readState();
      s.totals.blank = (s.totals.blank || 0) + 1;
      writeState(s);
    },

    saveQuizResult(quizId, res) {
      if (!quizId) return;
      const s = readState();
      const prev = s.quizResults[quizId];
      s.quizResults[quizId] = {
        correct: res.correct,
        wrong: res.wrong,
        blank: res.blank,
        total: res.total,
        bestCorrect: prev ? Math.max(prev.bestCorrect || 0, res.correct) : res.correct,
        attempts: prev ? (prev.attempts || 0) + 1 : 1,
        updatedAt: Date.now()
      };
      writeState(s);
    },

    getQuizResult(quizId) {
      return readState().quizResults[quizId] || null;
    },

    getWrongQuestionUids() {
      return Object.keys(readState().wrongBank || {});
    },

    getCourseProgress(courseId) {
      const s = readState();
      if (courseId === 'mikro') {
        const done = (s.completedTopics.mikro_num || []).length + (s.completedTopics.mikro_logic || []).length;
        const total = COURSE_TOTALS.mikro_num + COURSE_TOTALS.mikro_logic;
        return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
      }
      if (courseId === 'mobil') {
        const done = (s.completedTopics.mobil || []).length;
        const total = COURSE_TOTALS.mobil;
        return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
      }
      if (courseId === 'grafik') {
        const done = (s.completedTopics.grafik || []).length;
        const total = COURSE_TOTALS.grafik;
        return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
      }
      if (courseId === 'web') {
        const done = (s.completedTopics.web || []).length;
        const total = COURSE_TOTALS.web;
        return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
      }
      if (courseId === 'atolye') {
        const done = Object.keys(s.atolyeStars || {}).length;
        const total = COURSE_TOTALS.atolye;
        return { done, total, percent: total ? Math.round((done / total) * 100) : 0 };
      }
      return { done: 0, total: 0, percent: 0 };
    },

    getOverallSummary() {
      const s = readState();
      const mikro = this.getCourseProgress('mikro');
      const mobil = this.getCourseProgress('mobil');
      const grafik = this.getCourseProgress('grafik');
      const web = this.getCourseProgress('web');
      const atolye = this.getCourseProgress('atolye');

      const completedTopics = mikro.done + mobil.done + grafik.done + web.done;
      const totalTopics = mikro.total + mobil.total + grafik.total + web.total;
      const solvedTests = Object.keys(s.quizResults || {}).length;
      const totalCorrect = s.totals.correct || 0;
      const totalWrong = s.totals.wrong || 0;
      const totalBlank = s.totals.blank || 0;
      const wrongPending = Object.keys(s.wrongBank || {}).length;

      return {
        completedTopics,
        totalTopics,
        percent: totalTopics ? Math.round((completedTopics / totalTopics) * 100) : 0,
        solvedTests,
        totalCorrect,
        totalWrong,
        totalBlank,
        wrongPending,
        atolyeStars: atolye.done,
        atolyeTotal: atolye.total
      };
    },

    resetAll() {
      memoryState = defaultState();
      try {
        global.localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
    }
  };

  /* ========================================================================
     YARDIMCILAR VE BİRLEŞİK SORU MOTORU
     ======================================================================== */

  function make(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function wrapTables(root) {
    if (!root) return;
    root.querySelectorAll('table').forEach(table => {
      if (table.parentElement && table.parentElement.classList.contains('table-wrap')) return;
      const wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      table.parentNode.insertBefore(wrap, table);
      wrap.appendChild(table);
    });
  }

  function normalizeQuestionItem(raw, idx, quizId, defaultHint) {
    if (Array.isArray(raw)) {
      return {
        uid: quizId ? `${quizId}:${idx}` : null,
        prompt: '',
        topicHint: defaultHint || '',
        question: raw[0],
        options: raw[1],
        answer: raw[2],
        explanation: raw[3] || ''
      };
    }
    const q = raw.data || raw;
    return {
      uid: raw.uid || (quizId ? `${quizId}:${idx}` : null),
      prompt: raw.prompt || '',
      topicHint: raw.topicHint || defaultHint || '',
      metaLabel: raw.courseName ? `${raw.courseName} · ${raw.moduleName}` : '',
      question: q[0],
      options: q[1],
      answer: q[2],
      explanation: q[3] || ''
    };
  }

  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function createQuiz(container, config) {
    const {
      quizId = '',
      questions = [],
      mode = 'exercise', // 'exercise' | 'test'
      topicHint = '',
      finishLabel = 'Sonuçları Gör',
      onFinish = null
    } = config || {};

    const normalizedAll = questions.map((item, idx) =>
      normalizeQuestionItem(item, idx, quizId, topicHint)
    );

    function startRun(runItems, isRetryRun) {
      let index = 0;
      let correctCount = 0;
      let wrongCount = 0;
      let blankCount = 0;
      const missedItems = [];
      const wrongOnlyItems = [];

      function renderQuestion() {
        container.innerHTML = '';

        if (index >= runItems.length) {
          renderSummary();
          return;
        }

        const item = runItems[index];
        const card = make('div', `quiz-card ${mode === 'test' ? 'mode-test' : 'mode-exercise'}`);

        const pct = Math.round((index / runItems.length) * 100);
        const top = make('div', 'quiz-top');
        const counterText = isRetryRun
          ? `Tekrar Soru ${index + 1} / ${runItems.length}`
          : `Soru ${index + 1} / ${runItems.length}`;
        top.innerHTML = `
          <span class="quiz-counter">${counterText}</span>
          <div class="quiz-live-pills">
            <span class="quiz-mini-pill ok">✓ ${correctCount}</span>
            <span class="quiz-mini-pill no">✗ ${wrongCount}</span>
            <span class="quiz-mini-pill">○ ${blankCount}</span>
          </div>
        `;
        card.append(top);

        const track = make('div', 'progress-track');
        const fill = make('div', `progress-fill ${mode === 'test' ? 'test' : ''}`);
        fill.style.width = `${pct}%`;
        track.append(fill);
        card.append(track);

        if (item.metaLabel) {
          const meta = make('p', 'mut', item.metaLabel);
          meta.style.fontSize = '0.84rem';
          meta.style.marginTop = '10px';
          card.append(meta);
        }

        if (item.prompt) {
          const promptBox = make('div', 'card card-example', item.prompt);
          promptBox.style.marginTop = '12px';
          promptBox.style.marginBottom = '0';
          card.append(promptBox);
        }

        const qHeading = make('div', 'quiz-question', item.question);
        card.append(qHeading);

        const optsWrap = make('div', 'quiz-options');
        const shuffledOptions = shuffle(item.options);
        const optionButtons = [];
        let answered = false;
        let hintUsed = false;

        const hintArea = make('div');
        const feedbackArea = make('div');
        const nextWrap = make('div', 'quiz-next-wrap');

        const tools = make('div', 'quiz-tools');
        const hintBtn = make('button', 'btn ex sm', '💡 İpucu');
        hintBtn.type = 'button';
        const skipBtn = make('button', 'btn ghost sm', 'Boş Bırak →');
        skipBtn.type = 'button';
        tools.append(hintBtn, skipBtn);

        shuffledOptions.forEach((optText, optIdx) => {
          const btn = make('button', 'opt');
          btn.type = 'button';
          btn.dataset.val = optText;
          btn.innerHTML = `<span class="opt-letter">${LETTERS[optIdx] || optIdx + 1}</span><span class="opt-text">${optText}</span>`;

          btn.onclick = () => {
            if (answered) return;
            answered = true;
            hintBtn.disabled = true;
            skipBtn.disabled = true;

            const isCorrect = String(optText) === String(item.answer);
            optionButtons.forEach(b => {
              b.disabled = true;
              if (String(b.dataset.val) === String(item.answer)) {
                b.classList.add('ok');
              }
            });

            if (isCorrect) {
              correctCount++;
              BilisimStore.recordAnswer(item.uid, true);
              feedbackArea.innerHTML = `
                <div class="quiz-feedback ok" role="status" aria-live="polite">
                  <div class="quiz-feedback-title">✓ Doğru cevap!</div>
                  ${item.explanation ? `<p class="quiz-feedback-exp">${item.explanation}</p>` : ''}
                </div>
              `;
            } else {
              wrongCount++;
              btn.classList.add('no');
              wrongOnlyItems.push(item);
              missedItems.push(item);
              BilisimStore.recordAnswer(item.uid, false);
              const expText = item.explanation
                ? `Doğru cevap: <b>${item.answer}</b>. ${item.explanation}`
                : `Doğru cevap: <b>${item.answer}</b>. Bu soruyu test sonunda tekrar çözebilirsin.`;
              feedbackArea.innerHTML = `
                <div class="quiz-feedback no" role="status" aria-live="polite">
                  <div class="quiz-feedback-title">✗ Yanlış cevap</div>
                  <p class="quiz-feedback-exp">${expText}</p>
                </div>
              `;
            }

            const nextBtn = make(
              'button',
              `btn ${mode === 'test' ? 'test' : ''} full`,
              index < runItems.length - 1 ? 'Sonraki Soru →' : finishLabel
            );
            nextBtn.type = 'button';
            nextBtn.onclick = () => {
              index++;
              renderQuestion();
            };
            nextWrap.innerHTML = '';
            nextWrap.append(nextBtn);
            nextBtn.focus({ preventScroll: true });
          };

          optionButtons.push(btn);
          optsWrap.append(btn);
        });

        hintBtn.onclick = () => {
          if (answered || hintUsed) return;
          hintUsed = true;
          hintBtn.disabled = true;

          let eliminatedText = '';
          const wrongButtons = optionButtons.filter(
            b => String(b.dataset.val) !== String(item.answer) && !b.disabled
          );
          if (optionButtons.length >= 3 && wrongButtons.length > 0) {
            const pick = wrongButtons[Math.floor(Math.random() * wrongButtons.length)];
            pick.disabled = true;
            pick.classList.add('eliminated');
            eliminatedText = 'Bir yanlış şık elendi. ';
          }

          const clue = item.topicHint
            ? item.topicHint
            : 'Sorudaki anahtar kavramı ve yukarıdaki konu özetini tekrar gözden geçir.';
          hintArea.innerHTML = `<div class="quiz-hint-box" role="note"><b>İpucu:</b> ${eliminatedText}${clue}</div>`;
        };

        skipBtn.onclick = () => {
          if (answered) return;
          blankCount++;
          missedItems.push(item);
          BilisimStore.recordBlank();
          index++;
          renderQuestion();
        };

        card.append(optsWrap, tools, hintArea, feedbackArea, nextWrap);
        container.append(card);
      }

      function renderSummary() {
        const total = runItems.length;
        const result = {
          correct: correctCount,
          wrong: wrongCount,
          blank: blankCount,
          total,
          isRetryRun
        };

        if (!isRetryRun && quizId) {
          BilisimStore.saveQuizResult(quizId, result);
        }

        const card = make('div', `quiz-card ${mode === 'test' ? 'mode-test' : 'mode-exercise'} quiz-summary`);
        const ratio = total ? Math.round((correctCount / total) * 100) : 0;
        const headline =
          wrongCount === 0 && blankCount === 0
            ? 'Harika! Tüm soruları doğru yaptın.'
            : isRetryRun
              ? `Tekrar tamamlandı (%${ratio})`
              : `${mode === 'test' ? 'Test' : 'Alıştırma'} tamamlandı (%${ratio})`;

        const subtext =
          wrongOnlyItems.length > 0
            ? 'Yanlış yaptığın soruları hemen tekrar çözerek pekiştirebilirsin.'
            : blankCount > 0
              ? 'Boş bıraktığın soruları istersen şimdi tekrar çözebilirsin.'
              : 'İlerlemen bu tarayıcıya kaydedildi.';

        card.innerHTML = `
          <div>
            <span class="sec-tag ${mode === 'test' ? 'test' : 'exercise'}">${mode === 'test' ? 'Test Sonucu' : 'Çalışma Sonucu'}</span>
            <h3 style="margin:6px 0 4px">${headline}</h3>
            <p class="mut" style="margin:0">${subtext}</p>
          </div>
          <div class="quiz-summary-grid">
            <div class="quiz-sum-box ok"><strong>${correctCount}</strong><span>Doğru</span></div>
            <div class="quiz-sum-box no"><strong>${wrongCount}</strong><span>Yanlış</span></div>
            <div class="quiz-sum-box blank"><strong>${blankCount}</strong><span>Boş</span></div>
          </div>
        `;

        const actions = make('div', 'quiz-summary-actions');

        if (wrongOnlyItems.length > 0) {
          const retryWrongBtn = make(
            'button',
            'btn test',
            `Yanlış Yapılanları Tekrar Çöz (${wrongOnlyItems.length})`
          );
          retryWrongBtn.type = 'button';
          retryWrongBtn.onclick = () => startRun([...wrongOnlyItems], true);
          actions.append(retryWrongBtn);
        } else if (missedItems.length > 0) {
          const retryBlankBtn = make(
            'button',
            'btn ex',
            `Boş Soruları Tekrar Çöz (${missedItems.length})`
          );
          retryBlankBtn.type = 'button';
          retryBlankBtn.onclick = () => startRun([...missedItems], true);
          actions.append(retryBlankBtn);
        }

        const retryAllBtn = make('button', 'btn sec', 'Tümünü Tekrar Çöz');
        retryAllBtn.type = 'button';
        retryAllBtn.onclick = () => startRun([...normalizedAll], false);
        actions.append(retryAllBtn);

        card.append(actions);
        container.append(card);

        if (typeof onFinish === 'function') {
          onFinish(result);
        }
      }

      renderQuestion();
    }

    startRun([...normalizedAll], false);
  }

  function hydrateProgressUI() {
    const overall = BilisimStore.getOverallSummary();

    document.querySelectorAll('[data-stat="topics"]').forEach(el => {
      el.textContent = `${overall.completedTopics} / ${overall.totalTopics}`;
    });
    document.querySelectorAll('[data-stat="percent"]').forEach(el => {
      el.textContent = `%${overall.percent}`;
    });
    document.querySelectorAll('[data-stat="correct"]').forEach(el => {
      el.textContent = String(overall.totalCorrect);
    });
    document.querySelectorAll('[data-stat="wrong"]').forEach(el => {
      el.textContent = String(overall.totalWrong);
    });
    document.querySelectorAll('[data-stat="tests"]').forEach(el => {
      el.textContent = String(overall.solvedTests);
    });
    document.querySelectorAll('[data-stat="wrong-pending"]').forEach(el => {
      el.textContent = String(overall.wrongPending);
    });
    document.querySelectorAll('[data-overall-fill]').forEach(el => {
      el.style.width = `${overall.percent}%`;
    });

    ['mikro', 'mobil', 'grafik', 'web', 'atolye'].forEach(courseId => {
      const p = BilisimStore.getCourseProgress(courseId);
      document.querySelectorAll(`[data-course-bar="${courseId}"]`).forEach(el => {
        el.style.width = `${p.percent}%`;
      });
      document.querySelectorAll(`[data-course-text="${courseId}"]`).forEach(el => {
        if (courseId === 'atolye') {
          el.textContent = `${p.done} / ${p.total} yıldız`;
        } else {
          el.textContent = `${p.done} / ${p.total} tamamlandı (%${p.percent})`;
        }
      });
    });
  }

  global.BilisimStore = BilisimStore;
  global.BilisimUI = {
    make,
    shuffle,
    wrapTables,
    createQuiz,
    hydrateProgressUI
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateProgressUI);
  } else {
    hydrateProgressUI();
  }
})(window);
