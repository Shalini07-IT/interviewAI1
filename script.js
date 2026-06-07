/* ════════════════════════════════════════════════════════
   PRACTICE HUB — script.js
   All logic: data, LocalStorage, UI interactions, Dark Mode
════════════════════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════════════
   DATA — INTERVIEW QUESTIONS
══════════════════════════════════════ */
const QUESTIONS = {
  hr: [
    "Tell me about yourself.",
    "Why do you want to work for our company?",
    "What are your greatest strengths?",
    "What is your biggest weakness?",
    "Where do you see yourself in 5 years?",
    "Why are you leaving your current job?",
    "What motivates you?",
    "How do you handle stress and pressure?",
    "Describe your ideal work environment.",
    "What are your salary expectations?",
    "How do you prioritize your work?",
    "Tell me about a time you worked in a team.",
    "Are you a leader or a follower? Why?",
    "What do you know about our company?",
    "Do you have any questions for us?",
    "How would your previous employer describe you?",
    "What accomplishments are you most proud of?",
    "How do you handle feedback and criticism?",
    "Tell me about a challenge you overcame.",
    "How do you manage work-life balance?",
  ],
  technical: [
    "Explain the difference between OOP and procedural programming.",
    "What is RESTful API design?",
    "How does a database index improve performance?",
    "Explain the concept of version control (Git).",
    "What is the difference between SQL and NoSQL?",
    "Describe the MVC architecture pattern.",
    "What is a race condition in multithreading?",
    "How would you optimize a slow database query?",
    "What is SOLID in software engineering?",
    "Explain the difference between TCP and UDP.",
    "How does hashing work?",
    "What is a binary search tree?",
    "Explain the concept of CI/CD.",
    "What is Docker and why is it used?",
    "Describe the OSI model layers.",
    "What is time complexity? Give examples.",
    "How does garbage collection work?",
    "What is a deadlock? How can it be prevented?",
    "Explain event-driven programming.",
    "What are design patterns? Name three.",
  ],
  behavioral: [
    "Tell me about a time you missed a deadline.",
    "Describe a conflict with a coworker and how you resolved it.",
    "Give an example of when you showed leadership.",
    "Tell me about a time you failed and what you learned.",
    "Describe a situation where you had to adapt quickly.",
    "Tell me about a time you had to learn something fast.",
    "Give an example of going above and beyond at work.",
    "Describe a time you disagreed with your manager.",
    "Tell me about your most successful project.",
    "Give an example of creative problem-solving you used.",
    "Tell me about a time you managed multiple priorities.",
    "Describe when you had to make a difficult decision.",
    "Tell me about a time you supported a struggling teammate.",
    "Give an example of a time you received constructive criticism.",
    "Describe when you changed a process to improve efficiency.",
    "Tell me about a time you worked under minimal supervision.",
    "Give an example of delivering work under pressure.",
    "Tell me about a time you influenced someone without authority.",
    "Describe a situation where you had to be very detail-oriented.",
    "Tell me about a project you're especially proud of.",
  ],
};

/* ══════════════════════════════════════
   DATA — SPEAKING TOPICS
══════════════════════════════════════ */
const TOPICS = [
  { title: "Introduce Yourself",        tag: "Personal",  tip: "Cover your background, skills, and one interesting fact." },
  { title: "Describe Your Hometown",    tag: "Personal",  tip: "Mention landscape, culture, food, and what you love most." },
  { title: "Talk About Your Hobby",     tag: "Personal",  tip: "Explain what it is, why you love it, how long you've done it." },
  { title: "Your Favorite Movie",       tag: "Culture",   tip: "Share the genre, plot highlights, and why it moved you." },
  { title: "Discuss Your Career Goals", tag: "Career",    tip: "Speak about short-term and long-term ambitions." },
  { title: "Describe a Memorable Trip", tag: "Travel",    tip: "Tell a small story: destination, surprise moment, lesson learned." },
  { title: "The Role of Technology",    tag: "Society",   tip: "Balance benefits and drawbacks with a personal example." },
  { title: "Your Ideal Workday",        tag: "Career",    tip: "Describe morning to evening — routines, tasks, energy." },
  { title: "A Book That Changed You",   tag: "Culture",   tip: "Summarize the core idea and how it shifted your thinking." },
  { title: "Climate Change & You",      tag: "Society",   tip: "Give your view and one personal action you take." },
  { title: "Describe Your Family",      tag: "Personal",  tip: "Speak warmly — roles, dynamics, a shared memory." },
  { title: "Leadership Qualities",      tag: "Career",    tip: "Define what makes a great leader with a real example." },
  { title: "Social Media Impact",       tag: "Society",   tip: "Discuss positives, negatives, and how you use it." },
  { title: "Your Dream Job",            tag: "Career",    tip: "Be specific — role, company type, impact you'd make." },
  { title: "Healthy Habits",            tag: "Lifestyle", tip: "Talk about sleep, exercise, diet — pick two habits to explore." },
  { title: "Describe a Role Model",     tag: "Personal",  tip: "Who, why, and one lesson you learned from them." },
  { title: "Remote Work Pros & Cons",   tag: "Career",    tip: "Speak from experience or your perspective as a future worker." },
  { title: "A Life Skill Everyone Needs", tag: "Society", tip: "Pick one skill — communication, finance, cooking — and argue why." },
  { title: "Describe a Challenging Situation", tag: "Personal", tip: "Use the STAR method: Situation, Task, Action, Result." },
  { title: "Your Morning Routine",      tag: "Lifestyle", tip: "Walk through your routine and explain why each step matters." },
  { title: "The Importance of Education", tag: "Society", tip: "Share views on formal and informal learning." },
  { title: "Describe a Friend",         tag: "Personal",  tip: "How you met, what you appreciate, a memory together." },
  { title: "Work-Life Balance",         tag: "Career",    tip: "How do you maintain it — or how would you like to?" },
  { title: "A Historical Event That Interests You", tag: "Culture", tip: "What happened, why it matters, what you'd ask someone there." },
  { title: "Your Biggest Achievement",  tag: "Personal",  tip: "What you did, obstacles faced, how it felt to succeed." },
  { title: "Food Culture in Your Country", tag: "Culture", tip: "Favourite dishes, meals as social rituals, regional differences." },
  { title: "Describe a Workplace Challenge", tag: "Career", tip: "Speak professionally — problem, approach, outcome." },
  { title: "Advice to Your Younger Self", tag: "Personal", tip: "Pick one piece of wisdom and explain the story behind it." },
  { title: "The Future of Artificial Intelligence", tag: "Society", tip: "Be balanced: opportunity, risk, personal impact." },
  { title: "What Makes a Good Friend?", tag: "Personal",  tip: "List 2-3 qualities with examples from your own life." },
];

/* ══════════════════════════════════════
   DATA — VOCABULARY
══════════════════════════════════════ */
const VOCAB = [
  { word:"Articulate",  pos:"adj",  meaning:"Expressing ideas clearly and effectively.", example:"She gave an articulate response during the interview.", category:"business" },
  { word:"Leverage",    pos:"v",    meaning:"Use something to maximum advantage.", example:"We can leverage our network to find better candidates.", category:"business" },
  { word:"Synergy",     pos:"n",    meaning:"Combined action that is greater than separate parts.", example:"The merger created powerful synergy between the two teams.", category:"business" },
  { word:"Proactive",   pos:"adj",  meaning:"Creating or controlling a situation rather than reacting to it.", example:"A proactive manager anticipates problems before they arise.", category:"business" },
  { word:"Empirical",   pos:"adj",  meaning:"Based on observation or experience rather than theory.", example:"We need empirical evidence before drawing conclusions.", category:"academic" },
  { word:"Paradigm",    pos:"n",    meaning:"A typical example or pattern of something.", example:"Agile is a paradigm shift in software development.", category:"academic" },
  { word:"Ambiguous",   pos:"adj",  meaning:"Open to more than one interpretation.", example:"The instructions were ambiguous, causing confusion.", category:"academic" },
  { word:"Tenacious",   pos:"adj",  meaning:"Persistent and determined; not giving up easily.", example:"Her tenacious attitude helped her succeed.", category:"advanced" },
  { word:"Eloquent",    pos:"adj",  meaning:"Fluent or persuasive in speaking or writing.", example:"His eloquent speech moved the entire audience.", category:"advanced" },
  { word:"Pragmatic",   pos:"adj",  meaning:"Dealing with things practically, not just theoretically.", example:"A pragmatic leader makes decisions based on facts.", category:"business" },
  { word:"Succinct",    pos:"adj",  meaning:"Briefly and clearly expressed.", example:"Keep your cover letter succinct — one page maximum.", category:"business" },
  { word:"Inadvertent", pos:"adj",  meaning:"Not resulting from deliberate planning; accidental.", example:"He made an inadvertent mistake in the report.", category:"advanced" },
  { word:"Collaborative",pos:"adj", meaning:"Produced or conducted by two or more parties working together.", example:"The project required a collaborative effort from all teams.", category:"business" },
  { word:"Integrity",   pos:"n",    meaning:"Moral uprightness; honesty.", example:"Employers value candidates with high integrity.", category:"everyday" },
  { word:"Resilience",  pos:"n",    meaning:"The ability to recover quickly from difficulties.", example:"Her resilience after the setback was admirable.", category:"everyday" },
  { word:"Concise",     pos:"adj",  meaning:"Giving much information in few words.", example:"Be concise in your email — no one reads long ones.", category:"everyday" },
  { word:"Facilitate",  pos:"v",    meaning:"Make an action or process easier.", example:"The manager's role is to facilitate team communication.", category:"business" },
  { word:"Meticulous",  pos:"adj",  meaning:"Showing great attention to detail.", example:"He is meticulous about proofreading his reports.", category:"advanced" },
  { word:"Discern",     pos:"v",    meaning:"Recognize or find out clearly.", example:"A good leader can discern between urgent and important tasks.", category:"academic" },
  { word:"Compelling",  pos:"adj",  meaning:"Evoking interest, attention, or admiration powerfully.", example:"She made a compelling case for the new strategy.", category:"business" },
  { word:"Delegate",    pos:"v",    meaning:"Entrust a task or responsibility to another person.", example:"Good managers know how to delegate effectively.", category:"business" },
  { word:"Nuance",      pos:"n",    meaning:"A subtle difference in meaning or expression.", example:"Understanding cultural nuance is key in global business.", category:"advanced" },
  { word:"Versatile",   pos:"adj",  meaning:"Able to adapt to many different functions.", example:"She is a versatile communicator in English.", category:"everyday" },
  { word:"Endeavor",    pos:"n/v",  meaning:"An attempt to do something; try hard.", example:"This project is our biggest endeavor this year.", category:"academic" },
  { word:"Innate",      pos:"adj",  meaning:"Inborn; natural.", example:"He has an innate ability to lead people.", category:"advanced" },
  { word:"Rapport",     pos:"n",    meaning:"A close and harmonious relationship.", example:"Building rapport with your interviewer is essential.", category:"everyday" },
  { word:"Benchmark",   pos:"n",    meaning:"A standard or point of reference.", example:"We set industry benchmarks for quality.", category:"business" },
  { word:"Coherent",    pos:"adj",  meaning:"Logical and consistent.", example:"Your answers should be coherent and well-structured.", category:"academic" },
  { word:"Diligent",    pos:"adj",  meaning:"Having a careful and persistent work effort.", example:"A diligent student reviews notes daily.", category:"everyday" },
  { word:"Exemplify",   pos:"v",    meaning:"Be a typical example of something.", example:"Her career exemplifies hard work paying off.", category:"academic" },
];

/* ══════════════════════════════════════
   DATA — QUOTES & CHALLENGES
══════════════════════════════════════ */
const QUOTES = [
  { text:"The secret of getting ahead is getting started.",                        author:"Mark Twain" },
  { text:"Opportunities are usually disguised as hard work.",                      author:"Ann Landers" },
  { text:"An investment in knowledge pays the best interest.",                     author:"Benjamin Franklin" },
  { text:"The more that you read, the more things you will know.",                 author:"Dr. Seuss" },
  { text:"Success is the sum of small efforts repeated day in and day out.",       author:"Robert Collier" },
  { text:"Believe you can and you're halfway there.",                              author:"Theodore Roosevelt" },
  { text:"The expert in anything was once a beginner.",                            author:"Helen Hayes" },
  { text:"Do not wait to strike till the iron is hot, but make it hot by striking.",author:"W.B. Yeats" },
  { text:"Your most unhappy customers are your greatest source of learning.",       author:"Bill Gates" },
  { text:"The only way to do great work is to love what you do.",                  author:"Steve Jobs" },
];

const CHALLENGES = [
  "Answer 3 behavioral questions using the STAR method.",
  "Learn 5 new vocabulary words and use each in a sentence.",
  "Record yourself speaking for 2 minutes on any topic.",
  "Write a 150-word answer to a technical interview question.",
  "Practice introducing yourself in under 60 seconds.",
  "Find synonyms for 3 words you commonly overuse.",
  "Answer a random HR question without pausing more than 3 seconds.",
  "Write a short story using at least 5 vocabulary words from your list.",
  "Speak about your ideal job for 90 seconds, non-stop.",
  "Summarize a recent news article in English in 3 sentences.",
  "Practice using transition words (furthermore, however, consequently) in answers.",
  "Answer all 3 categories of interview questions — at least one each.",
];

/* ══════════════════════════════════════
   STORAGE HELPERS
══════════════════════════════════════ */
const LS = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem(key); return v !== null ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  remove(key) { try { localStorage.removeItem(key); } catch {} },
};

/* ══════════════════════════════════════
   APP STATE
══════════════════════════════════════ */
let state = {
  interviewCat: 'hr',
  currentQIndex: -1,
  interviewAnswers: LS.get('ph_answers', []),
  speakingNotes: LS.get('ph_speaking', []),
  theme: LS.get('ph_theme', 'dark'),
  vocabFilter: 'all',
  vocabSearch: '',
  currentTopic: null,
  sessionStart: Date.now(),
  activity: LS.get('ph_activity', []),
};

/* ══════════════════════════════════════
   UTILITY FUNCTIONS
══════════════════════════════════════ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function showToast(msg, duration = 3000) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

function logActivity(icon, text) {
  const entry = { icon, text, time: new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' }) };
  state.activity.unshift(entry);
  if (state.activity.length > 20) state.activity.pop();
  LS.set('ph_activity', state.activity);
  renderActivity();
}

function randItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function timeAgo(ts) {
  const diff = Math.floor((Date.now() - ts) / 60000);
  if (diff < 1)  return 'just now';
  if (diff < 60) return `${diff}m ago`;
  return `${Math.floor(diff/60)}h ago`;
}

function animateNumber(el, target) {
  const duration = 800;
  const start = parseInt(el.textContent) || 0;
  const startTime = performance.now();
  const isString = typeof target === 'string';
  if (isString) { el.textContent = target; return; }
  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    el.textContent = Math.round(start + (target - start) * progress);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ══════════════════════════════════════
   THEME
══════════════════════════════════════ */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = $('#themeToggle .theme-icon');
  icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  state.theme = theme;
  LS.set('ph_theme', theme);
}

$('#themeToggle').addEventListener('click', () => {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
});

applyTheme(state.theme);

/* ══════════════════════════════════════
   NAV — hamburger & scroll highlight
══════════════════════════════════════ */
$('#hamburger').addEventListener('click', () => {
  const nl = $('#navLinks');
  nl.classList.toggle('open');
});

$$('.nav-link').forEach(link => {
  link.addEventListener('click', () => $('#navLinks').classList.remove('open'));
});

// Active nav on scroll
const sections = $$('section[id]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      $$('.nav-link').forEach(l => l.classList.remove('active'));
      const active = $(`.nav-link[href="#${e.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

/* ══════════════════════════════════════
   SCROLL-TO-TOP
══════════════════════════════════════ */
const scrollBtn = $('#scrollTopBtn');
window.addEventListener('scroll', () => {
  scrollBtn.classList.toggle('visible', window.scrollY > 400);
});
scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ══════════════════════════════════════
   REVEAL ON SCROLL
══════════════════════════════════════ */
$$('.section, .glass-card, .stat-card, .vocab-card').forEach(el => {
  el.classList.add('reveal');
});

const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

$$('.reveal').forEach(el => revealObs.observe(el));

/* ══════════════════════════════════════
   HOME — QUOTE
══════════════════════════════════════ */
function showQuote() {
  const q = randItem(QUOTES);
  $('#quoteText').textContent = q.text;
  $('#quoteAuthor').textContent = '— ' + q.author;
}

$('#newQuoteBtn').addEventListener('click', showQuote);
showQuote();

/* ══════════════════════════════════════
   HOME — DAILY CHALLENGE
══════════════════════════════════════ */
(function setDailyChallenge() {
  // Use day-of-year to pick a consistent daily challenge
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  $('#dailyChallenge').textContent = CHALLENGES[dayOfYear % CHALLENGES.length];
})();

/* ══════════════════════════════════════
   INTERVIEW PRACTICE
══════════════════════════════════════ */
function getQList() { return QUESTIONS[state.interviewCat]; }

function showQuestion(index) {
  const list = getQList();
  state.currentQIndex = index;
  const q = list[index];
  $('#questionText').textContent = q;
  $('#qCounter').textContent = `${index + 1} / ${list.length}`;

  // Load saved answer for this question if exists
  const saved = state.interviewAnswers.find(a => a.question === q);
  $('#answerInput').value = saved ? saved.answer : '';
}

$('#randomQBtn').addEventListener('click', () => {
  const list = getQList();
  let idx;
  do { idx = Math.floor(Math.random() * list.length); }
  while (idx === state.currentQIndex && list.length > 1);
  showQuestion(idx);
});

// Category tabs
$$('#interviewTabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    $$('#interviewTabs .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    state.interviewCat = tab.dataset.cat;
    showQuestion(0);
  });
});

$('#saveAnswerBtn').addEventListener('click', () => {
  const question = getQList()[state.currentQIndex];
  const answer = $('#answerInput').value.trim();
  if (!question) { showToast('⚠️ Pick a question first!'); return; }
  if (!answer)   { showToast('⚠️ Write your answer first!'); return; }

  // Upsert
  const idx = state.interviewAnswers.findIndex(a => a.question === question);
  const entry = { question, answer, cat: state.interviewCat, ts: Date.now() };
  if (idx >= 0) state.interviewAnswers[idx] = entry;
  else state.interviewAnswers.unshift(entry);

  LS.set('ph_answers', state.interviewAnswers);
  renderSavedAnswers();
  updateProgress();
  logActivity('💬', `Saved answer: "${question.slice(0, 50)}…"`);
  showToast('✅ Answer saved!');
});

$('#clearAnswerBtn').addEventListener('click', () => {
  $('#answerInput').value = '';
});

function renderSavedAnswers() {
  const list = $('#savedAnswersList');
  const answers = state.interviewAnswers.slice(0, 5); // show latest 5
  if (!answers.length) { list.innerHTML = ''; return; }
  list.innerHTML = answers.map((a, i) =>
    `<div class="saved-item">
       <div class="item-meta">📂 ${a.cat.toUpperCase()} · ${timeAgo(a.ts)}</div>
       <strong style="font-size:0.82rem;color:var(--text-muted)">${escHtml(a.question)}</strong>
       <p style="margin-top:4px;font-size:0.88rem">${escHtml(a.answer.slice(0,120))}${a.answer.length>120?'…':''}</p>
       <button class="item-delete" data-type="answer" data-idx="${i}">✕</button>
     </div>`
  ).join('');
}

// Init first question
showQuestion(0);
renderSavedAnswers();

/* ══════════════════════════════════════
   SPEAKING PRACTICE
══════════════════════════════════════ */
function renderTopicChips() {
  const grid = $('#topicsGrid');
  grid.innerHTML = TOPICS.map((t, i) =>
    `<button class="topic-chip${state.currentTopic === i ? ' active' : ''}" data-idx="${i}">${t.title}</button>`
  ).join('');

  $$('.topic-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const idx = parseInt(chip.dataset.idx);
      setTopic(idx);
    });
  });
}

function setTopic(idx) {
  state.currentTopic = idx;
  const t = TOPICS[idx];
  $('#topicTag').textContent = t.tag;
  $('#topicTitle').textContent = t.title;
  $('#topicTip').textContent  = '💡 ' + t.tip;
  renderTopicChips();
}

$('#randomTopicBtn').addEventListener('click', () => {
  let idx;
  do { idx = Math.floor(Math.random() * TOPICS.length); }
  while (idx === state.currentTopic && TOPICS.length > 1);
  setTopic(idx);
});

$('#saveSpeakingBtn').addEventListener('click', () => {
  const topic = state.currentTopic !== null ? TOPICS[state.currentTopic].title : 'Free Practice';
  const notes = $('#speakingNotes').value.trim();
  if (!notes) { showToast('⚠️ Write your notes first!'); return; }

  const entry = { topic, notes, ts: Date.now() };
  state.speakingNotes.unshift(entry);
  if (state.speakingNotes.length > 50) state.speakingNotes.pop();
  LS.set('ph_speaking', state.speakingNotes);
  renderSpeakingNotes();
  updateProgress();
  logActivity('🗣', `Saved notes for: "${topic}"`);
  showToast('✅ Notes saved!');
});

$('#clearSpeakingBtn').addEventListener('click', () => {
  $('#speakingNotes').value = '';
});

function renderSpeakingNotes() {
  const list = $('#savedSpeakingList');
  const notes = state.speakingNotes.slice(0, 5);
  if (!notes.length) { list.innerHTML = ''; return; }
  list.innerHTML = notes.map((n, i) =>
    `<div class="saved-item">
       <div class="item-meta">🗣 ${escHtml(n.topic)} · ${timeAgo(n.ts)}</div>
       <p style="font-size:0.88rem">${escHtml(n.notes.slice(0,120))}${n.notes.length>120?'…':''}</p>
       <button class="item-delete" data-type="note" data-idx="${i}">✕</button>
     </div>`
  ).join('');
}

renderTopicChips();
renderSpeakingNotes();

/* ══════════════════════════════════════
   VOCABULARY BUILDER
══════════════════════════════════════ */
function getFilteredVocab() {
  let list = VOCAB;
  if (state.vocabFilter !== 'all') {
    list = list.filter(v => v.category === state.vocabFilter);
  }
  if (state.vocabSearch) {
    const q = state.vocabSearch.toLowerCase();
    list = list.filter(v =>
      v.word.toLowerCase().includes(q) ||
      v.meaning.toLowerCase().includes(q) ||
      v.example.toLowerCase().includes(q)
    );
  }
  return list;
}

function renderVocab() {
  const grid = $('#vocabGrid');
  const list = getFilteredVocab();
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">No words match your search.</div>`;
    return;
  }
  grid.innerHTML = list.map(v =>
    `<div class="vocab-card reveal">
       <div class="vocab-word">${escHtml(v.word)}</div>
       <div class="vocab-pos">${escHtml(v.pos)}</div>
       <div class="vocab-meaning">${escHtml(v.meaning)}</div>
       <div class="vocab-example">${escHtml(v.example)}</div>
       <span class="vocab-tag">${escHtml(v.category)}</span>
     </div>`
  ).join('');

  // Re-observe new cards
  $$('#vocabGrid .reveal').forEach(el => revealObs.observe(el));
}

$('#vocabSearch').addEventListener('input', e => {
  state.vocabSearch = e.target.value.trim();
  renderVocab();
});

$$('#vocabFilters .pill').forEach(pill => {
  pill.addEventListener('click', () => {
    $$('#vocabFilters .pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    state.vocabFilter = pill.dataset.filter;
    renderVocab();
  });
});

renderVocab();

/* ══════════════════════════════════════
   PROGRESS DASHBOARD
══════════════════════════════════════ */
function updateProgress() {
  animateNumber($('#statAnswers'), state.interviewAnswers.length);
  animateNumber($('#statNotes'), state.speakingNotes.length);

  // Streak: check if user has saved something today
  const today = new Date().toDateString();
  const streak = LS.get('ph_streak', { count: 0, lastDate: '' });
  const allActivity = [...state.interviewAnswers.map(a => a.ts), ...state.speakingNotes.map(n => n.ts)];
  const activityToday = allActivity.some(ts => new Date(ts).toDateString() === today);

  if (activityToday && streak.lastDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    streak.count = streak.lastDate === yesterday ? streak.count + 1 : 1;
    streak.lastDate = today;
    LS.set('ph_streak', streak);
  }

  animateNumber($('#statStreak'), streak.count);

  // Session time
  const mins = Math.floor((Date.now() - state.sessionStart) / 60000);
  $('#statSession').textContent = `${mins} min`;
}

function renderActivity() {
  const feed = $('#activityFeed');
  if (!state.activity.length) {
    feed.innerHTML = `<p class="empty-state">No activity yet — start practicing!</p>`;
    return;
  }
  feed.innerHTML = state.activity.slice(0, 10).map(a =>
    `<div class="activity-item">
       <span class="activity-icon">${a.icon}</span>
       <span class="activity-text">${escHtml(a.text)}</span>
       <span class="activity-time">${a.time}</span>
     </div>`
  ).join('');
}

updateProgress();
renderActivity();

// Update session timer every minute
setInterval(() => {
  const mins = Math.floor((Date.now() - state.sessionStart) / 60000);
  $('#statSession').textContent = `${mins} min`;
}, 60000);

/* ══════════════════════════════════════
   GLOBAL DELETE HANDLER (event delegation)
══════════════════════════════════════ */
document.addEventListener('click', e => {
  const btn = e.target.closest('.item-delete');
  if (!btn) return;
  const type = btn.dataset.type;
  const idx  = parseInt(btn.dataset.idx);

  if (type === 'answer') {
    state.interviewAnswers.splice(idx, 1);
    LS.set('ph_answers', state.interviewAnswers);
    renderSavedAnswers();
    updateProgress();
    showToast('🗑 Answer removed.');
  } else if (type === 'note') {
    state.speakingNotes.splice(idx, 1);
    LS.set('ph_speaking', state.speakingNotes);
    renderSpeakingNotes();
    updateProgress();
    showToast('🗑 Note removed.');
  }
});

/* ══════════════════════════════════════
   RESET ALL DATA
══════════════════════════════════════ */
$('#resetAllBtn').addEventListener('click', () => {
  $('#confirmModal').classList.remove('hidden');
});

$('#cancelReset').addEventListener('click', () => {
  $('#confirmModal').classList.add('hidden');
});

$('#confirmReset').addEventListener('click', () => {
  state.interviewAnswers = [];
  state.speakingNotes    = [];
  state.activity         = [];

  ['ph_answers', 'ph_speaking', 'ph_activity', 'ph_streak'].forEach(k => LS.remove(k));

  renderSavedAnswers();
  renderSpeakingNotes();
  renderActivity();
  updateProgress();
  $('#confirmModal').classList.add('hidden');
  showToast('✅ All data has been reset.');
});

// Close modal on overlay click
$('#confirmModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) $('#confirmModal').classList.add('hidden');
});

/* ══════════════════════════════════════
   HELPERS
══════════════════════════════════════ */
function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

/* ══════════════════════════════════════
   KEYBOARD SHORTCUTS
══════════════════════════════════════ */
document.addEventListener('keydown', e => {
  // Ctrl/Cmd + S → save answer (if in textarea)
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    if (document.activeElement === $('#answerInput')) {
      e.preventDefault();
      $('#saveAnswerBtn').click();
    }
    if (document.activeElement === $('#speakingNotes')) {
      e.preventDefault();
      $('#saveSpeakingBtn').click();
    }
  }

  // T → toggle theme
  if (e.key === 't' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'TEXTAREA' && document.activeElement.tagName !== 'INPUT') {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }
});

/* ══════════════════════════════════════
   INIT LOG
══════════════════════════════════════ */
console.log('%c🎯 PracticeHub loaded!', 'color:#00e5a0;font-size:1.1rem;font-weight:700;');
console.log('Shortcuts: Ctrl+S to save · T to toggle theme');
