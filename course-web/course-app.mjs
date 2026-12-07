import { coursePhases, courseLessons } from './course.mjs';
import { saveCard, dueCards, gradeCard } from './study.mjs';

const $ = selector => document.querySelector(selector);
const view = $('#view');
const key = 'englit-course-v1';
const stepNames = ['Nghe ý chính', 'Đọc phụ đề & chép', 'Nhại & đối thoại', 'Chốt buổi học'];
const state = { done: {}, sessions: {}, cards: [], current: 'hello', voice: '', speed: 1 };
try { Object.assign(state, JSON.parse(localStorage.getItem(key) || '{}')); } catch {}
if (!courseLessons.some(lesson => lesson.id === state.current)) state.current = 'hello';
let tab = 'path';
let activeLesson = null;
let step = 0;
let revision = 0;
let audio;
let cancelPlayback;
let recordStop;
let recordingURL;
let filmURLs = [];
let tutorOn = false;
let reviewQueue = [];
const preloaded = new Map();

function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
}

function el(parent, tag, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  parent.append(node);
  return node;
}

function action(parent, title, handler, className = '') {
  const button = el(parent, 'button', title, className);
  button.type = 'button';
  button.addEventListener('click', handler);
  return button;
}

function announce(text) {
  const notice = $('#notice');
  notice.textContent = text;
  notice.hidden = !text;
}

async function api(route, data) {
  const res = await fetch('/api/' + route, data === undefined ? {} : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
  });
  const result = await res.json();
  if (!res.ok) throw new Error(result.error || 'Yêu cầu chưa được xử lý.');
  return result;
}

function voiceURL(text) {
  return '/voice?' + new URLSearchParams({ text, voice: state.voice });
}

function player(text) {
  if (!preloaded.has(text)) {
    const sample = new Audio(voiceURL(text));
    sample.preload = 'auto';
    preloaded.set(text, sample);
  }
  return preloaded.get(text);
}

function stopAudio() {
  if (audio) {
    audio.pause();
    audio.onended = audio.onerror = null;
    audio = undefined;
  }
  cancelPlayback?.();
  cancelPlayback = undefined;
}

function clearAudio() {
  stopAudio();
  for (const sample of preloaded.values()) {
    sample.removeAttribute('src');
    sample.load();
  }
  preloaded.clear();
}

async function play(lines, onLine) {
  stopAudio();
  let canceled = false;
  let release;
  const owner = () => { canceled = true; release?.(); };
  cancelPlayback = owner;
  try {
    for (const [index, text] of lines.entries()) {
      if (canceled) return;
      onLine?.(index, text);
      const sample = player(text);
      audio = sample;
      sample.currentTime = 0;
      sample.playbackRate = Number(state.speed);
      await new Promise((resolve, reject) => {
        release = resolve;
        sample.onended = resolve;
        sample.onerror = () => reject(new Error('Không tải được bản đọc.'));
        sample.play().catch(reject);
      });
    }
  } catch {
    if (!canceled) announce('Chưa phát được âm thanh. Hãy bấm nghe lại hoặc thử giọng khác.');
  } finally {
    if (cancelPlayback === owner) stopAudio();
  }
}

function cleanup() {
  revision++;
  clearAudio();
  recordStop?.();
  recordStop = undefined;
  if (recordingURL) URL.revokeObjectURL(recordingURL);
  recordingURL = undefined;
  for (const url of filmURLs) URL.revokeObjectURL(url);
  filmURLs = [];
}

function render() {
  cleanup();
  view.replaceChildren();
  view.setAttribute('aria-busy', 'false');
  for (const button of document.querySelectorAll('[data-view]')) {
    button.setAttribute('aria-pressed', String(button.dataset.view === tab));
  }
  if (tab === 'film') return filmLab();
  if (tab === 'review') return review();
  if (activeLesson) return lessonPage(activeLesson);
  return pathPage();
}

function openLesson(lesson) {
  activeLesson = lesson;
  state.current = lesson.id;
  step = Math.min(state.sessions[lesson.id]?.step || 0, 3);
  tab = 'path';
  save();
  render();
  window.scrollTo(0, 0);
}

function pathPage() {
  const next = courseLessons.find(lesson => lesson.id === state.current && !state.done[lesson.id]) ||
    courseLessons.find(lesson => !state.done[lesson.id]) || courseLessons[0];
  const count = courseLessons.filter(lesson => state.done[lesson.id]).length;
  const hero = el(view, 'section', '', 'hero');
  const copy = el(hero, 'div');
  el(copy, 'div', 'Dành cho người đã biết vài câu cơ bản', 'eyebrow');
  el(copy, 'h1', 'Nghe hiểu để nói được');
  el(copy, 'p', 'Từ hỏi đường và trò chuyện hằng ngày đến bắt lời thoại khi xem phim có phụ đề tiếng Anh. Mỗi buổi học một tình huống, một cụm từ và một lượt nói.');
  action(copy, count ? 'Học tiếp: ' + next.title : 'Bắt đầu: ' + next.title, () => openLesson(next), 'primary');
  const summary = el(hero, 'aside', '', 'hero-aside');
  el(summary, 'h2', count + '/' + courseLessons.length + ' buổi');
  const meter = el(summary, 'progress');
  meter.max = courseLessons.length;
  meter.value = count;
  meter.setAttribute('aria-label', 'Tiến độ lộ trình');
  el(summary, 'p', 'Dành khoảng 10–15 phút mỗi buổi. Ôn lại các cụm đã lưu rồi chuyển sang tình huống tiếp theo.', 'small');
  const phases = el(view, 'div', '', 'grid');
  coursePhases.forEach((phase, index) => {
    const panel = el(phases, 'section', '', 'panel phase');
    el(panel, 'div', 'Chặng ' + (index + 1), 'phase-label');
    el(panel, 'h2', phase.title);
    el(panel, 'p', phase.detail);
    const list = el(panel, 'div', '', 'lesson-rows');
    for (const lesson of phase.lessons) {
      const control = action(list, lesson.title, () => openLesson(lesson));
      const done = Boolean(state.done[lesson.id]);
      control.dataset.done = String(done);
      el(control, 'small', done ? 'Đã hoàn thành' : state.sessions[lesson.id] ? 'Đang học' : '');
    }
    el(panel, 'div', 'Mốc thực hành: ' + phase.checkpoint, 'phase-check');
  });
}

function session(lesson) {
  return state.sessions[lesson.id] ||= { step: 0, gist: false, dictation: false, answer: '' };
}

function goStep(lesson, index) {
  step = index;
  session(lesson).step = index;
  save();
  render();
}

function lessonPage(lesson) {
  const current = session(lesson);
  const header = el(view, 'header', '', 'lesson-head');
  el(header, 'h1', lesson.title);
  action(header, 'Về lộ trình', () => { activeLesson = null; render(); });
  const steps = el(view, 'div', '', 'stepper');
  stepNames.forEach((name, index) => {
    action(steps, name, () => goStep(lesson, index)).setAttribute('aria-pressed', String(index === step));
  });
  const panel = el(view, 'section', '', 'panel');
  if (step === 0) listen(panel, lesson, current);
  else if (step === 1) captions(panel, lesson, current);
  else if (step === 2) speaking(panel, lesson, current);
  else finish(panel, lesson, current);
  if (step < 3) action(panel, 'Sang bước tiếp theo', () => goStep(lesson, step + 1), 'primary');
}

function scenePlayer(panel, lesson, withCaptions) {
  const box = el(panel, 'div', '', 'scene');
  const actors = el(box, 'div', '', 'actors');
  const badges = new Map(['A', 'B'].map(role => [role, el(actors, 'span', role, 'actor')]));
  const caption = el(box, 'p', withCaptions ? 'Bấm phát để xem phụ đề theo lượt thoại.' : 'Lượt này, chỉ nghe âm thanh.', 'scene-caption');
  const controls = el(box, 'div', '', 'row scene-actions');
  const stateLine = (index, text) => {
    const [role] = lesson.lines[index];
    for (const [speaker, badge] of badges) badge.dataset.speaking = String(role === speaker);
    caption.textContent = withCaptions ? role + ': ' + text : 'Đang nghe lượt ' + (index + 1) + '/' + lesson.lines.length;
  };
  action(controls, 'Phát cả đoạn', async () => {
    const current = revision;
    await play(lesson.lines.map(line => line[1]), stateLine);
    if (current === revision) for (const badge of badges.values()) badge.dataset.speaking = 'false';
  });
  action(controls, 'Dừng phát', () => {
    stopAudio();
    for (const badge of badges.values()) badge.dataset.speaking = 'false';
  });
  for (const [, text] of lesson.lines) player(text);
}

function listen(panel, lesson, current) {
  el(panel, 'h2', 'Nghe để bắt ý chính');
  el(panel, 'p', 'Nghe cả đoạn một lần. Hãy đoán tình huống hoặc ý chính dù còn vài từ chưa hiểu.', 'muted');
  scenePlayer(panel, lesson, false);
  el(panel, 'h3', lesson.question);
  const choices = el(panel, 'div', '', 'choices');
  const feedback = el(panel, 'p', current.gist ? 'Bạn đã chọn đúng.' : '', 'feedback');
  feedback.setAttribute('role', 'status');
  lesson.choices.forEach((choice, index) => action(choices, choice, () => {
    const correct = index === lesson.answer;
    if (correct) { current.gist = true; save(); }
    feedback.textContent = correct ? 'Đúng. Sang lượt nghe có phụ đề để kiểm tra chi tiết.'
      : 'Thử nghe lại và tìm câu chứa thông tin quyết định.';
  }));
}

function normalized(text) {
  return text.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]/g, ' ').trim().replace(/\s+/g, ' ');
}

function savePhrase(parent, lesson) {
  const control = action(parent, 'Lưu cụm để ôn', () => {
    saveCard(state, [lesson.chunk, '', lesson.meaning, lesson.lines[lesson.line][1]]);
    save();
    control.textContent = 'Đã lưu cụm';
    control.disabled = true;
  });
  if (state.cards.some(card => card.term === lesson.chunk && card.meaning === lesson.meaning)) {
    control.disabled = true;
    control.textContent = 'Đã lưu cụm';
  }
}

function captions(panel, lesson, current) {
  el(panel, 'h2', 'Ghép âm thanh với phụ đề');
  el(panel, 'p', 'Phát lại với phụ đề Anh. Sau đó nghe riêng câu mục tiêu rồi điền phần còn thiếu.', 'muted');
  scenePlayer(panel, lesson, true);
  const target = lesson.lines[lesson.line][1];
  const exercise = el(panel, 'div', '', 'brief');
  el(exercise, 'h3', 'Nghe và điền cụm bị khuyết');
  el(exercise, 'p', target.replace(lesson.chunk, '_____')).lang = 'en';
  action(exercise, 'Nghe câu cần điền', () => play([target]));
  const form = el(exercise, 'form');
  const answer = el(form, 'input', '', 'field');
  answer.placeholder = 'Nhập phần nghe được';
  answer.setAttribute('aria-label', 'Cụm từ nghe được');
  answer.lang = 'en';
  answer.autocomplete = 'off';
  el(form, 'button', 'Kiểm tra');
  const result = el(exercise, 'p', current.dictation ? 'Bạn đã điền đúng cụm từ.' : '', 'feedback');
  result.setAttribute('role', 'status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const correct = normalized(answer.value) === normalized(lesson.chunk);
    if (correct) { current.dictation = true; save(); }
    result.textContent = correct ? 'Đúng. ' + lesson.chunk + ' — ' + lesson.meaning
      : 'Chưa khớp. Hãy nghe lại hoặc mở từng câu bên dưới để đối chiếu.';
  });
  const details = el(panel, 'details');
  el(details, 'summary', 'Mở tất cả câu thoại và nghĩa tiếng Việt');
  const lines = el(details, 'div', '', 'lines');
  for (const [role, text, meaning] of lesson.lines) {
    const row = el(lines, 'div', '', 'line');
    const words = el(row, 'div');
    el(words, 'strong', role + ': ' + text).lang = 'en';
    el(words, 'span', meaning, 'small muted');
    action(row, 'Nghe câu', () => play([text]));
  }
  const tip = el(panel, 'p', 'Cụm ứng dụng: ' + lesson.chunk + ' — ' + lesson.meaning, 'tip');
  tip.hidden = true;
  details.addEventListener('toggle', () => { tip.hidden = !details.open; });
  savePhrase(panel, lesson);
}

function recordControl(parent, output, onTranscript) {
  const captureRevision = revision;
  const status = el(parent, 'p', '', 'feedback');
  status.setAttribute('role', 'status');
  const listening = el(parent, 'audio');
  listening.controls = true;
  listening.hidden = true;
  let recorder;
  let timer;
  let take = 0;
  const control = action(parent, 'Thu âm', async () => {
    if (recorder?.state === 'recording') { recordStop?.(); return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      status.textContent = 'Thiết bị này chưa cấp được micro. Bạn vẫn có thể gõ câu trả lời.';
      return;
    }
    control.disabled = true;
    const currentTake = ++take;
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (captureRevision !== revision) { stream.getTracks().forEach(track => track.stop()); return; }
      stopAudio();
      if (recordingURL) URL.revokeObjectURL(recordingURL);
      listening.hidden = true;
      const parts = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = event => { if (event.data.size) parts.push(event.data); };
      recorder.onstop = async () => {
        if (captureRevision !== revision || currentTake !== take) return;
        const clip = new Blob(parts, { type: recorder.mimeType || parts[0]?.type });
        if (!clip.size) { status.textContent = 'Bản ghi trống. Hãy thử lại.'; return; }
        recordingURL = URL.createObjectURL(clip);
        listening.src = recordingURL;
        listening.hidden = false;
        status.textContent = 'Đang chép lời…';
        const before = output.value;
        try {
          const response = await fetch('/api/transcribe', { method: 'POST', headers: { 'Content-Type': clip.type }, body: clip });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error);
          if (captureRevision !== revision || currentTake !== take) return;
          status.textContent = data.text ? 'Máy nghe: ' + data.text : 'Chưa nghe rõ. Bạn có thể thu lại.';
          if (data.text && output.value === before) { output.value = data.text; onTranscript(data.text); }
        } catch (error) {
          if (captureRevision === revision && currentTake === take) status.textContent = error.message;
        }
      };
      recordStop = () => {
        clearTimeout(timer);
        try { if (recorder.state === 'recording') recorder.stop(); }
        finally { stream.getTracks().forEach(track => track.stop()); control.textContent = 'Thu âm'; }
      };
      recorder.start();
      timer = setTimeout(recordStop, 30000);
      control.textContent = 'Dừng thu';
      status.textContent = 'Đang thu âm…';
    } catch {
      stream?.getTracks().forEach(track => track.stop());
      status.textContent = 'Không mở được micro. Kiểm tra quyền micro trong trình duyệt.';
    } finally { control.disabled = false; }
  });
}

function speaking(panel, lesson, current) {
  el(panel, 'h2', 'Nhại giọng rồi trả lời bằng lời của bạn');
  const sample = lesson.lines[lesson.line][1];
  el(panel, 'p', 'Nghe và nhại lại câu này hai lượt. Lượt đầu nói chậm, lượt sau bắt nhịp câu mẫu.', 'muted');
  el(panel, 'p', sample, 'tip').lang = 'en';
  action(panel, 'Nghe câu để nhại', () => play([sample]));
  const brief = el(panel, 'div', '', 'brief');
  let prompt = current.next || lesson.task[0];
  const question = el(brief, 'h3', prompt);
  question.lang = 'en';
  el(brief, 'p', lesson.task[1]);
  action(brief, 'Nghe câu hỏi', () => play([prompt]));
  const model = el(brief, 'details');
  el(model, 'summary', 'Xem câu trả lời mẫu');
  el(model, 'p', lesson.task[2]).lang = 'en';
  const label = el(panel, 'label', 'Câu bạn trả lời');
  const answer = el(label, 'textarea', '', 'field');
  answer.lang = 'en';
  answer.maxLength = 500;
  answer.value = current.answer || '';
  const storeAnswer = text => { current.answer = text.trim(); save(); };
  answer.addEventListener('input', () => storeAnswer(answer.value));
  const controls = el(panel, 'div', '', 'speech-row');
  recordControl(controls, answer, storeAnswer);
  const feedback = el(panel, 'p', '', 'feedback');
  feedback.setAttribute('role', 'status');
  const tutor = action(panel, 'Nhờ gia sư hỏi tiếp', async () => {
    if (!tutorOn) { feedback.textContent = 'Bật Gia sư AI ở đầu trang để trò chuyện. Bạn vẫn có thể hoàn thành bài với câu mẫu.'; return; }
    if (!answer.value.trim()) { feedback.textContent = 'Hãy trả lời trước.'; return; }
    const version = revision;
    tutor.disabled = true;
    feedback.textContent = 'Gia sư đang chuẩn bị câu hỏi…';
    try {
      const said = answer.value.trim();
      const result = await api('feedback', { lesson: lesson.id, topic: lesson.title, question: prompt, answer: said, level: 3, history: current.history || [] });
      if (revision !== version) return;
      current.history = [...(current.history || []), said].slice(-3);
      current.next = result.next;
      save();
      const correction = result.corrected ? '\nGợi ý: ' + result.corrected : '';
      feedback.textContent = result.feedback + correction;
      question.textContent = prompt = result.next;
      if (answer.value.trim() === said) answer.value = '';
    } catch (error) {
      if (revision === version) feedback.textContent = error.message;
    } finally { tutor.disabled = false; }
  });
}

function finish(panel, lesson, current) {
  el(panel, 'h2', 'Chốt buổi học');
  el(panel, 'p', 'Tự nói lại cụm hôm nay trong một câu mới. Nếu còn vướng, quay lại phần cần luyện trước khi đánh dấu hoàn thành.', 'muted');
  const spoken = Boolean(current.answer || current.history?.length);
  const checklist = el(panel, 'ul');
  for (const [done, label] of [[current.gist, 'Nghe đúng ý chính'], [current.dictation, 'Điền đúng cụm từ'], [spoken, 'Đã thử trả lời bằng tiếng Anh']]) {
    el(checklist, 'li', (done ? 'Đã làm · ' : 'Cần luyện · ') + label);
  }
  el(panel, 'p', 'Tự kiểm tra: bạn có thể dùng “' + lesson.chunk + '” trong tình huống khác không?', 'tip');
  const actions = el(panel, 'div', '', 'row');
  savePhrase(actions, lesson);
  const done = action(actions, 'Hoàn thành buổi học', () => {
    state.done[lesson.id] = true;
    const index = courseLessons.findIndex(item => item.id === lesson.id);
    const next = courseLessons.slice(index + 1).find(item => !state.done[item.id]) ||
      courseLessons.find(item => !state.done[item.id]);
    if (next) state.current = next.id;
    save();
    activeLesson = null;
    render();
    announce('Đã lưu tiến độ: ' + lesson.title);
  }, 'primary');
  done.disabled = !current.gist || !current.dictation || !spoken;
}

function review() {
  const panel = el(view, 'section', '', 'panel');
  el(panel, 'h1', 'Ôn cụm từ');
  const due = dueCards(state);
  el(panel, 'p', due.length + ' thẻ đến hạn · ' + state.cards.length + ' thẻ đã lưu', 'muted');
  const card = reviewQueue[0];
  if (!card) {
    if (due.length) action(panel, 'Ôn thẻ đến hạn', () => { reviewQueue = due; render(); }, 'primary');
    else el(panel, 'p', state.cards.length ? 'Hôm nay bạn đã ôn hết các thẻ đến hạn.' : 'Lưu một cụm trong bài học để bắt đầu ôn.');
    return;
  }
  el(panel, 'h2', card.meaning);
  const reveal = action(panel, 'Lật thẻ', () => { answer.hidden = false; reveal.hidden = true; });
  const answer = el(panel, 'div');
  answer.hidden = true;
  el(answer, 'h3', card.term).lang = 'en';
  if (card.example) el(answer, 'p', card.example).lang = 'en';
  action(answer, 'Nghe mẫu', () => play([card.term]));
  const controls = el(answer, 'div', '', 'row');
  for (const [grade, text] of [['again', 'Quên'], ['hard', 'Hơi khó'], ['good', 'Nhớ rồi']]) {
    action(controls, text, () => {
      gradeCard(card, grade);
      reviewQueue.shift();
      save();
      render();
    });
  }
}

function subtitlesAsVtt(text) {
  const clean = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  if (/^WEBVTT(?:\s|$)/.test(clean)) return clean;
  if (!/\d{2}:\d{2}:\d{2},\d{3}\s+-->\s+\d{2}:\d{2}:\d{2},\d{3}/.test(clean)) {
    throw new Error('Tệp phụ đề cần ở định dạng SRT hoặc WebVTT.');
  }
  return 'WEBVTT\n\n' + clean.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})(?=\s|$)/gm, '$1.$2');
}

function filmLab() {
  const panel = el(view, 'section', '', 'panel');
  el(panel, 'h1', 'Luyện với phim của bạn');
  el(panel, 'p', 'Chọn một video trên thiết bị và phụ đề tiếng Anh .srt hoặc .vtt. Tệp phát ngay trong trình duyệt.', 'muted');
  const videoLabel = el(panel, 'label', 'Video');
  const input = el(videoLabel, 'input', '', 'field');
  input.type = 'file';
  input.accept = 'video/*';
  const subLabel = el(panel, 'label', 'Phụ đề tiếng Anh');
  const subtitles = el(subLabel, 'input', '', 'field');
  subtitles.type = 'file';
  subtitles.accept = '.srt,.vtt,text/vtt';
  const status = el(panel, 'p', '', 'feedback');
  status.setAttribute('role', 'status');
  const video = el(panel, 'video');
  video.controls = true;
  video.playsInline = true;
  video.hidden = true;
  const playerControls = el(panel, 'div', '', 'row');
  playerControls.hidden = true;
  const rate = el(playerControls, 'select');
  rate.setAttribute('aria-label', 'Tốc độ phát video');
  for (const [value, label] of [['0.75', '0,75×'], ['0.9', '0,9×'], ['1', '1×'], ['1.15', '1,15×']]) {
    el(rate, 'option', label).value = value;
  }
  rate.value = '1';
  rate.addEventListener('change', () => { video.playbackRate = Number(rate.value); });
  let loopStart = null;
  let loopEnd = null;
  action(playerControls, 'Đánh dấu đầu đoạn', () => {
    loopStart = video.currentTime;
    loopEnd = null;
    status.textContent = 'Đã chọn đầu đoạn. Tua tới cuối đoạn rồi bấm Lặp đến đây.';
  });
  action(playerControls, 'Lặp đến đây', () => {
    if (loopStart === null || video.currentTime - loopStart < .5) {
      status.textContent = 'Chọn điểm đầu và điểm cuối cách nhau ít nhất nửa giây.';
      return;
    }
    loopEnd = video.currentTime;
    video.currentTime = loopStart;
    status.textContent = 'Đang lặp đoạn đã chọn.';
    video.play().catch(() => { status.textContent = 'Bấm phát video để bắt đầu lặp.'; });
  });
  action(playerControls, 'Tắt lặp', () => { loopStart = loopEnd = null; status.textContent = 'Đã tắt lặp.'; });
  video.addEventListener('timeupdate', () => {
    if (loopEnd !== null && video.currentTime >= loopEnd) video.currentTime = loopStart;
  });
  video.addEventListener('error', () => { status.textContent = 'Trình duyệt không phát được video này. Hãy thử tệp MP4 tương thích.'; });
  let videoUrl;
  let track;
  let subUrl;
  let subRequest = 0;
  function release(url) {
    if (!url) return;
    URL.revokeObjectURL(url);
    filmURLs = filmURLs.filter(item => item !== url);
  }
  input.addEventListener('change', () => {
    if (!input.files[0]) return;
    loopStart = loopEnd = null;
    release(videoUrl);
    videoUrl = URL.createObjectURL(input.files[0]);
    filmURLs.push(videoUrl);
    video.src = videoUrl;
    video.hidden = false;
    playerControls.hidden = false;
  });
  subtitles.addEventListener('change', async () => {
    const file = subtitles.files[0];
    if (!file) return;
    if (file.size > 2_000_000) { status.textContent = 'Tệp phụ đề quá lớn.'; return; }
    const current = revision;
    const request = ++subRequest;
    try {
      const vtt = subtitlesAsVtt(await file.text());
      if (revision !== current || request !== subRequest) return;
      track?.remove();
      release(subUrl);
      subUrl = URL.createObjectURL(new Blob([vtt], { type: 'text/vtt' }));
      filmURLs.push(subUrl);
      track = el(video, 'track');
      track.kind = 'subtitles';
      track.srclang = 'en';
      track.label = 'English';
      track.src = subUrl;
      track.default = true;
      track.track.mode = 'showing';
      status.textContent = 'Đã nạp phụ đề Anh. Bạn có thể bật hoặc tắt ở nút CC.';
    } catch (error) { status.textContent = error.message; }
  });
  el(panel, 'h2', 'Ba lượt với cùng một đoạn ngắn');
  const plan = el(panel, 'ol');
  for (const item of [
    'Chọn cảnh 30–60 giây. Lượt đầu tắt phụ đề và đoán ai đang nói, họ muốn gì.',
    'Lượt hai bật phụ đề Anh. Dừng ở tối đa ba câu khó, nghe lại và nhại một câu.',
    'Lượt cuối giảm nhìn chữ. Nói hoặc viết hai câu tiếng Anh tóm tắt chuyện vừa xảy ra.'
  ]) el(plan, 'li', item);
  const label = el(panel, 'label', 'Tóm tắt cảnh bằng tiếng Anh');
  const summary = el(label, 'textarea', '', 'field');
  summary.rows = 3;
  summary.lang = 'en';
  summary.maxLength = 1500;
  summary.value = state.filmSummary || '';
  summary.addEventListener('input', () => { state.filmSummary = summary.value; save(); });
}

async function status() {
  try { tutorOn = Boolean((await api('status')).configured); }
  catch { tutorOn = false; }
  $('#tutor').textContent = 'Gia sư AI: ' + (tutorOn ? 'Bật' : 'Tắt');
  $('#tutor').setAttribute('aria-pressed', String(tutorOn));
}

for (const button of document.querySelectorAll('[data-view]')) button.addEventListener('click', () => {
  tab = button.dataset.view;
  activeLesson = null;
  reviewQueue = [];
  announce('');
  render();
});
$('#tutor').addEventListener('click', async event => {
  const control = event.currentTarget;
  control.disabled = true;
  announce(tutorOn ? 'Đang dừng gia sư…' : 'Đang bật gia sư cục bộ…');
  try {
    await api('tutor', { enabled: !tutorOn });
    announce('');
  } catch (error) { announce(error.message); }
  finally { await status(); control.disabled = false; }
});
$('#speed').value = String(state.speed);
$('#speed').addEventListener('change', event => { state.speed = Number(event.currentTarget.value); save(); });
$('#voice').addEventListener('change', event => {
  clearAudio(); state.voice = event.currentTarget.value; save();
});
$('#preview-voice').addEventListener('click', () => play([courseLessons[0].lines[0][1]]));
$('#settings').addEventListener('click', () => $('#preferences').showModal());
async function voices() {
  try {
    const catalog = await api('voices');
    if (!catalog.voices.length) return;
    const select = $('#voice');
    select.replaceChildren();
    for (const voice of catalog.voices) el(select, 'option', voice.name + ' · ' + voice.language).value = voice.id;
    if (!catalog.voices.some(voice => state.voice === voice.id)) state.voice = catalog.defaultId;
    select.value = state.voice;
  } catch {}
}
voices();
status();
render();
