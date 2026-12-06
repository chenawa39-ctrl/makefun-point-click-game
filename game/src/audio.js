export function createAudio() {
  let context;
  let master;
  let rain;
  let muted = false;

  function noise(seconds) {
    const buffer = context.createBuffer(1, Math.floor(context.sampleRate * seconds), context.sampleRate);
    const samples = buffer.getChannelData(0);
    let seed = 1471;
    for (let i = 0; i < samples.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      samples[i] = seed / 2147483648 - 1;
    }
    return buffer;
  }

  function start() {
    if (muted || !window.AudioContext) return false;
    if (!context) {
      context = new AudioContext();
      master = context.createGain();
      master.gain.value = .45;
      master.connect(context.destination);
      rain = noise(3);
      const loop = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const volume = context.createGain();
      loop.buffer = rain;
      loop.loop = true;
      filter.type = 'lowpass';
      filter.frequency.value = 780;
      volume.gain.value = .15;
      loop.connect(filter).connect(volume).connect(master);
      loop.start();
    }
    if (context.state === 'suspended') context.resume().catch(() => {});
    return true;
  }

  function tone(frequency, startAt, length, level, type) {
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    volume.gain.setValueAtTime(.001, startAt);
    volume.gain.exponentialRampToValueAtTime(level, startAt + .012);
    volume.gain.exponentialRampToValueAtTime(.001, startAt + length);
    oscillator.connect(volume).connect(master);
    oscillator.start(startAt);
    oscillator.stop(startAt + length + .02);
  }

  function whoosh(now) {
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const volume = context.createGain();
    source.buffer = rain;
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1500, now);
    filter.frequency.exponentialRampToValueAtTime(180, now + .48);
    volume.gain.setValueAtTime(.001, now);
    volume.gain.exponentialRampToValueAtTime(.35, now + .05);
    volume.gain.exponentialRampToValueAtTime(.001, now + .54);
    source.connect(filter).connect(volume).connect(master);
    source.start(now);
    source.stop(now + .55);
  }

  return {
    gesture: start,
    toggle() {
      muted = !muted;
      if (context) master.gain.setTargetAtTime(muted ? 0 : .45, context.currentTime, .025);
      if (!muted) start();
      return muted;
    },
    play(sound) {
      if (!sound || !start()) return;
      const now = context.currentTime;
      if (sound === 'click') tone(186, now, .08, .095, 'triangle');
      if (sound === 'chime') {
        tone(440, now, .45, .09, 'sine');
        tone(660, now + .085, .44, .055, 'sine');
      }
      if (sound === 'whoosh') whoosh(now);
    },
  };
}
