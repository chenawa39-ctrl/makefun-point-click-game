import { ENDING, ITEMS } from './config.js';
import { createAudio } from './audio.js';
import { bindInput } from './input.js';
import { paint } from './render.js';
import { screenshotState } from './shots.js';
import { createState, PHASE, selectItem, timeLabel } from './state.js';
import { activateTarget } from './world.js';

const find = id => document.getElementById(id);
const canvas = find('scene');
const ctx = canvas.getContext('2d');
const speaker = find('speaker');
const dialogue = find('line');
const inventoryHint = find('hint');
const mute = find('mute');
const ending = find('ending');
const replay = find('replay');
const audio = createAudio();
const slots = ITEMS.map(item => ({ ...item, button: find('slot-' + item.id) }));

let state = screenshotState(location.search, performance.now());
let hintVisible = false;
let lastPaint = -Infinity;

function isEnded() {
  return state.phase === PHASE.END;
}

function update() {
  speaker.textContent = state.dialogue[0];
  dialogue.textContent = state.dialogue[1];
  for (const { id, name, button } of slots) {
    const owned = state.inventory[id];
    button.classList.toggle('owned', owned);
    button.classList.toggle('preview', !owned && state.previewItems);
    button.disabled = !owned || isEnded();
    button.setAttribute('aria-pressed', String(state.selected === id));
    button.setAttribute('aria-label', owned ? name : 'Empty inventory slot');
    button.querySelector('.item-name').textContent = owned ? name : 'Empty';
    button.title = owned ? name : '';
  }

  const selected = ITEMS.find(item => item.id === state.selected);
  inventoryHint.hidden = !hintVisible && !selected;
  inventoryHint.textContent = selected
    ? selected.name + ' selected. Choose where to use it.' + (hintVisible ? ' Press Esc to clear.' : '')
    : 'Select an item, then choose a hotspot. Select it again or press Esc to clear.';
  ending.hidden = !isEnded();
  canvas.tabIndex = isEnded() ? -1 : 0;
  if (isEnded()) find('elapsed').textContent = timeLabel(state.elapsed);
}

const input = bindInput(canvas, {
  isEnded,
  hint() {
    hintVisible = !hintVisible;
    update();
  },
  cancel() {
    state.selected = null;
    update();
  },
  activate(id) {
    const sound = activateTarget(state, id);
    audio.play(sound);
    update();
    if (isEnded()) {
      input.reset();
      replay.focus({ preventScroll: true });
    }
  },
});

for (const { id, button } of slots) {
  button.addEventListener('click', event => {
    audio.play(selectItem(state, id));
    update();
    if (event.detail === 0) {
      canvas.focus();
      canvas.setAttribute('aria-label', 'The keeper’s room. Press Tab to choose a hotspot.');
    }
  });
}

find('ending-line').textContent = ENDING;
replay.addEventListener('click', () => {
  state = createState();
  hintVisible = false;
  input.reset();
  audio.play('click');
  update();
  canvas.focus({ preventScroll: true });
});

mute.addEventListener('click', () => {
  const muted = audio.toggle();
  mute.setAttribute('aria-pressed', String(muted));
  mute.textContent = muted ? 'Sound off' : 'Sound on';
});
document.addEventListener('pointerdown', event => {
  if (event.target !== mute) audio.gesture();
}, { once: true });
document.addEventListener('keydown', event => {
  if (event.target !== mute) audio.gesture();
}, { once: true });

function frame(now) {
  if (now - lastPaint >= 30) {
    paint(ctx, state, input.focus() ?? state.previewFocus, state.fixedTime ?? now / 1000);
    lastPaint = now;
  }
  requestAnimationFrame(frame);
}

update();
requestAnimationFrame(frame);
