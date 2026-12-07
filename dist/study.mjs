const intervals = [1, 3, 7, 14, 30];
const minute = 60_000;
const day = 24 * 60 * minute;

export function localDay(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => String(part).padStart(index ? 2 : 4, '0')).join('-');
}

export function readStudy(storage) {
  try {
    const value = JSON.parse(storage.getItem('englit-study-v1') || '{}');
    return {
      cards: Array.isArray(value.cards) ? value.cards.filter(card =>
        card && typeof card.id === 'string' && typeof card.term === 'string' &&
        typeof card.meaning === 'string' && Number.isFinite(card.due)) : [],
      days: value.days && typeof value.days === 'object' ? value.days : {},
      goal: [1, 3, 5].includes(value.goal) ? value.goal : 3,
      recent: Number.isInteger(value.recent?.topic) ? value.recent : null
    };
  } catch {
    return { cards: [], days: {}, goal: 3, recent: null };
  }
}

export function recordActivity(study, id, now = new Date()) {
  const date = localDay(now);
  const recorded = Array.isArray(study.days[date]) ? study.days[date] : [];
  if (!recorded.includes(id)) study.days[date] = [...recorded, id];
}

export function dailyCount(study, date = new Date()) {
  const items = study.days[localDay(date)];
  return Array.isArray(items) ? items.length : 0;
}

export function streak(study, now = new Date()) {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!dailyCount(study, date)) date.setDate(date.getDate() - 1);
  let count = 0;
  while (dailyCount(study, date)) {
    count++;
    date.setDate(date.getDate() - 1);
  }
  return count;
}

export function studyCardId(term, meaning) {
  return JSON.stringify([term, meaning]);
}

export function saveCard(study, [term, ipa, meaning, example], now = Date.now()) {
  if (!meaning) return;
  const id = studyCardId(term, meaning);
  if (study.cards.some(card => card.id === id)) return;
  study.cards.push({ id, term, ipa, meaning, example, step: 0, due: now });
}

export function dueCards(study, now = Date.now()) {
  return study.cards.filter(card => card.due <= now).sort((a, b) => a.due - b.due);
}

export function gradeCard(card, grade, now = Date.now()) {
  const step = Number.isInteger(card.step) ? Math.max(0, Math.min(card.step, intervals.length - 1)) : 0;
  if (grade === 'again') {
    card.step = 0;
    card.due = now + 10 * minute;
  } else if (grade === 'hard') {
    card.step = step;
    card.due = now + day;
  } else {
    card.step = Math.min(step + 1, intervals.length - 1);
    card.due = now + intervals[step] * day;
  }
}
