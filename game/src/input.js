import { HEIGHT, TARGETS, WIDTH } from './config.js';

export function hitTarget(x, y) {
  return TARGETS.find(target => ((x - target.x) / target.rx) ** 2 + ((y - target.y) / target.ry) ** 2 <= 1)?.id ?? null;
}

export function bindInput(canvas, { activate, hint, cancel, isEnded }) {
  let hover = null;
  let keyboard = null;

  function targetAt(event) {
    if (isEnded()) return null;
    const bounds = canvas.getBoundingClientRect();
    return hitTarget(
      (event.clientX - bounds.left) * WIDTH / bounds.width,
      (event.clientY - bounds.top) * HEIGHT / bounds.height,
    );
  }

  canvas.addEventListener('pointermove', event => {
    hover = targetAt(event);
    keyboard = null;
    canvas.style.cursor = hover ? 'pointer' : '';
  });
  canvas.addEventListener('pointerleave', () => {
    hover = null;
    canvas.style.cursor = '';
  });
  canvas.addEventListener('click', event => {
    const id = targetAt(event);
    if (id) activate(id);
  });
  canvas.addEventListener('blur', () => {
    keyboard = null;
  });

  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key.toLowerCase() === 'i' && !event.repeat) {
      event.preventDefault();
      hint();
    }
    if (event.key === 'Escape') cancel();
    if (isEnded()) return;

    const focused = document.activeElement;
    if (event.key === 'Tab' && (focused === canvas || focused === document.body)) {
      const direction = event.shiftKey ? -1 : 1;
      const current = TARGETS.findIndex(target => target.id === keyboard);
      const next = current === -1 ? (event.shiftKey ? TARGETS.length - 1 : 0) : current + direction;
      if (next < 0 || next >= TARGETS.length) return;
      event.preventDefault();
      canvas.focus();
      hover = null;
      keyboard = TARGETS[next].id;
      canvas.setAttribute('aria-label', TARGETS[next].name + '. Press Enter to interact.');
    }
    if ((event.key === 'Enter' || event.key === ' ') && focused === canvas && keyboard) {
      event.preventDefault();
      if (!event.repeat) activate(keyboard);
    }
  });

  return {
    focus: () => keyboard ?? hover,
    reset() {
      hover = null;
      keyboard = null;
      canvas.style.cursor = '';
      canvas.setAttribute('aria-label', 'The keeper’s room. Press Tab to explore.');
    },
  };
}
