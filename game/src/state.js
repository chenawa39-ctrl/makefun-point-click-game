import { ITEMS, LINES } from './config.js';

export const PHASE = Object.freeze({
  ARRIVAL: 0,
  SIGNAL: 1,
  PROMISE: 2,
  LIGHT: 3,
  CHEST: 4,
  END: 5,
});

export function createState(now = performance.now()) {
  return {
    phase: PHASE.ARRIVAL,
    metTomas: false,
    fueled: false,
    inventory: { key: false, oil: false },
    selected: null,
    dialogue: LINES.opening,
    startedAt: now,
    elapsed: null,
    fixedTime: null,
    previewFocus: null,
    previewItems: false,
  };
}

export function advance(state, next) {
  if (next === state.phase + 1) state.phase = next;
}

export function speak(state, line, sound = 'click') {
  state.dialogue = LINES[line];
  return sound;
}

export function selectItem(state, id) {
  if (ITEMS.some(item => item.id === id && state.inventory[id]) && state.phase !== PHASE.END) {
    state.selected = state.selected === id ? null : id;
    return 'click';
  }
  return null;
}

export function complete(state, now) {
  advance(state, PHASE.END);
  state.elapsed = Math.max(0, (now - state.startedAt) / 1000);
  state.selected = null;
  return speak(state, 'read', 'chime');
}

export function timeLabel(seconds) {
  const total = Math.floor(seconds);
  return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
}
