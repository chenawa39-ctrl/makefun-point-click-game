import { LINES } from './config.js';
import { createState, PHASE } from './state.js';

export function screenshotState(search, now) {
  const shot = new URLSearchParams(search).get('shot');
  const state = createState(now);
  if (!['start', 'play', 'end'].includes(shot)) return state;
  state.fixedTime = { start: 1.25, play: 3.5, end: 6.25 }[shot];
  if (shot === 'start') {
    state.previewItems = true;
    return state;
  }
  if (shot === 'play') state.previewFocus = 'lamp';

  state.metTomas = true;
  state.fueled = true;
  state.inventory = { key: true, oil: true };
  state.phase = shot === 'play' ? PHASE.LIGHT : PHASE.END;
  state.dialogue = shot === 'play' ? LINES.litTomas : LINES.read;
  if (shot === 'end') state.elapsed = 102;
  return state;
}
