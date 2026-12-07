const lessons = [
  ['Quán cà phê', ['latte|cà phê sữa', 'iced|có đá', 'to go|mang đi'], [
    ['What can I get for you?', 'I would like a latte, please.', 'Tôi muốn một ly latte.'],
    ['Hot or iced?', 'Iced, please.', 'Cho tôi loại có đá.'],
    ['For here or to go?', 'To go, please.', 'Cho tôi mang đi.']
  ], 'How do you usually order your coffee?'],
  ['Giới thiệu bản thân', ['work|làm việc', 'live|sống', 'free time|thời gian rảnh'], [
    ['What is your name?', 'My name is Linh.', 'Tôi tên Linh.'],
    ['Where do you live?', 'I live in Hanoi.', 'Tôi sống ở Hà Nội.'],
    ['What do you do in your free time?', 'I like reading.', 'Tôi thích đọc sách.']
  ], 'What would you like a new friend to know about you?'],
  ['Khách sạn', ['reservation|đặt phòng', 'check in|nhận phòng', 'breakfast|bữa sáng'], [
    ['How can I help you?', 'I have a reservation.', 'Tôi đã đặt phòng.'],
    ['Can I see your passport?', 'Here is my passport.', 'Hộ chiếu của tôi đây.'],
    ['Do you have any questions?', 'What time is breakfast?', 'Bữa sáng lúc mấy giờ?']
  ], 'What matters most to you when you choose a hotel?'],
  ['Họp công việc', ['update|cập nhật', 'blocker|vướng mắc', 'deadline|hạn chót'], [
    ['What did you finish yesterday?', 'I finished the first draft.', 'Tôi đã hoàn thành bản nháp đầu tiên.'],
    ['What are you working on today?', 'I am reviewing the feedback.', 'Tôi đang xem lại phản hồi.'],
    ['Do you have any blockers?', 'I am waiting for approval.', 'Tôi đang chờ phê duyệt.']
  ], 'How would you explain a delay to your team?']
];

const stages = ['Từ vựng', 'Nghe và nhại', 'Hội thoại mẫu', 'Nói mở rộng'];
const topics = document.querySelector('#topics');
const panel = document.querySelector('#lesson');
const progress = document.querySelector('#progress');
let stage = 0;
let turn = 0;
let version = 0;
let recognition;
let completed = new Set();
try { completed = new Set(JSON.parse(localStorage.getItem('englit-progress') || '[]')); } catch {}

function add(parent, tag, content) {
  const node = document.createElement(tag);
  node.textContent = content;
  parent.append(node);
  return node;
}

function speak(text, rate = 0.88) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  speechSynthesis.speak(utterance);
}

function button(parent, label, action) {
  const control = add(parent, 'button', label);
  control.type = 'button';
  control.addEventListener('click', action);
  return control;
}

function save() {
  completed.add(topics.value + ':' + stage);
  try { localStorage.setItem('englit-progress', JSON.stringify([...completed])); } catch {}
  progress.textContent = 'Đã hoàn thành ' + completed.size + '/' + lessons.length * stages.length + ' phần trên thiết bị này.';
}

function normalize(text) {
  return text.toLowerCase().replace(/i['’]d/g, 'i would').replace(/[^a-z0-9 ]/g, '').trim().replace(/ +/g, ' ');
}

function correction(text) {
  const rules = [
    [/\bI am agree\b/i, 'I agree'],
    [/\bhe go\b/i, 'he goes'],
    [/\bshe go\b/i, 'she goes'],
    [/\bI have went\b/i, 'I have gone'],
    [/\byesterday I go\b/i, 'yesterday I went'],
    [/\bdepend of\b/i, 'depend on']
  ];
  return rules.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), text);
}

function render() {
  version++;
  recognition?.abort();
  recognition = undefined;
  window.speechSynthesis?.cancel();
  panel.replaceChildren();
  tabButtons.forEach((control, index) => control.setAttribute('aria-pressed', index === stage));
  const [name, words, lines, discussion] = lessons[Number(topics.value)];
  add(panel, 'h2', stages[stage] + ' · ' + name);
  progress.textContent = 'Đã hoàn thành ' + completed.size + '/' + lessons.length * stages.length + ' phần trên thiết bị này.';
  if (stage < 2) {
    const items = stage === 0 ? words.map(word => word.split('|')) : lines.map(([, line, meaning]) => [line, meaning]);
    const list = add(panel, 'ul', '');
    for (const [english, vietnamese] of items) {
      const item = add(list, 'li', '');
      add(item, 'strong', english);
      add(item, 'span', ' — ' + vietnamese + ' ');
      button(item, 'Nghe mẫu', () => speak(english));
    }
    button(panel, 'Hoàn thành phần này', () => { save(); stage++; turn = 0; render(); }).className = 'primary';
    return;
  }
  const [question, example] = lines[turn % lines.length];
  const questions = [discussion, 'Can you give a specific example?', 'What would you do differently next time?'];
  const prompt = stage === 2 ? question : questions[turn % questions.length];
  add(panel, 'p', stage === 2 ? 'Lượt ' + (turn + 1) + ' / ' + lines.length : 'Câu hỏi mở theo kịch bản · góp ý theo quy tắc');
  add(panel, 'h3', prompt);
  const actions = add(panel, 'div', '');
  actions.className = 'row';
  button(actions, 'Nghe câu hỏi', () => speak(prompt));
  if (stage === 2) button(actions, 'Gợi ý', () => { hint.textContent = example; speak(example); });
  const hint = add(panel, 'p', '');
  const form = add(panel, 'form', '');
  form.className = 'row';
  const input = add(form, 'input', '');
  input.id = 'answer';
  input.lang = 'en';
  input.maxLength = 500;
  input.placeholder = 'Nói hoặc gõ câu tiếng Anh';
  input.setAttribute('aria-label', 'Câu trả lời tiếng Anh');
  const mic = button(form, 'Bật micro', () => {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) { feedback.textContent = 'Trình duyệt này hỗ trợ nhập bằng bàn phím.'; return; }
    if (recognition) { recognition.stop(); return; }
    const sessionVersion = version;
    const session = new Speech();
    session.lang = 'en-US';
    session.onresult = event => {
      if (sessionVersion === version) input.value = event.results[0][0].transcript;
    };
    session.onerror = () => {
      if (sessionVersion === version) feedback.textContent = 'Micro hoặc dịch vụ nhận dạng đang gặp lỗi. Bạn có thể thử lại hoặc gõ câu trả lời.';
    };
    session.onend = () => {
      if (sessionVersion === version) { recognition = undefined; mic.textContent = 'Bật micro'; }
    };
    try { session.start(); recognition = session; mic.textContent = 'Dừng micro'; }
    catch { feedback.textContent = 'Không mở được micro. Bạn có thể gõ câu trả lời.'; }
  });
  const submit = add(form, 'button', 'Xem góp ý');
  submit.className = 'primary';
  const feedback = add(panel, 'p', '');
  feedback.id = 'feedback';
  feedback.setAttribute('aria-live', 'polite');
  const next = button(panel, 'Tiếp tục', () => {
    turn++;
    if (turn >= lines.length) {
      save();
      panel.replaceChildren();
      add(panel, 'h2', 'Hoàn thành buổi luyện');
      button(panel, stage === 2 ? 'Luyện nói mở rộng' : 'Luyện lại', () => { stage = 3; turn = 0; render(); });
    } else render();
  });
  next.hidden = true;
  input.addEventListener('input', () => { next.hidden = true; feedback.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) { feedback.textContent = 'Hãy nói hoặc nhập câu trả lời trước.'; return; }
    const revised = correction(text);
    feedback.textContent = stage === 2
      ? (normalize(text) === normalize(example) ? 'Khớp câu mẫu.' : 'Hãy so sánh với câu mẫu: ' + example)
      : (revised !== text ? 'Gợi ý ngữ pháp: ' + revised : 'Các quy tắc hiện tại chưa phát hiện lỗi trong câu này.');
    next.hidden = false;
  });
}

lessons.forEach(([name], index) => { add(topics, 'option', name).value = String(index); });
topics.addEventListener('change', () => { turn = 0; render(); });
const tabButtons = stages.map((name, index) => button(document.querySelector('nav'), name, () => {
  stage = index; turn = 0; render();
}));
render();
