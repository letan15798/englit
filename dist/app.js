import { lessons, cards, branchPrompts, sampleTexts, voicePreview } from './lessons.mjs';
import { readStudy, recordActivity, dailyCount, streak, studyCardId, saveCard, dueCards, gradeCard } from './study.mjs';
import { coursePhases, courseLessons } from './course.mjs';
import { babyLessons, babyGroups, babyVoiceTexts, babyColors, babyItems, babySongs, babyBody } from './baby.mjs';
const stages = ['Từ vựng cốt lõi', 'Mẫu câu tự nhiên', 'Giao tiếp cơ bản', 'Giao tiếp chuyên sâu'];
const stageHints = ['Nghe & luyện phát âm từ', 'Nhại giọng (Shadowing)', 'Hội thoại bám sát mẫu câu', 'Mở rộng & góp ý câu trả lời'];
const topics = document.querySelector('#topics');
const panel = document.querySelector('#lesson');
const progress = document.querySelector('#progress');
let stage = 0;
let turn = 0;
let version = 0;
let recordingRequest = 0;
let stopRecording;
const recordingClips = new Set();
const voiceSamples = new Map();
const voiceChoice = document.querySelector('#voice-choice');
const voiceStatus = document.querySelector('#voice-status');
const voiceNotice = document.querySelector('#voice-notice');
let selectedVoice = '';
let voiceChoices = [];
try { selectedVoice = localStorage.getItem('englit-voice') || ''; } catch {}
let playingSample;
let voiceVersion = 0;
let autoRead = true;
let configured = false;
let followUp = '';
let customLesson;
const rateControl = document.querySelector('#rate');
let completed = new Set();
const study = readStudy(localStorage);
let studyView = 'learn';
let reviewQueue = [];
let reviewTotal = 0;
try {
  const saved = JSON.parse(localStorage.getItem('englit-progress') || '[]');
  if (Array.isArray(saved)) completed = new Set(saved.filter(key => typeof key === 'string' && !/^(1|2):/.test(key)));
} catch {}

function add(parent, tag, content) {
  const node = document.createElement(tag);
  node.textContent = content;
  parent.append(node);
  return node;
}

async function api(path, data) {
  const options = data === undefined ? {} : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  };
  const response = await fetch('/api/' + path, options).catch(() => {
    throw new Error('Mất kết nối với máy chủ Englit. Hãy mở lại trang rồi thử lại.');
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    throw Object.assign(new Error(result?.error || 'Hãy mở app qua máy chủ Englit trên máy tính.'), { status: response.status });
  }
  return result;
}

function restart() {
  followUp = '';
  turn = 0;
  render();
}

function persistStudy() {
  try { localStorage.setItem('englit-study-v1', JSON.stringify(study)); } catch {}
}

function lessonId(value) {
  if (String(value) === '1') return 'requirements';
  if (String(value) === '2') return 'airport';
  return String(value);
}

function completedStages(topic) {
  return stages.map((_, index) => completed.has(lessonId(topic) + ':' + index));
}

function nextLesson() {
  const recent = study.recent?.topic;
  if (topicOrder.includes(recent)) {
    const available = completedStages(recent).indexOf(false);
    if (available >= 0) return { topic: recent, stage: available };
  }
  for (const topic of topicOrder) {
    const available = completedStages(topic).indexOf(false);
    if (available >= 0) return { topic, stage: available };
  }
  return { topic: recent ?? 0, stage: 0 };
}

function dashboard() {
  const suggestion = nextLesson();
  const count = dailyCount(study);
  document.querySelector('#today-title').textContent = topicLabels[suggestion.topic];
  document.querySelector('#today-description').textContent = 'Luyện tiếp cấp ' + (suggestion.stage + 1) + ' · ' + stages[suggestion.stage];
  document.querySelector('#today-count').textContent = count + '/' + study.goal;
  const meter = document.querySelector('#daily-meter');
  meter.max = study.goal;
  meter.value = Math.min(count, study.goal);
  document.querySelector('#today-streak').textContent = String(streak(study));
  document.querySelector('#today-due').textContent = String(dueCards(study).length);
}

function openView(view) {
  studyView = view;
  const learning = view === 'learn';
  if (!learning) clearLesson();
  for (const node of [topicPanel, stageNav, panel, progress]) node.hidden = !learning;
  reviewPanel.hidden = view !== 'review';
  progressPanel.hidden = view !== 'progress';
  roadmapPanel.hidden = view !== 'roadmap';
  babyPanel.hidden = view !== 'baby';
  lecturesPanel.hidden = view !== 'lectures';
  communicationPanel.hidden = view !== 'communication';
  setLecturePlaylistOpen(view === 'lectures');
  setCommunicationPlaylistOpen(view === 'communication');
  dashboardPanel.hidden = view === 'lectures' || view === 'communication' || view === 'roadmap' || view === 'baby';
  for (const tab of views) tab.control.setAttribute('aria-pressed', String(tab.name === view));
  if (learning) render();
  if (view === 'review') {
    reviewQueue = [];
    reviewTotal = 0;
    renderReview();
  }
  if (view === 'roadmap') renderRoadmap();
  if (view === 'baby') renderBaby();
  if (view === 'progress') renderProgress();
  dashboard();
}

function updateCourseProgress() {
  const done = topicOrder.reduce((total, topic) => total + completedStages(topic).filter(Boolean).length, 0);
  progress.textContent = 'Đã hoàn thành ' + done + '/' + lessons.length * stages.length + ' phần có sẵn trên thiết bị này.';
}

function renderBaby() {
  babyPanel.replaceChildren();
  add(babyPanel, 'h2', '👶 Nói với bé');
  const layout = add(babyPanel, 'div', '');
  layout.className = 'baby-layout';
  const menu = add(layout, 'nav', '');
  menu.className = 'baby-menu';
  const detail = add(layout, 'div', '');
  detail.className = 'baby-detail';

  const menuItems = [];
  let currentGroup = '';
  for (const lesson of babyLessons) {
    if (lesson.group !== currentGroup) {
      currentGroup = lesson.group;
      add(menu, 'div', currentGroup).className = 'baby-menu-group';
    }
    const btn = add(menu, 'button', '📝 ' + lesson.title);
    btn.type = 'button';
    btn.className = 'baby-menu-item';
    menuItems.push(btn);
    btn.onclick = () => { menuItems.forEach(b => b.classList.remove('active')); btn.classList.add('active'); showLesson(lesson); };
  }
  add(menu, 'div', 'Từ vựng cho bé').className = 'baby-menu-group';
  const colorBtn = add(menu, 'button', '🎨 Màu sắc');
  colorBtn.type = 'button'; colorBtn.className = 'baby-menu-item';
  menuItems.push(colorBtn);
  colorBtn.onclick = () => { menuItems.forEach(b => b.classList.remove('active')); colorBtn.classList.add('active'); showColors(); };
  const itemBtn = add(menu, 'button', '🏠 Vật dụng trong nhà');
  itemBtn.type = 'button'; itemBtn.className = 'baby-menu-item';
  menuItems.push(itemBtn);
  itemBtn.onclick = () => { menuItems.forEach(b => b.classList.remove('active')); itemBtn.classList.add('active'); showItems(); };
  const bodyBtn = add(menu, 'button', '🧒 Bộ phận cơ thể');
  bodyBtn.type = 'button'; bodyBtn.className = 'baby-menu-item';
  menuItems.push(bodyBtn);
  bodyBtn.onclick = () => { menuItems.forEach(b => b.classList.remove('active')); bodyBtn.classList.add('active'); showItems('body'); };
  const songBtn = add(menu, 'button', '🎵 Bài hát thiếu nhi');
  songBtn.type = 'button'; songBtn.className = 'baby-menu-item';
  menuItems.push(songBtn);
  songBtn.onclick = () => { menuItems.forEach(b => b.classList.remove('active')); songBtn.classList.add('active'); showSongs(); };

  function showLesson(lesson) {
    detail.replaceChildren();
    add(detail, 'h3', lesson.title);
    add(detail, 'p', '🗝 ' + lesson.chunk + ' — ' + lesson.meaning).style.fontWeight = '600';
    const autoBtn = add(detail, 'button', '▶ Đọc lần lượt');
    autoBtn.type = 'button'; autoBtn.className = 'baby-quiz-btn';
    const phrases = add(detail, 'div', '');
    phrases.className = 'baby-phrases';
    const rows = [];
    let autoRun = 0;
    const stopAuto = () => { autoRun++; autoBtn.textContent = '▶ Đọc lần lượt'; rows.forEach(r => r.classList.remove('baby-reading')); };
    autoBtn.onclick = async () => {
      if (autoBtn.textContent.startsWith('⏹')) return stopAuto();
      const run = ++autoRun;
      autoBtn.textContent = '⏹ Dừng đọc';
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const busy = () => (playingSample && !playingSample.paused && !playingSample.ended) || window.speechSynthesis?.speaking;
      for (let i = 0; i < rows.length; i++) {
        if (run !== autoRun || !autoBtn.isConnected) return;
        rows.forEach(r => r.classList.remove('baby-reading'));
        rows[i].classList.add('baby-reading');
        rows[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        speak(lesson.phrases[i][0]);
        await wait(400);
        while (busy() && run === autoRun) await wait(200);
        if (i < rows.length - 1) await wait(5000);
      }
      if (run === autoRun) stopAuto();
    };
    for (const [en, ipa, vi] of lesson.phrases) {
      const row = add(phrases, 'div', '');
      rows.push(row);
      row.className = 'baby-phrase';
      const left = add(row, 'div', '');
      left.className = 'baby-left';
      const topLine = add(left, 'span', '');
      topLine.className = 'baby-en-line';
      const eng = add(topLine, 'span', en);
      eng.lang = 'en'; eng.className = 'baby-en';
      const listenBtn = add(topLine, 'button', '🔊');
      listenBtn.className = 'baby-listen';
      add(left, 'span', ipa).className = 'baby-ipa';
      add(row, 'span', vi).className = 'baby-vi';
      row.classList.add('baby-tap'); row.onclick = () => speak(en);
    }
    const scene = add(detail, 'details', '');
    add(scene, 'summary', '🎬 Xem tình huống ba-con');
    for (const [speaker, en, vi] of lesson.scene) {
      const line = add(scene, 'div', '');
      line.className = 'baby-scene-line';
      add(line, 'strong', speaker === 'Ba' ? '👨 Ba: ' : speaker === 'Mẹ' ? '👩 Mẹ: ' : '👧 Bé: ');
      const eng = add(line, 'span', en);
      eng.lang = 'en';
      const sbtn = add(line, 'button', '🔊');
      sbtn.className = 'baby-listen';
      line.classList.add('baby-tap'); line.onclick = () => speak(en);
      add(scene, 'p', vi).className = 'baby-vi';
    }
  }

  function showColors() {
    detail.replaceChildren();
    add(detail, 'h3', '🎨 Màu sắc — Colors');
    add(detail, 'p', 'Chạm vào từng màu để nghe phát âm.');
    const quizBtn = add(detail, 'button', '🧩 Bé tìm màu');
    quizBtn.type = 'button'; quizBtn.className = 'baby-quiz-btn';
    quizBtn.onclick = () => startQuiz(babyColors, 'color');
    const grid = add(detail, 'div', '');
    grid.className = 'baby-color-grid';
    for (const c of babyColors) {
      const card = add(grid, 'div', '');
      card.className = 'baby-color-card';
      card.onclick = () => speak(c.en);
      const swatch = add(card, 'div', '');
      swatch.className = 'baby-color-swatch';
      swatch.style.background = c.hex;
      if (c.en === 'White' || c.en === 'Beige') swatch.style.border = '1px solid #cbd5e0';
      add(swatch, 'span', c.emoji).style.fontSize = '1.5rem';
      add(card, 'strong', c.en).className = 'baby-en';
      add(card, 'span', c.ipa).className = 'baby-ipa';
      add(card, 'span', c.vi).className = 'baby-vi';
    }
  }

  function showItems(type = 'item') {
    const body = type === 'body';
    const list = body ? babyBody : babyItems;
    detail.replaceChildren();
    add(detail, 'h3', body ? '🧒 Bộ phận cơ thể — Body Parts' : '🏠 Vật dụng trong nhà — Household Items');
    add(detail, 'p', body ? 'Chạm vào từng bộ phận để nghe phát âm.' : 'Chạm vào từng vật dụng để nghe phát âm.');
    const quizBtn = add(detail, 'button', body ? '🧩 Bé chỉ bộ phận' : '🧩 Bé tìm vật dụng');
    quizBtn.type = 'button'; quizBtn.className = 'baby-quiz-btn';
    quizBtn.onclick = () => startQuiz(list, type);
    const grid = add(detail, 'div', '');
    grid.className = 'baby-color-grid';
    for (const item of list) {
      const card = add(grid, 'div', '');
      card.className = 'baby-color-card';
      card.onclick = () => speak(item.en);
      const swatch = add(card, 'div', '');
      swatch.className = 'baby-item-swatch';
      add(swatch, 'span', item.emoji).style.fontSize = '2rem';
      add(card, 'strong', item.en).className = 'baby-en';
      add(card, 'span', item.ipa).className = 'baby-ipa';
      add(card, 'span', item.vi).className = 'baby-vi';
    }
  }

  function showSongs() {
    detail.replaceChildren();
    add(detail, 'h3', '🎵 Bài hát thiếu nhi — Nursery Rhymes');
    add(detail, 'p', 'Những bài hát tiếng Anh bé yêu thích. Chạm vào từng dòng để nghe.');
    for (const song of babySongs) {
      const card = add(detail, 'div', '');
      card.className = 'baby-song-card';
      const header = add(card, 'div', '');
      header.className = 'baby-song-header';
      add(header, 'span', song.emoji).style.fontSize = '1.5rem';
      add(header, 'h4', song.title);
      const lyrics = add(card, 'div', '');
      lyrics.className = 'baby-song-lyrics';
      for (const [en, ipa, vi] of song.lines) {
        const line = add(lyrics, 'div', '');
        line.className = 'baby-song-line';
        line.onclick = () => speak(en);
        const left = add(line, 'div', '');
        left.className = 'baby-left';
        const topLine = add(left, 'span', '');
        topLine.className = 'baby-en-line';
        add(topLine, 'span', en).className = 'baby-en';
        const btn = add(topLine, 'button', '🔊');
        btn.className = 'baby-listen';
        btn.onclick = (e) => { e.stopPropagation(); speak(en); };
        add(left, 'span', ipa).className = 'baby-ipa';
        add(line, 'span', vi).className = 'baby-vi';
      }
    }
  }

  function startQuiz(items, type) {
    detail.replaceChildren();
    const title = type === 'color' ? '🧩 Bé tìm màu' : type === 'body' ? '🧩 Bé chỉ bộ phận' : '🧩 Bé tìm vật dụng';
    add(detail, 'h3', title);
    const prompt = add(detail, 'div', '');
    prompt.className = 'baby-quiz-prompt';
    const grid = add(detail, 'div', '');
    grid.className = 'baby-quiz-grid';
    const backBtn = add(detail, 'button', '← Quay lại');
    backBtn.type = 'button'; backBtn.className = 'baby-quiz-btn';
    backBtn.onclick = () => type === 'color' ? showColors() : showItems(type);
    let score = 0, total = 0;
    const scoreEl = add(detail, 'p', '');
    scoreEl.className = 'baby-quiz-score';

    function pickRound() {
      const shuffled = [...items].sort(() => Math.random() - 0.5);
      const choices = shuffled.slice(0, Math.min(6, items.length));
      const answer = choices[Math.floor(Math.random() * choices.length)];
      prompt.textContent = '';
      add(prompt, 'span', answer.vi + ' đâu? ').style.fontSize = '1.3rem';
      add(prompt, 'span', '(' + answer.en + ')').className = 'baby-quiz-hint';
      speakInBrowser('Where is ' + answer.en + '?', 0.9);
      grid.replaceChildren();
      for (const c of choices) {
        const card = add(grid, 'div', '');
        card.className = 'baby-quiz-card';
        if (type === 'color') {
          const swatch = add(card, 'div', '');
          swatch.className = 'baby-color-swatch';
          swatch.style.background = c.hex;
          if (c.en === 'White' || c.en === 'Beige') swatch.style.border = '1px solid #cbd5e0';
          add(swatch, 'span', c.emoji).style.fontSize = '1.5rem';
        } else {
          const swatch = add(card, 'div', '');
          swatch.className = 'baby-item-swatch';
          add(swatch, 'span', c.emoji).style.fontSize = '2rem';
        }
        card.onclick = () => {
          total++;
          if (c.en === answer.en) {
            score++;
            card.classList.add('quiz-correct');
            scoreEl.textContent = '⭐ ' + score + '/' + total;
            setTimeout(pickRound, 1000);
          } else {
            card.classList.add('quiz-wrong');
            scoreEl.textContent = '⭐ ' + score + '/' + total;
            setTimeout(() => card.classList.remove('quiz-wrong'), 600);
          }
        };
      }
    }
    pickRound();
  }

  menuItems[0].click();
}

function renderRoadmap() {
  roadmapPanel.replaceChildren();
  add(roadmapPanel, 'h2', 'Lộ trình nghe nói');
  add(roadmapPanel, 'p', 'Từ câu ngắn quen thuộc đến cảnh phim có phụ đề tiếng Anh. Mỗi bài có hội thoại, câu hỏi nghe hiểu và luyện nói có gợi ý.');
  let roadmapProgress;
  try { roadmapProgress = JSON.parse(localStorage.getItem('englit-roadmap') || '{}'); } catch { roadmapProgress = {}; }
  for (let pi = 0; pi < coursePhases.length; pi++) {
    const phase = coursePhases[pi];
    const section = add(roadmapPanel, 'div', '');
    section.className = 'roadmap-phase';
    const phaseHead = add(section, 'h3', 'Giai đoạn ' + (pi + 1) + ': ' + phase.title);
    add(section, 'p', phase.detail);
    add(section, 'p', '🎯 ' + phase.checkpoint).style.fontWeight = '600';
    const list = add(section, 'ul', '');
    list.className = 'lesson-cards';
    for (const unit of phase.lessons) {
      const done = roadmapProgress[unit.id];
      const item = add(list, 'li', '');
      const title = add(item, 'h3', unit.title);
      if (done) title.textContent += ' ✓';
      add(item, 'p', unit.chunk + ' — ' + unit.meaning);
      const lines = add(item, 'details', '');
      const summary = add(lines, 'summary', 'Xem hội thoại');
      for (const [speaker, en, vi] of unit.lines) {
        const line = add(lines, 'p', '');
        add(line, 'strong', speaker + ': ');
        const eng = add(line, 'span', en);
        eng.lang = 'en';
        add(lines, 'p', vi).style.color = '#6b7a99';
      }
      add(item, 'p', '❓ ' + unit.question);
      const choices = add(item, 'div', '');
      choices.className = 'row';
      for (let ci = 0; ci < unit.choices.length; ci++) {
        const choiceBtn = button(choices, unit.choices[ci], () => {
          if (ci === unit.answer) {
            choiceBtn.style.background = '#d4edda';
            roadmapProgress[unit.id] = true;
            try { localStorage.setItem('englit-roadmap', JSON.stringify(roadmapProgress)); } catch {}
            title.textContent = unit.title + ' ✓';
          } else {
            choiceBtn.style.background = '#f8d7da';
            setTimeout(() => { choiceBtn.style.background = ''; }, 1200);
          }
        });
      }
      const taskBox = add(item, 'div', '');
      taskBox.className = 'roadmap-task';
      add(taskBox, 'p', '🗣 Luyện nói: ' + unit.task[1]).style.fontWeight = '600';
      add(taskBox, 'p', 'Gợi ý: "' + unit.task[0] + '"').lang = 'en';
      add(taskBox, 'p', 'Câu mẫu: "' + unit.task[2] + '"').lang = 'en';
      if (selectedVoice || sampleTexts.has(unit.task[0])) {
        button(taskBox, '▶ Nghe câu hỏi', () => speak(unit.task[0]));
      }
    }
  }
}

function renderProgress() {
  progressPanel.replaceChildren();
  add(progressPanel, 'h2', 'Nhịp học của bạn');
  add(progressPanel, 'p', 'Một phần bài học hoặc một thẻ ôn được tính một lần mỗi ngày.');
  const label = add(progressPanel, 'label', 'Mục tiêu mỗi ngày ');
  const goal = add(label, 'select', '');
  for (const value of [1, 3, 5]) add(goal, 'option', value + ' hoạt động').value = String(value);
  goal.value = String(study.goal);
  goal.addEventListener('change', () => {
    study.goal = Number(goal.value);
    persistStudy();
    dashboard();
  });
  const week = add(progressPanel, 'div', '');
  week.className = 'activity-week';
  const format = new Intl.DateTimeFormat('vi-VN', { weekday: 'short' });
  const today = new Date();
  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const count = dailyCount(study, date);
    const item = add(week, 'div', '');
    item.className = 'activity-day';
    item.setAttribute('data-active', String(count > 0));
    add(item, 'span', format.format(date));
    add(item, 'strong', String(count));
  }
  const full = topicOrder.filter(topic => completedStages(topic).every(Boolean)).length;
  add(progressPanel, 'p', full + '/' + lessons.length + ' chủ đề đã hoàn thành đủ bốn cấp · ' + study.cards.length + ' thẻ đã lưu.');
  add(progressPanel, 'p', 'Tiến độ và lịch ôn được lưu trên trình duyệt này.');
}

function renderReview() {
  reviewPanel.replaceChildren();
  add(reviewPanel, 'h2', 'Ôn tập của bạn');
  const current = reviewQueue[0];
  if (current) {
    add(reviewPanel, 'p', 'Thẻ ' + (reviewTotal - reviewQueue.length + 1) + '/' + reviewTotal + ' · Nhớ cụm tiếng Anh tương ứng trước khi lật.');
    const card = add(reviewPanel, 'div', '');
    card.className = 'review-card';
    add(card, 'h3', current.meaning);
    const reveal = button(card, 'Xem đáp án', () => {
      reveal.hidden = true;
      answer.hidden = false;
    });
    const answer = add(card, 'div', '');
    answer.hidden = true;
    add(answer, 'h3', current.term).lang = 'en';
    if (current.ipa) add(answer, 'p', current.ipa);
    if (current.example) add(answer, 'p', current.example).lang = 'en';
    preloadVoice(current.term);
    button(answer, 'Nghe mẫu', () => speak(current.term));
    const actions = add(answer, 'div', '');
    actions.className = 'row';
    for (const [grade, text] of [['again', 'Quên'], ['hard', 'Hơi khó'], ['good', 'Nhớ rồi']]) {
      button(actions, text, () => {
        if (reviewQueue[0] !== current) return;
        gradeCard(current, grade);
        recordActivity(study, 'review:' + current.id);
        persistStudy();
        reviewQueue.shift();
        clearVoiceSamples();
        dashboard();
        renderReview();
      });
    }
    return;
  }
  const due = dueCards(study);
  if (reviewTotal) add(reviewPanel, 'p', 'Đã ôn ' + reviewTotal + ' thẻ. Lịch ôn tiếp theo đã được cập nhật.');
  if (!study.cards.length) {
    add(reviewPanel, 'p', 'Bấm Lưu ôn trên một thẻ từ vựng hoặc mẫu câu để tạo bộ ôn của riêng bạn.');
    button(reviewPanel, 'Về bài học', () => openView('learn'));
    return;
  }
  add(reviewPanel, 'p', due.length + ' thẻ đến hạn · ' + study.cards.length + ' thẻ đã lưu.');
  if (due.length) button(reviewPanel, 'Bắt đầu ôn đến hạn', () => {
    reviewQueue = due;
    reviewTotal = due.length;
    renderReview();
  }).className = 'primary';
  const list = add(reviewPanel, 'ul', '');
  list.className = 'saved-list';
  for (const card of study.cards) {
    const item = add(list, 'li', card.term + ' — ' + card.meaning);
    button(item, 'Bỏ lưu', () => {
      study.cards = study.cards.filter(saved => saved.id !== card.id);
      persistStudy();
      dashboard();
      renderReview();
    }).setAttribute('aria-label', 'Bỏ lưu ' + card.term);
  }
}

function stopVoice() {
  voiceVersion++;
  playingSample?.pause();
  playingSample = undefined;
  window.speechSynthesis?.cancel();
}

function prepareAudio(text) {
  if (!window.Audio || (!selectedVoice && !sampleTexts.has(text))) return;
  if (voiceSamples.get(text)?.error) voiceSamples.delete(text);
  if (!voiceSamples.has(text)) {
    const audio = new window.Audio();
    audio.preload = 'auto';
    audio.src = '/voice?' + new URLSearchParams({ text, voice: selectedVoice });
    voiceSamples.set(text, audio);
  }
  return voiceSamples.get(text);
}

function preloadVoice(text) {
  if (sampleTexts.has(text)) prepareAudio(text);
}

function clearVoiceSamples() {
  stopVoice();
  for (const audio of voiceSamples.values()) {
    audio.removeAttribute('src');
    audio.load();
  }
  voiceSamples.clear();
}

function selectVoice(id) {
  if (id === selectedVoice) return;
  const cachedTexts = [...voiceSamples.keys()];
  clearVoiceSamples();
  selectedVoice = id;
  for (const text of cachedTexts) preloadVoice(text);
  preloadVoice(voicePreview);
}

async function loadVoiceChoices() {
  try {
    const result = await api('voices');
    voiceChoices = result.voices;
    if (!voiceChoices.length) throw new Error('No installed voices');
    const preferred = voiceChoices.some(voice => voice.id === selectedVoice) ? selectedVoice : result.defaultId;
    voiceChoice.replaceChildren();
    for (const voice of voiceChoices) {
      const gender = { Male: 'Nam', Female: 'Nữ' }[voice.gender];
      add(voiceChoice, 'option', [voice.name, gender, voice.language].filter(Boolean).join(' · ')).value = voice.id;
    }
    voiceChoice.value = preferred;
    selectVoice(preferred);
    voiceStatus.textContent = voiceChoices.length + ' giọng từ máy chạy Englit.';
  } catch {
    voiceChoices = [];
    selectVoice('');
    voiceStatus.textContent = 'Chưa tải được danh sách giọng trên máy chủ.';
  }
}

function speakInBrowser(text, rate) {
  const speech = window.speechSynthesis;
  if (!speech) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  const localVoice = speech.getVoices().find(voice => voice.localService && voice.lang === 'en-US');
  if (localVoice) utterance.voice = localVoice;
  speech.speak(utterance);
}

function speak(text, rate = Number(rateControl.value)) {
  stopVoice();
  voiceNotice.hidden = true;
  const current = voiceVersion;
  const sample = prepareAudio(text);
  if (!sample && !selectedVoice) return speakInBrowser(text, rate);
  if (!sample) {
    voiceNotice.textContent = 'Trình duyệt chưa phát được giọng đã chọn.';
    voiceNotice.hidden = false;
    return;
  }
  playingSample = sample;
  sample.currentTime = 0;
  sample.playbackRate = rate;
  sample.play().catch(() => {
    if (voiceVersion !== current) return;
    if (!selectedVoice) speakInBrowser(text, rate);
    else {
      const status = document.querySelector('#preferences').open ? voiceStatus : voiceNotice;
      status.textContent = 'Chưa phát được giọng đã chọn. Hãy bấm nghe lại.';
      status.hidden = false;
    }
  });
}

function button(parent, label, action) {
  const control = add(parent, 'button', label);
  control.type = 'button';
  control.addEventListener('click', action);
  return control;
}

function save() {
  const key = lessonId(topics.value) + ':' + stage;
  completed.add(key);
  recordActivity(study, 'lesson:' + key);
  persistStudy();
  dashboard();
  try { localStorage.setItem('englit-progress', JSON.stringify([...completed])); } catch {}
  updateCourseProgress();
}

function normalize(text) {
  return text.toLowerCase().replace(/i['’]d/g, 'i would').replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, ' ');
}

function recordingControls(parent, status, onTranscript, readDraft, recordActions = parent) {
  let url;
  let stop;
  let take = 0;
  const audio = add(parent, 'audio', '');
  audio.controls = true;
  audio.hidden = true;
  let clip;
  const transcribe = button(parent, 'Thử chép lời lại', () => transcribeClip());
  transcribe.hidden = true;
  async function transcribeClip() {
    if (!clip || transcribe.disabled) return;
    const current = version;
    const currentTake = take;
    const previousDraft = readDraft?.();
    const isCurrent = () => current === version && currentTake === take;
    transcribe.hidden = true;
    transcribe.disabled = true;
    status.textContent = 'Đang chép lời…';
    try {
      const response = await fetch('/api/transcribe', {
        method: 'POST', headers: { 'Content-Type': clip.type }, body: clip
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      if (!isCurrent()) return;
      status.textContent = result.text ? 'Máy nghe: ' + result.text : 'Chưa nhận ra lời nói.';
      if (result.text) onTranscript(result.text, previousDraft);
      else transcribe.hidden = false;
    } catch (error) {
      if (isCurrent()) {
        status.textContent = error.message || 'Chưa chép được lời.';
        transcribe.hidden = false;
      }
    } finally {
      if (isCurrent()) transcribe.disabled = false;
    }
  }
  const record = button(recordActions, 'Thu âm', async () => {
    if (stop) { stop(); return; }
    if (!isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      status.textContent = 'Hãy mở Englit qua HTTPS có chứng chỉ tin cậy hoặc localhost để bật micro.';
      return;
    }
    if (!window.MediaRecorder) { status.textContent = 'Trình duyệt chưa hỗ trợ thu âm.'; return; }
    const current = version;
    const request = ++recordingRequest;
    record.disabled = true;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (version !== current || request !== recordingRequest) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      stopRecording?.();
      stopVoice();
      const currentTake = ++take;
      const recorder = new MediaRecorder(stream);
      const parts = [];
      recorder.ondataavailable = event => { if (event.data.size) parts.push(event.data); };
      recorder.onstop = () => {
        if (version !== current || currentTake !== take) return;
        clip = new Blob(parts, { type: recorder.mimeType || parts[0]?.type });
        if (!clip.size) { status.textContent = 'Bản ghi trống. Hãy thử lại.'; return; }
        url = URL.createObjectURL(clip);
        recordingClips.add(url);
        audio.src = url;
        audio.hidden = false;
        transcribe.disabled = false;
        transcribeClip();
      };
      const timer = setTimeout(() => stop?.(), 30000);
      stop = function endRecording() {
        clearTimeout(timer);
        if (stopRecording === endRecording) stopRecording = undefined;
        stop = undefined;
        try {
          if (recorder.state !== 'inactive') recorder.stop();
        } finally {
          stream.getTracks().forEach(track => track.stop());
          record.textContent = 'Thu âm';
        }
      };
      recorder.onerror = () => {
        if (version !== current || currentTake !== take) return;
        take++;
        stop?.();
        status.textContent = 'Trình duyệt gặp lỗi khi ghi âm. Bạn có thể thử lại.';
      };
      stopRecording = stop;
      if (url) {
        URL.revokeObjectURL(url);
        recordingClips.delete(url);
        url = undefined;
      }
      audio.hidden = true;
      transcribe.hidden = true;
      clip = undefined;
      recorder.start();
      record.textContent = 'Dừng thu';
      status.textContent = 'Đang thu âm, tối đa 30 giây…';
    } catch (error) {
      if (stop) stop();
      else stream?.getTracks().forEach(track => track.stop());
      if (version === current && request === recordingRequest) {
        status.textContent = error.name === 'NotAllowedError' ? 'Hãy cho phép micro trong trình duyệt.' : 'Không mở được micro.';
      }
    } finally { record.disabled = false; }
  });
}

function correction(text) {
  const endings = { wants: 'want', likes: 'like', needs: 'need', goes: 'go', works: 'work', has: 'have', does: 'do' };
  const rules = [
    [/^I am agree(?=$|[.!]|\s+(?:with|that)\b)/i, 'I agree'],
    [/^((?:he|she|it)\s+)(go|want|like|need)(?=$|[.!]|\s)/i, (_, subject, verb) => subject + (verb.toLowerCase() === 'go' ? 'goes' : verb.toLowerCase() + 's')],
    [/^((?:I|you|we|they)\s+)(wants|likes|needs|goes|works|has|does)\b/i, (_, subject, verb) => subject + endings[verb.toLowerCase()]],
    [/^I have went\b/i, 'I have gone'],
    [/^(yesterday,?\s+I\s+)go\b/i, '$1went']
  ];
  if (text.endsWith('?')) return text;
  return rules.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), text);
}

function clearLesson() {
  version++;
  stopRecording?.();
  for (const url of recordingClips) URL.revokeObjectURL(url);
  recordingClips.clear();
  clearVoiceSamples();
  panel.replaceChildren();
}

function render() {
  if (studyView !== 'learn') return;
  clearLesson();
  topicButtons.forEach((control, index) => control.setAttribute('aria-pressed', topicOrder[index] === Number(topics.value)));
  tabButtons.forEach((control, index) => control.setAttribute('aria-pressed', index === stage));
  const custom = topics.value === 'custom' ? customLesson : null;
  const [, , lines, discussion] = custom
    ? [custom.topic, null, custom.lines, custom.discussion]
    : lessons[Number(topics.value)];
  const activeTopic = topics.selectedOptions[0].textContent;
  if (!custom) {
    study.recent = { topic: Number(topics.value), stage };
    persistStudy();
  }
  const done = custom ? [] : completedStages(Number(topics.value));
  stageMarks.forEach((mark, index) => { mark.hidden = !done[index]; });
  dashboard();
  document.querySelector('#current-topic').textContent = 'Đang học: ' + topics.selectedOptions[0].textContent;
  const intro = add(panel, 'div', '');
  intro.className = 'lesson-intro';
  const introText = add(intro, 'div', '');
  const titles = ['Làm chủ 5 từ khóa cốt lõi', 'Luyện nhại các mẫu câu tự nhiên', 'Giao tiếp cơ bản theo mẫu', 'Giao tiếp chuyên sâu'];
  add(introText, 'h2', 'Cấp độ ' + (stage + 1) + ': ' + (stage === 0 ? 'Từ khóa cốt lõi' : titles[stage]));
  if (custom?.draft) add(introText, 'p', 'Bản luyện tiếng Anh do AI tạo. Hãy đối chiếu các câu chưa chắc với nguồn học đáng tin cậy.');
  updateCourseProgress();
  if (stage < 2) {
    const items = stage === 0 ? (custom?.words || cards[Number(topics.value)]) : lines.map(([, line, meaning]) => [line, '', meaning]);
    const list = add(panel, 'ul', '');
    list.className = 'lesson-cards';
    add(introText, 'p', 'Nghe mẫu, thu âm rồi bấm Dừng thu để xem lời chép tự động.');
    button(intro, 'Sang Cấp độ ' + (stage + 2), () => { save(); stage++; turn = 0; render(); }).className = 'primary';
    for (const [english, ipa, vietnamese, example, exampleTranslation] of items) {
      preloadVoice(english);
      if (example) preloadVoice(example);
      const item = add(list, 'li', '');
      const head = add(item, 'div', '');
      head.className = 'card-head';
      const word = add(head, 'div', '');
      add(word, 'h3', english).lang = 'en';
      if (ipa) add(word, 'span', ipa).className = 'ipa';
      const actions = add(head, 'div', '');
      actions.className = 'row';
      button(actions, '🔊', () => speak(english)).setAttribute('aria-label', 'Nghe phát âm mẫu: ' + english);
      if (vietnamese) add(item, 'p', vietnamese).lang = 'vi';
      if (example) {
        const box = add(item, 'div', '');
        box.className = 'example';
        const text = add(box, 'div', '');
        add(text, 'blockquote', '“' + example + '”').lang = 'en';
        if (exampleTranslation) {
          const translation = add(text, 'p', exampleTranslation);
          translation.className = 'example-translation';
          translation.lang = 'vi';
        }
        button(box, 'Nghe câu', () => speak(example));
      }
      const practiceActions = add(item, 'div', '');
      practiceActions.className = 'row topic-actions';
      if (vietnamese) {
        const id = studyCardId(english, vietnamese);
        const saved = () => study.cards.some(card => card.id === id);
        const toggle = button(practiceActions, '', () => {
          if (saved()) study.cards = study.cards.filter(card => card.id !== id);
          else saveCard(study, [english, ipa, vietnamese, example]);
          persistStudy();
          markState();
          dashboard();
        });
        const markState = () => {
          const isSaved = saved();
          toggle.textContent = isSaved ? 'Đã lưu ôn' : 'Lưu ôn';
          toggle.setAttribute('aria-pressed', String(isSaved));
          toggle.setAttribute('aria-label', (isSaved ? 'Bỏ lưu ' : 'Lưu ôn ') + english);
        };
        markState();
      }
      const status = add(item, 'p', '');
      status.setAttribute('aria-live', 'polite');
      const transcript = add(item, 'input', '');
      transcript.hidden = true;
      transcript.setAttribute('aria-label', 'Sửa bản chép lời');
      const compare = button(item, 'Đối chiếu văn bản', () => {
        status.textContent = normalize(transcript.value) === normalize(english)
          ? 'Văn bản khớp mẫu.' : 'Văn bản khác mẫu: ' + english;
      });
      compare.hidden = true;
      recordingControls(item, status, heard => {
        transcript.value = heard;
        transcript.hidden = compare.hidden = false;
      }, undefined, practiceActions);
    }
    add(panel, 'p', 'Chép lời cục bộ đối chiếu câu nhận dạng với mẫu. Bạn cũng có thể tự nghe lại bản thu.').className = 'speech-note';
    return;
  }
  const [question, example] = lines[turn % lines.length];
  const questions = [discussion, 'Can you give a specific example?', 'What would you do differently next time?'];
  const prompt = followUp || (stage === 2 ? question : questions[turn % questions.length]);
  preloadVoice(prompt);
  add(panel, 'p', 'Lượt ' + (turn + 1) + ' / ' + lines.length + (configured ? ' · Gia sư AI' : ' · Luyện theo kịch bản'));
  add(panel, 'h3', prompt);
  const actions = add(panel, 'div', '');
  actions.className = 'row';
  button(actions, 'Nghe câu hỏi', () => speak(prompt));
  const exampleMatchesPrompt = stage === 2 && prompt === question;
  if (exampleMatchesPrompt) {
    preloadVoice(example);
    button(actions, 'Gợi ý', () => { hint.textContent = example; speak(example); });
  }
  const hint = add(panel, 'p', '');
  const form = add(panel, 'form', '');
  form.className = 'row';
  const input = add(form, 'input', '');
  input.id = 'answer';
  input.lang = 'en';
  input.maxLength = 500;
  input.placeholder = 'Nói hoặc gõ câu tiếng Anh';
  input.setAttribute('aria-label', 'Câu trả lời tiếng Anh');
  const submit = add(form, 'button', 'Xem góp ý');
  submit.className = 'primary';
  const feedback = add(panel, 'p', '');
  feedback.id = 'feedback';
  feedback.setAttribute('aria-live', 'polite');
  recordingControls(actions, feedback, (heard, previousDraft) => {
    if (input.value !== previousDraft) {
      feedback.textContent += ' · Đã giữ câu bạn đang gõ.';
      return;
    }
    input.value = heard;
    next.hidden = true;
  }, () => input.value);
  let aiQuestion = '';
  const next = button(panel, 'Tiếp tục', () => {
    turn++;
    if (turn >= lines.length) {
      clearLesson();
      save();
      add(panel, 'h2', 'Hoàn thành buổi luyện');
      add(panel, 'p', 'Bạn đã luyện ' + lines.length + ' lượt trong chủ đề ' + activeTopic + '.');
      button(panel, stage === 2 ? 'Luyện nói mở rộng' : 'Luyện lại', () => { stage = 3; restart(); });
      button(panel, 'Xem tiến độ', () => openView('progress'));
    } else {
      followUp = aiQuestion;
      render();
      if (autoRead) speak(followUp || (stage === 2 ? lines[turn][0] : questions[turn]));
    }
  });
  next.hidden = true;
  input.addEventListener('input', () => { next.hidden = true; feedback.textContent = ''; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) { feedback.textContent = 'Hãy nói hoặc nhập câu trả lời trước.'; return; }
    const revised = correction(text);
    if (configured) {
      const currentVersion = version;
      submit.disabled = true;
      next.hidden = true;
      feedback.textContent = 'Gia sư đang xem câu trả lời…';
      try {
        const result = await api('feedback', { topic: activeTopic, question: prompt, answer: text, example: exampleMatchesPrompt ? example : '', level: stage + 1 });
        if (currentVersion !== version || input.value.trim() !== text) return;
        feedback.textContent = result.feedback + (result.corrected ? '\nCâu gợi ý: ' + result.corrected : '');
        aiQuestion = result.next;
        next.hidden = false;
      } catch (error) {
        if (currentVersion === version) feedback.textContent = error.message;
      } finally {
        submit.disabled = false;
      }
      return;
    }
    const choice = normalize(text);
    aiQuestion = '';
    if (turn === 0 && topics.value === '0') {
      if (/\b(tea|coffee|latte)\b/.test(choice)) aiQuestion = branchPrompts.drinkTemperature;
      else if (/\b(water|juice)\b/.test(choice)) aiQuestion = branchPrompts.drinkSize;
    } else if (turn === 1 && topics.value === '0' && /\b(hot|iced|small|large|medium)\b/.test(choice)) {
      aiQuestion = branchPrompts.takeaway;
    } else if (stage === 3 && turn === 0) {
      aiQuestion = /\b(because|since)\b/.test(choice)
        ? branchPrompts.example : branchPrompts.reason;
    }
    feedback.textContent = exampleMatchesPrompt
      ? (normalize(text) === normalize(example) ? 'Khớp câu mẫu.' : 'Hãy so sánh với câu mẫu: ' + example)
      : (revised !== text ? 'Gợi ý ngữ pháp: ' + revised : 'Chưa có góp ý ngữ pháp tự động cho câu này.');
    next.hidden = false;
  });
}

const topicLabels = ['Daily Coffee & Small Talk', 'System Requirements & Client', 'Travel & Airport Check-in', 'IT & BA Daily Standup', 'Job Interview & Career'];
const builtInTopicCount = topicLabels.length;
topicLabels.push(...lessons.slice(builtInTopicCount).map(([name]) => name));
const topicOrder = [3, 0, 1, 2, 4, ...topicLabels.slice(builtInTopicCount).map((_, index) => index + builtInTopicCount)];
topicLabels.forEach((name, index) => { add(topics, 'option', name).value = String(index); });
const stageNav = document.querySelector('nav');
const topicPanel = document.querySelector('#topic-panel');
const reviewPanel = document.querySelector('#study-review');
const progressPanel = document.querySelector('#study-progress');
const lecturesPanel = document.querySelector('#study-lectures');
const communicationPanel = document.querySelector('#study-communication');
const roadmapPanel = document.querySelector('#study-roadmap');
const babyPanel = document.querySelector('#study-baby');
const setLecturePlaylistOpen = setupPlaylist('lecture');
const setCommunicationPlaylistOpen = setupPlaylist('communication');

function setupPlaylist(prefix) {
  const list = document.querySelector('#' + prefix + '-list');
  const player = document.querySelector('#' + prefix + '-player');
  const title = document.querySelector('#' + prefix + '-video-title');
  const watchLink = document.querySelector('#' + prefix + '-video-link');
  let active = false;
  let selected;

  function select(link, autoplay = false) {
    selected?.removeAttribute('aria-current');
    selected = link;
    link.setAttribute('aria-current', 'true');
    title.textContent = link.firstElementChild.textContent;
    player.title = title.textContent;
    watchLink.href = link.href;
    const watchUrl = new URL(link.href);
    const embed = new URL('https://www.youtube.com/embed/' + watchUrl.searchParams.get('v'));
    embed.searchParams.set('playsinline', '1');
    embed.searchParams.set('rel', '0');
    if (autoplay) embed.searchParams.set('autoplay', '1');
    player.src = embed.href;
  }

  list.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link !== selected) select(link, true);
    title.scrollIntoView({ block: 'nearest' });
    if (!player.hidden) player.focus({ preventScroll: true });
  });

  return open => {
    if (open === active) return;
    active = open;
    if (open) select(selected || list.querySelector('a'));
    else player.removeAttribute('src');
  };
}

const dashboardPanel = document.querySelector('.today-panel');
const views = ['learn', 'review', 'progress', 'roadmap', 'baby', 'lectures', 'communication'].map(name => {
  const control = document.querySelector('#view-' + name);
  control.addEventListener('click', () => openView(name));
  return { name, control };
});
topics.value = String(topicOrder.includes(study.recent?.topic) ? study.recent.topic : topicOrder[0]);
if (Number.isInteger(study.recent?.stage) && stages[study.recent.stage]) stage = study.recent.stage;
topics.addEventListener('change', restart);
const tabButtons = stages.map((name, index) => button(stageNav, name, () => {
  stage = index; restart();
}));
const stageMarks = tabButtons.map((control, index) => {
  const top = add(control, 'div', 'Cấp độ ' + (index + 1));
  top.className = 'level-top';
  add(top, 'b', String(index + 1));
  control.prepend(top);
  add(control, 'small', stageHints[index]);
  const mark = add(control, 'span', 'Đã hoàn thành');
  mark.className = 'stage-done';
  mark.hidden = true;
  return mark;
});
const topicButtons = topicOrder.map(index => button(document.querySelector('#topic-buttons'), topicLabels[index], () => {
  topics.value = String(index);
  restart();
}));
const topicFilter = document.querySelector('#topic-filter');
const topicEmpty = add(topicPanel, 'p', 'Không tìm thấy chủ đề phù hợp.');
topicEmpty.className = 'topic-choices-empty';
topicEmpty.hidden = true;
const searchable = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
topicFilter.addEventListener('input', () => {
  const query = searchable(topicFilter.value.trim());
  topicButtons.forEach((control, index) => {
    const topic = topicOrder[index];
    control.hidden = !searchable(topicLabels[topic] + ' ' + lessons[topic][0]).includes(query);
  });
  topicEmpty.hidden = !topicButtons.every(control => control.hidden);
});
document.querySelector('#resume-lesson').addEventListener('click', () => {
  const next = nextLesson();
  topics.value = String(next.topic);
  stage = next.stage;
  followUp = '';
  turn = 0;
  openView('learn');
  panel.scrollIntoView?.({ block: 'start' });
});
const auto = document.querySelector('#auto');
auto.addEventListener('click', () => {
  autoRead = !autoRead;
  auto.textContent = '♬ Tự đọc: ' + (autoRead ? 'Bật' : 'Tắt');
});
const aiStatus = document.querySelector('#ai-status');
const tutorToggle = document.querySelector('#tutor');
const tutorNotice = document.querySelector('#tutor-notice');
function showTutorState() {
  tutorToggle.textContent = 'Gia sư AI: ' + (configured ? 'Bật' : 'Tắt');
  tutorToggle.setAttribute('aria-pressed', String(configured));
}

async function refreshAI() {
  try {
    const status = await api('status');
    configured = status.configured;
    aiStatus.textContent = (configured ? 'Gia sư ' + status.model + ' sẵn sàng.' : 'Gia sư Ollama đang tắt. Bạn vẫn có thể luyện các bài có sẵn.') +
      (status.speechReady ? ' Whisper đã sẵn sàng chép lời.' : ' Whisper chưa sẵn sàng.');
  } catch {
    configured = false;
    aiStatus.textContent = 'Hãy mở app qua máy chủ Englit nội bộ.';
  }
  showTutorState();
}
tutorToggle.addEventListener('click', async () => {
  tutorToggle.disabled = true;
  tutorNotice.hidden = false;
  const enabled = !configured;
  tutorNotice.textContent = enabled ? 'Đang khởi động gia sư trên máy tính…' : 'Đang dừng gia sư…';
  try {
    const result = await api('tutor', { enabled });
    configured = result.configured;
    showTutorState();
    tutorNotice.textContent = configured ? 'Gia sư đã bật.' : 'Đã tắt gia sư. Bạn vẫn có thể luyện bài có sẵn và chép lời.';
    render();
  } catch (error) {
    await refreshAI();
    tutorNotice.textContent = error.message;
  } finally {
    tutorToggle.disabled = false;
  }
});
document.querySelector('#settings').addEventListener('click', () => {
  document.querySelector('#preferences').showModal();
  refreshAI();
});
voiceChoice.addEventListener('change', () => {
  selectVoice(voiceChoice.value);
  try { localStorage.setItem('englit-voice', selectedVoice); } catch {}
});
document.querySelector('#voice-preview').addEventListener('click', () => speak(voicePreview));
document.querySelector('#custom-topic').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const topic = form.elements.topic.value.trim();
  const submit = form.querySelector('button');
  const status = document.querySelector('#topic-status');
  if (submit.disabled) return;
  status.hidden = false;
  if (!topic) { status.textContent = 'Nhập chủ đề bạn muốn luyện.'; return; }
  if (topic.length > 120) { status.textContent = 'Chủ đề cần dài tối đa 120 ký tự.'; return; }
  submit.disabled = true;
  const label = submit.textContent;
  submit.textContent = 'Đang tạo bài…';
  status.textContent = 'Đang tạo bài và dịch câu mẫu trên máy tính.';
  const slowNotice = setTimeout(() => {
    status.textContent = 'Gia sư vẫn đang soạn bài. Hãy giữ trang mở và chờ kết quả.';
  }, 20000);
  try {
    customLesson = { ...await api('lesson', { topic }), topic };
    let option = topics.querySelector('[value="custom"]');
    if (!option) { option = add(topics, 'option', ''); option.value = 'custom'; }
    option.textContent = topic;
    topics.value = 'custom';
    stage = 0;
    status.textContent = 'Đã tạo bài học về “' + topic + '”.';
    restart();
    if (studyView === 'learn') panel.scrollIntoView?.({ block: 'start' });
  } catch (error) {
    status.textContent = error.message;
    if (error.status === 503) void refreshAI();
  } finally {
    clearTimeout(slowNotice);
    submit.textContent = label;
    submit.disabled = false;
  }
});
const deviceStatus = document.querySelector('#device-status');
document.querySelector('#copy-link').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.origin + '/');
    deviceStatus.textContent = 'Đã sao chép ' + location.origin;
  } catch {
    deviceStatus.textContent = 'Hãy sao chép địa chỉ từ thanh địa chỉ.';
  }
});
document.querySelector('#check-mic').addEventListener('click', async event => {
  const control = event.currentTarget;
  if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
    deviceStatus.textContent = 'Hãy mở link HTTPS nội bộ với chứng chỉ đã được tin cậy.';
    return;
  }
  control.disabled = true;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(track => track.stop());
    deviceStatus.textContent = 'Trình duyệt đã truy cập được micro. Hãy thử thu và nghe lại một câu.';
  } catch (error) {
    deviceStatus.textContent = error.name === 'NotAllowedError' ? 'Hãy cho phép micro trong cài đặt trình duyệt.' : 'Không truy cập được thiết bị micro.';
  } finally {
    control.disabled = false;
  }
});
openView('baby');
loadVoiceChoices();
refreshAI().then(() => { if (configured && studyView === 'learn') render(); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(() => {});
