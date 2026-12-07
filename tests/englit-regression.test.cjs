const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const dist = path.join(__dirname, '..', 'dist');
const lessonsSource = fs.readFileSync(path.join(dist, 'extra-lessons.js'), 'utf8')
  .replace('export const extraLessons', 'const extraLessons');
const builtInSource = fs.readFileSync(path.join(dist, 'lessons.mjs'), 'utf8')
  .replace("import { extraLessons } from './extra-lessons.js';", '')
  .replaceAll('export const ', 'const ');
const appSource = fs.readFileSync(path.join(dist, 'app.js'), 'utf8')
  .replace(/^import .*;\r?$/gm, '');
const studySource = fs.readFileSync(path.join(dist, 'study.mjs'), 'utf8').replaceAll('export function ', 'function ');

class Element {
  children = [];
  listeners = {};
  attributes = {};
  textContent = '';
  value = '';

  constructor(tag) { this.tag = tag; }
  append(child) { this.children.push(child); }
  prepend(child) { this.children.unshift(child); }
  replaceChildren() { this.children = []; }
  setAttribute(name, value) { this.attributes[name] = value; }
  addEventListener(name, listener) { this.listeners[name] = listener; }
  get selectedOptions() { return this.children.filter(child => child.value === this.value); }
  dispatch(name) {
    return this.listeners[name]?.({ currentTarget: this, preventDefault() {} });
  }
  find(predicate) {
    if (predicate(this)) return this;
    for (const child of this.children) {
      const match = child.find(predicate);
      if (match) return match;
    }
  }
}

function createApp({ waitForPermission = false, transcript = '', failFirstTranscription = false } = {}) {
  const elements = new Map();
  const document = new Element('document');
  document.createElement = tag => new Element(tag);
  document.querySelector = selector => {
    if (!elements.has(selector)) elements.set(selector, new Element(selector));
    return elements.get(selector);
  };

  let activeTracks = 0;
  let startedRecorders = 0;
  let grantPermission;
  let transcriptionCalls = 0;
  const stream = () => {
    activeTracks++;
    return { getTracks: () => [{ stop() { activeTracks--; } }] };
  };
  const getUserMedia = async () => waitForPermission
    ? new Promise(resolve => { grantPermission = () => resolve(stream()); })
    : stream();
  class MediaRecorder {
    mimeType = 'audio/webm';
    state = 'inactive';
    start() { this.state = 'recording'; startedRecorders++; }
    stop() {
      this.state = 'inactive';
      this.ondataavailable?.({ data: new Blob(['sample']) });
      this.onstop?.();
    }
  }
  const window = new Element('window');
  window.MediaRecorder = MediaRecorder;

  // Keep the lesson module's private bindings out of the app's scope.
  const lessonImports = `const { lessons, cards, branchPrompts, sampleTexts, voicePreview } = (() => {
    ${lessonsSource}
    ${builtInSource}
    return { lessons, cards, branchPrompts, sampleTexts, voicePreview };
  })();`;
  vm.runInNewContext(studySource + '\n' + lessonImports + '\n' + appSource, {
    document, window, navigator: { mediaDevices: { getUserMedia } },
    isSecureContext: true, MediaRecorder, Blob, URL,
    location: { protocol: 'https:', origin: 'https://localhost' },
    localStorage: { getItem: () => null, setItem() {} },
    fetch: async (url, options) => {
      if (url !== '/api/transcribe') return { ok: true, json: async () => ({ configured: false }) };
      assert.equal(options.body.type, 'audio/webm');
      transcriptionCalls++;
      if (failFirstTranscription && transcriptionCalls === 1) {
        return { ok: false, json: async () => ({ error: 'Whisper đang bận.' }) };
      }
      return { ok: true, json: async () => ({ text: transcript }) };
    },
    setTimeout: () => Symbol(), clearTimeout() {}
  }, { filename: 'app.js' });

  const panel = elements.get('#lesson');
  const byText = text => {
    const element = panel.find(item => item.textContent === text);
    assert.ok(element, 'Expected lesson control: ' + text);
    return element;
  };
  const answer = async value => {
    panel.find(item => item.id === 'answer').value = value;
    await panel.find(item => item.tag === 'form').dispatch('submit');
    return panel.find(item => item.id === 'feedback').textContent;
  };
  return {
    byText, answer, elements,
    answerDraft: () => panel.find(item => item.id === 'answer').value,
    transcriptionCalls: () => transcriptionCalls,
    finish: () => byText('Tiếp tục').dispatch('click'),
    grant: () => grantPermission(),
    counts: () => ({ activeTracks, startedRecorders }),
    chooseConversation: () => elements.get('nav').children[3].dispatch('click'),
    chooseTopic: name => {
      const control = elements.get('#topic-buttons').find(element => element.textContent === name);
      assert.ok(control, 'Expected topic: ' + name);
      control.dispatch('click');
    }
  };
}

async function reachLastAnswer(app) {
  app.chooseConversation();
  for (let turn = 0; turn < 3; turn++) {
    await app.answer('I practice on Mondays.');
    if (turn < 2) app.finish();
  }
}

test('finishing a lesson stops the microphone immediately', async () => {
  const app = createApp();
  await reachLastAnswer(app);
  await app.byText('Thu âm').dispatch('click');
  assert.deepEqual(app.counts(), { activeTracks: 1, startedRecorders: 1 });
  app.finish();
  assert.equal(app.byText('Hoàn thành buổi luyện').tag, 'h2');
  assert.deepEqual(app.counts(), { activeTracks: 0, startedRecorders: 1 });
  assert.equal(app.transcriptionCalls(), 0);
});

test('permission granted after finishing cannot start a new recording', async () => {
  const app = createApp({ waitForPermission: true });
  await reachLastAnswer(app);
  const permission = app.byText('Thu âm').dispatch('click');
  app.finish();
  app.grant();
  await permission;
  assert.deepEqual(app.counts(), { activeTracks: 0, startedRecorders: 0 });
});

test('offline grammar distinguishes a valid question from a subject-verb error', async () => {
  const app = createApp();
  app.chooseConversation();
  assert.doesNotMatch(await app.answer('Where does she go after work?'), /does she goes/i);
  assert.match(await app.answer('She go to work.'), /She goes to work\./);
});

test('the airport and system requirements chips open matching lessons', () => {
  const app = createApp();
  app.chooseTopic('Travel & Airport Check-in');
  assert.equal(app.byText('boarding pass').tag, 'h3');
  app.chooseTopic('System Requirements & Client');
  assert.equal(app.byText('acceptance criteria').tag, 'h3');
});

test('vocabulary cards show the Vietnamese sentence under its example and group the practice buttons', () => {
  const app = createApp();
  app.chooseTopic('IT & BA Daily Standup');
  const firstCard = app.elements.get('#lesson').find(item => item.tag === 'li');
  const example = firstCard.find(item => item.className === 'example');
  assert.deepEqual(example.children[0].children.map(item => [item.tag, item.lang, item.textContent]), [
    ['blockquote', 'en', '“Here’s a quick update on the project.”'],
    ['p', 'vi', 'Đây là phần cập nhật nhanh về dự án.']
  ]);
  const actions = firstCard.find(item => item.className === 'row topic-actions');
  assert.deepEqual(actions.children.map(item => item.textContent), ['Lưu ôn', 'Thu âm']);
});

test('stopping recording automatically fills the dialogue answer', async () => {
  const app = createApp({ transcript: 'I would like coffee.' });
  app.chooseConversation();
  await app.byText('Thu âm').dispatch('click');
  await app.byText('Dừng thu').dispatch('click');
  await new Promise(setImmediate);
  assert.equal(app.transcriptionCalls(), 1);
  assert.equal(app.answerDraft(), 'I would like coffee.');
});

test('a failed automatic transcription can be retried without recording again', async () => {
  const app = createApp({ transcript: 'I would like coffee.', failFirstTranscription: true });
  app.chooseConversation();
  await app.byText('Thu âm').dispatch('click');
  await app.byText('Dừng thu').dispatch('click');
  await new Promise(setImmediate);
  assert.equal(app.byText('Thử chép lời lại').hidden, false);
  await app.byText('Thử chép lời lại').dispatch('click');
  assert.equal(app.answerDraft(), 'I would like coffee.');
  assert.equal(app.counts().startedRecorders, 1);
});

test('saving, reviewing and grading a card updates the daily dashboard', () => {
  const app = createApp();
  app.chooseTopic('Daily Coffee & Small Talk');
  const saved = app.elements.get('#lesson').find(node => node.attributes['aria-label'] === 'Lưu ôn latte');
  saved.dispatch('click');
  assert.equal(app.elements.get('#today-due').textContent, '1');
  app.elements.get('#view-review').dispatch('click');
  const review = app.elements.get('#study-review');
  review.find(node => node.textContent === 'Bắt đầu ôn đến hạn').dispatch('click');
  review.find(node => node.textContent === 'Xem đáp án').dispatch('click');
  review.find(node => node.textContent === 'Nhớ rồi').dispatch('click');
  assert.equal(app.elements.get('#today-due').textContent, '0');
  assert.equal(app.elements.get('#today-count').textContent, '1/3');
  assert.equal(app.elements.get('#today-streak').textContent, '1');
});
