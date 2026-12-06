import { TARGETS } from './config.js';
import { PHASE, advance, complete, speak } from './state.js';

const examine = {
  telescope(state) {
    advance(state, PHASE.SIGNAL);
    return speak(state, 'signal', 'chime');
  },
  tomas(state) {
    state.metTomas = true;
    switch (state.phase) {
      case PHASE.ARRIVAL: return speak(state, 'earlyTomas');
      case PHASE.SIGNAL:
        advance(state, PHASE.PROMISE);
        return speak(state, 'request');
      case PHASE.PROMISE: return speak(state, state.fueled ? 'strike' : 'remind');
      case PHASE.LIGHT: return speak(state, 'litTomas');
      default: return speak(state, 'openTomas');
    }
  },
  drawer(state) {
    if (state.inventory.oil) return speak(state, 'drawer');
    state.inventory.oil = true;
    return speak(state, 'oil', 'chime');
  },
  lamp(state) {
    if (state.phase >= PHASE.LIGHT) {
      if (state.inventory.key) return speak(state, 'lampSteady');
      state.inventory.key = true;
      return speak(state, 'key', 'chime');
    }
    if (!state.fueled) return speak(state, 'dry');
    if (state.phase < PHASE.PROMISE) return speak(state, 'waitTomas');
    advance(state, PHASE.LIGHT);
    return speak(state, 'lit', 'whoosh');
  },
  chest(state, now) {
    if (state.phase === PHASE.CHEST) return complete(state, now);
    return speak(state, 'chest');
  },
};

const use = {
  oil(state, target) {
    if (target !== 'lamp') return speak(state, 'wrongOil');
    if (state.fueled) return speak(state, 'emptyOil');
    state.fueled = true;
    return speak(state, 'fueled');
  },
  key(state, target) {
    if (target !== 'chest') return speak(state, 'wrongKey');
    if (state.phase === PHASE.CHEST) return speak(state, 'chestOpen');
    if (state.phase !== PHASE.LIGHT) return speak(state, 'chestDark');
    advance(state, PHASE.CHEST);
    return speak(state, 'chestOpen', 'chime');
  },
};

export function targetName(target, state) {
  if (target.id === 'chest' && state.phase >= PHASE.CHEST) return 'Folded Letter';
  return target.name;
}

export function activateTarget(state, id, now = performance.now()) {
  if (state.phase === PHASE.END || !TARGETS.some(target => target.id === id)) return null;
  const item = state.selected;
  state.selected = null;
  return item ? use[item](state, id) : examine[id](state, now);
}
