const ALL_NOTES = [...GEO_NOTES, ...HIS_NOTES];

let currentQuestion = null;
let answered = false;
let streak = 0;
let bestStreak = Number(localStorage.getItem('soc_best_streak') || 0);
let totalAnswered = Number(localStorage.getItem('soc_total') || 0);
let totalCorrect = Number(localStorage.getItem('soc_correct') || 0);
let mistakes = JSON.parse(localStorage.getItem('soc_mistakes') || '[]');
let selectedMulti = new Set();

let noteSubject = 'GEO';
let noteChapter = 'ALL';
let starOnly = false;
let clozeMode = false;

function updateStatsUI() {
  document.getElementById('stat-total').textContent = totalAnswered;
  const acc = totalAnswered === 0 ? 0 : Math.round((totalCorrect / totalAnswered) * 100);
  document.getElementById('stat-acc').textContent = acc + '%';
  document.getElementById('stat-best-streak').textContent = bestStreak;
  document.getElementById('stat-mistakes').textContent = mistakes.length;
  document.getElementById('mistake-badge').textContent = mistakes.length;

  localStorage.setItem('soc_total', totalAnswered);
  localStorage.setItem('soc_correct', totalCorrect);
  localStorage.setItem('soc_best_streak', bestStreak);
  localStorage.setItem('soc_mistakes', JSON.stringify(mistakes));
}

function switchPage(page) {
  ['home', 'notes', 'quiz', 'exam', 'mistakes'].forEach(p => {
    document.getElementById('page-' + p).classList.add('hidden');
    document.getElementById('nav-' + p).classList.remove('active');
    document.getElementById('nav-' + p).classList.add('text-slate-700');
  });
  document.getElementById('page-' + page).classList.remove('hidden');
  document.getElementById('nav-' + page).classList.add('active');
  document.getElementById('nav-' + page).classList.remove('text-slate-700');

  if (page === 'notes') renderNotes();
  if (page === 'quiz' && !currentQuestion) { updateQuizScopeOptions(); nextQuestion(); }
  if (page === 'exam' && document.getElementById('exam-container').innerHTML === '') loadExamSet('HIS');
  if (page === 'mistakes') renderMistakes();
}

function renderHomeCards() {
  document.getElementById('home-geo-cards').innerHTML = ALL_NOTES.filter(n => n.subject === 'GEO').map(ch => `
    <div class="bg-slate-50/90 hover:bg-sky-50/60 p-3.5 rounded-2xl border border-slate-200/80 transition flex items-center justify-between gap-3">
      <div>
        <div class="font-bold text-sm text-slate-900">${ch.title}</div>
        <p class="text-xs text-slate-500 line-clamp-1 mt-0.5">${ch.summary}</p>
      </div>
      <div class="flex gap-1.5 shrink-0">
        <button onclick="jumpToNote('GEO', '${ch.code}')" class="bg-white border border-slate-200 hover:border-sky-400 text-slate-700 text-xs font-bold px-2.5 py-1.5 rounded-lg">筆記</button>
        <button onclick="jumpToQuiz('GEO', '${ch.code}')" class="bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg">練習</button>
      </div>
    </div>
  `).join('');

  document.getElementById('home-his-cards').innerHTML = ALL_NOTES.filter(n => n.subject === 'HIS').map(ch => `
    <div class="bg-slate-50/90 hover:bg-amber-50/60 p-3.5 rounded-2xl border border-slate-200/80 transition flex items-center justify-between gap-3">
      <div>
        <div class="font-bold text-sm text-slate-900">${ch.title}</div>
        <p class="text-xs text-slate-500 line-clamp-1 mt-0.5">${ch.summary}</p>
      </div>
      <div class="flex gap-1.5 shrink-0">
        <button onclick="jumpToNote('HIS', '${ch.code}')" class="bg-white border border-slate-200 hover:border-amber-400 text-slate-700 text-xs font-bold px-2.5 py-1.5 rounded-lg">筆記</button>
        <button onclick="jumpToQuiz('HIS', '${ch.code}')" class="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-2.5 py-1.5 rounded-lg">練習</button>
      </div>
    </div>
  `).join('');
}

function jumpToNote(sub, code) {
  noteSubject = sub;
  noteChapter = code;
  switchPage('notes');
}

function jumpToQuiz(sub, code) {
  document.getElementById('quiz-subject').value = sub;
  updateQuizScopeOptions();
  document.getElementById('quiz-scope').value = code;
  switchPage('quiz');
  nextQuestion();
}

function setNoteSubject(sub) {
  noteSubject = sub;
  noteChapter = 'ALL';
  document.getElementById('sub-btn-GEO').className = sub === 'GEO'
    ? 'sub-pill-geo active px-4 py-1.5 rounded-lg text-sm font-black transition'
    : 'sub-pill-geo px-4 py-1.5 rounded-lg text-sm font-black text-slate-600 transition';
  document.getElementById('sub-btn-HIS').className = sub === 'HIS'
    ? 'sub-pill-his active px-4 py-1.5 rounded-lg text-sm font-black transition'
    : 'sub-pill-his px-4 py-1.5 rounded-lg text-sm font-black text-slate-600 transition';
  renderNotes();
}

function setNoteChapter(code) {
  noteChapter = code;
  renderNotes();
}

function toggleStarOnly() {
  starOnly = !starOnly;
  const btn = document.getElementById('btn-star');
  btn.classList.toggle('bg-amber-400', starOnly);
  btn.classList.toggle('text-slate-900', starOnly);
  renderNotes();
}

function toggleCloze() {
  clozeMode = !clozeMode;
  const btn = document.getElementById('btn-cloze');
  btn.textContent = clozeMode ? '👀 遮罩背誦模式：開（點黑框看答案）' : '🙈 遮罩背誦模式：關';
  document.getElementById('notes-container').classList.toggle('cloze-active', clozeMode);
}

function renderNotes() {
  const subChapters = ALL_NOTES.filter(n => n.subject === noteSubject);
  const pillsBox = document.getElementById('note-chapter-pills');
  const activeBg = noteSubject === 'GEO' ? 'bg-sky-700 text-white' : 'bg-amber-700 text-white';

  pillsBox.innerHTML = [
    `<button onclick="setNoteChapter('ALL')" class="px-3 py-1 rounded-lg text-xs font-bold ${noteChapter === 'ALL' ? activeBg : 'bg-slate-100 text-slate-700'}">全部章節</button>`,
    ...subChapters.map(c => `<button onclick="setNoteChapter('${c.code}')" class="px-3 py-1 rounded-lg text-xs font-bold ${noteChapter === c.code ? activeBg : 'bg-slate-100 text-slate-700'}">${c.title}</button>`)
  ].join('');

  const list = subChapters.filter(n => noteChapter === 'ALL' || n.code === noteChapter);
  const container = document.getElementById('notes-container');
  container.innerHTML = list.map(ch => `
    <div class="glass-card rounded-2xl overflow-hidden">
      <div class="${ch.subject === 'GEO' ? 'bg-sky-50/90 border-sky-100' : 'bg-amber-50/90 border-amber-100'} px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-2">
        <h3 class="font-black text-slate-900">${ch.title}</h3>
        <span class="text-xs text-slate-600 font-medium">${ch.summary}</span>
      </div>
      <div class="p-5 space-y-5">
        ${ch.blocks.filter(b => !starOnly || b.star).map(b => `
          <div>
            <h4 class="font-bold text-sm ${ch.subject === 'GEO' ? 'text-sky-900' : 'text-amber-900'} mb-2">${b.subtitle}</h4>
            <div class="text-slate-700 leading-relaxed">${b.html}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.cloze').forEach(el => {
    el.onclick = () => el.classList.toggle('revealed');
  });
}

function updateQuizScopeOptions() {
  const sub = document.getElementById('quiz-subject').value;
  const scopeSel = document.getElementById('quiz-scope');
  if (sub === 'ALL') {
    scopeSel.innerHTML = `<option value="ALL">雙科全範圍混合</option>`;
  } else {
    const list = ALL_NOTES.filter(n => n.subject === sub);
    scopeSel.innerHTML = `<option value="ALL">本科全部章節</option>` + list.map(c => `<option value="${c.code}">${c.title}</option>`).join('');
  }
}

function nextQuestion() {
  answered = false;
  selectedMulti.clear();
  document.getElementById('q-feedback').classList.add('hidden');
  document.getElementById('q-multi-submit-wrap').classList.add('hidden');

  const sub = document.getElementById('quiz-subject').value;
  const scope = document.getElementById('quiz-scope').value;
  const type = document.getElementById('quiz-type').value;

  let candidate = null;
  for (let i = 0; i < 60; i++) {
    const q = rand(QUIZ_GENERATORS)();
    const subOk = sub === 'ALL' || q.subject === sub;
    const scopeOk = scope === 'ALL' || q.chapter === scope;
    const typeOk = type === 'ALL' || q.type === type;
    if (subOk && scopeOk && typeOk) {
      candidate = q;
      break;
    }
  }
  if (!candidate) candidate = rand(QUIZ_GENERATORS)();
  currentQuestion = candidate;

  const subTag = document.getElementById('q-sub-tag');
  subTag.textContent = candidate.subject === 'GEO' ? '🌍 地理' : '📜 歷史';
  subTag.className = candidate.subject === 'GEO'
    ? 'bg-sky-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg'
    : 'bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg';

  document.getElementById('q-chapter-tag').textContent = candidate.chapter;
  document.getElementById('q-type-tag').textContent = candidate.typeLabel;
  document.getElementById('q-text').textContent = candidate.text;

  const optContainer = document.getElementById('q-options');
  if (candidate.type === 'MULTI') {
    document.getElementById('q-multi-submit-wrap').classList.remove('hidden');
    optContainer.innerHTML = candidate.options.map(opt => `
      <button onclick="toggleMultiOpt(this)" data-val="${opt.replace(/"/g, '&quot;')}"
        class="multi-opt w-full text-left p-3.5 rounded-xl border-2 border-slate-200 bg-white hover:border-indigo-400 font-medium text-sm transition flex items-center gap-3">
        <span class="w-5 h-5 rounded border border-slate-400 flex items-center justify-center text-xs font-bold check-box"></span>
        <span>${opt}</span>
      </button>
    `).join('');
  } else {
    optContainer.innerHTML = candidate.options.map(opt => `
      <button onclick="checkSingleAnswer(this)" data-val="${opt.replace(/"/g, '&quot;')}"
        class="single-opt w-full text-left p-3.5 rounded-xl border-2 border-slate-200 bg-white hover:border-slate-900 font-medium text-sm transition">
        ${opt}
      </button>
    `).join('');
  }
}

function checkSingleAnswer(btn) {
  if (answered) return;
  answered = true;
  const picked = btn.getAttribute('data-val');
  const isCorrect = picked === currentQuestion.answer;

  document.querySelectorAll('.single-opt').forEach(b => {
    const val = b.getAttribute('data-val');
    b.disabled = true;
    if (val === currentQuestion.answer) {
      b.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-950', 'font-bold');
    } else if (val === picked && !isCorrect) {
      b.classList.add('border-rose-500', 'bg-rose-50', 'text-rose-950');
    }
  });
  finalizeAnswer(isCorrect);
}

function toggleMultiOpt(btn) {
  if (answered) return;
  const val = btn.getAttribute('data-val');
  const box = btn.querySelector('.check-box');
  if (selectedMulti.has(val)) {
    selectedMulti.delete(val);
    btn.classList.remove('border-indigo-600', 'bg-indigo-50');
    box.textContent = '';
  } else {
    selectedMulti.add(val);
    btn.classList.add('border-indigo-600', 'bg-indigo-50');
    box.textContent = '✓';
  }
}

function submitMultiAnswer() {
  if (answered) return;
  if (selectedMulti.size === 0) return alert('請至少勾選一個選項！');
  answered = true;
  document.getElementById('q-multi-submit-wrap').classList.add('hidden');

  const correctSet = new Set(currentQuestion.answer);
  const isCorrect = selectedMulti.size === correctSet.size && [...selectedMulti].every(x => correctSet.has(x));

  document.querySelectorAll('.multi-opt').forEach(b => {
    const val = b.getAttribute('data-val');
    b.disabled = true;
    if (correctSet.has(val)) {
      b.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-950', 'font-bold');
    } else if (selectedMulti.has(val)) {
      b.classList.add('border-rose-500', 'bg-rose-50', 'text-rose-950');
    }
  });
  finalizeAnswer(isCorrect);
}

function finalizeAnswer(isCorrect) {
  totalAnswered++;
  if (isCorrect) {
    totalCorrect++;
    streak++;
    if (streak > bestStreak) bestStreak = streak;
  } else {
    streak = 0;
    addMistake(
      currentQuestion.subject === 'GEO' ? '地理 ' + currentQuestion.chapter : '歷史 ' + currentQuestion.chapter,
      currentQuestion.text,
      currentQuestion.answer,
      currentQuestion.explanation
    );
  }
  document.getElementById('quiz-streak').textContent = streak;
  updateStatsUI();

  const fb = document.getElementById('q-feedback');
  const title = document.getElementById('q-result-title');
  fb.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-200', 'bg-rose-50', 'border-rose-200');
  if (isCorrect) {
    fb.classList.add('bg-emerald-50', 'border-emerald-200');
    title.className = 'font-black text-base text-emerald-700';
    title.textContent = '🎉 答對了！觀念非常精準！';
  } else {
    fb.classList.add('bg-rose-50', 'border-rose-200');
    title.className = 'font-black text-base text-rose-700';
    title.textContent = '💡 答錯囉！已自動收錄至錯題本';
  }
  document.getElementById('q-explanation').textContent = '【詳細解析】' + currentQuestion.explanation;
}

function loadExamSet(sub) {
  const sets = EXAM_SETS.filter(s => s.subject === sub);
  const chosen = rand(sets);
  const container = document.getElementById('exam-container');

  container.innerHTML = `
    <div class="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
      <div class="border-b border-slate-200 pb-4">
        <span class="${sub === 'GEO' ? 'bg-sky-600' : 'bg-amber-600'} text-white text-xs font-bold px-3 py-1 rounded-lg">${sub === 'GEO' ? '🌍 地理段考題組' : '📜 歷史段考題組'}</span>
        <h3 class="font-black text-xl text-slate-900 mt-2">${chosen.title}</h3>
      </div>
      <div class="bg-slate-100/90 border-l-4 ${sub === 'GEO' ? 'border-sky-600' : 'border-amber-600'} p-4 sm:p-5 rounded-r-2xl text-sm sm:text-base leading-relaxed text-slate-800">
        ${chosen.passage}
      </div>
      <div class="space-y-6">
        ${chosen.questions.map((item, qIdx) => {
          const opts = shuffle(item.opts);
          return `
            <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-3" id="exam-q-${qIdx}">
              <p class="font-bold text-slate-900 text-sm sm:text-base">${item.q}</p>
              <div class="grid sm:grid-cols-2 gap-2">
                ${opts.map(opt => `
                  <button onclick="answerExamSubQ(${qIdx}, this, '${item.ans.replace(/'/g, "\\'")}', '${item.exp.replace(/'/g, "\\'")}', '${sub}', '${item.q.replace(/'/g, "\\'")}')"
                    data-val="${opt.replace(/"/g, '&quot;')}"
                    class="exam-opt-${qIdx} text-left p-3 rounded-xl border border-slate-200 hover:border-slate-800 text-xs sm:text-sm font-medium transition">
                    ${opt}
                  </button>
                `).join('')}
              </div>
              <div id="exam-fb-${qIdx}" class="hidden text-xs sm:text-sm p-3 rounded-xl"></div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function answerExamSubQ(qIdx, btn, ans, exp, sub, qText) {
  const buttons = document.querySelectorAll('.exam-opt-' + qIdx);
  if (buttons[0].disabled) return;
  const picked = btn.getAttribute('data-val');
  const isOk = picked === ans;

  buttons.forEach(b => {
    b.disabled = true;
    const val = b.getAttribute('data-val');
    if (val === ans) b.classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-900', 'font-bold');
    else if (val === picked && !isOk) b.classList.add('border-rose-500', 'bg-rose-50', 'text-rose-900');
  });

  totalAnswered++;
  if (isOk) totalCorrect++;
  else addMistake((sub === 'GEO' ? '地理段考題組' : '歷史段考題組'), qText, ans, exp);
  updateStatsUI();

  const fb = document.getElementById('exam-fb-' + qIdx);
  fb.classList.remove('hidden');
  fb.classList.add(isOk ? 'bg-emerald-50' : 'bg-rose-50', isOk ? 'text-emerald-900' : 'text-rose-900');
  fb.innerHTML = `<strong>${isOk ? '🎉 答對！' : '❌ 答錯（已收錄錯題本）'}</strong> ${exp}`;
}

function addMistake(tag, text, answer, explanation) {
  if (!mistakes.some(m => m.text === text)) {
    mistakes.unshift({
      tag,
      text,
      answer: Array.isArray(answer) ? answer.join(' ／ ') : answer,
      explanation
    });
  }
}

function renderMistakes() {
  const container = document.getElementById('mistakes-list');
  if (mistakes.length === 0) {
    container.innerHTML = `<div class="glass-card p-10 rounded-3xl text-center text-slate-400 text-sm">目前錯題本是空的，繼續保持！🎯</div>`;
    return;
  }
  container.innerHTML = mistakes.map((m, idx) => `
    <div class="glass-card p-5 rounded-2xl space-y-2">
      <div class="flex items-center justify-between">
        <span class="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-0.5 rounded-lg">${m.tag}</span>
        <button onclick="removeMistake(${idx})" class="text-xs text-slate-500 hover:text-emerald-600 font-bold">✓ 已複習熟記，移除</button>
      </div>
      <p class="font-bold text-slate-900 text-sm">${m.text}</p>
      <p class="text-xs text-emerald-700 font-bold">正確答案：${m.answer}</p>
      <p class="text-xs text-slate-600 bg-slate-100/80 p-3 rounded-xl">${m.explanation}</p>
    </div>
  `).join('');
}

function removeMistake(idx) {
  mistakes.splice(idx, 1);
  updateStatsUI();
  renderMistakes();
}

function clearMistakes() {
  if (confirm('確定要清空所有錯題紀錄嗎？')) {
    mistakes = [];
    updateStatsUI();
    renderMistakes();
  }
}

updateStatsUI();
renderHomeCards();
