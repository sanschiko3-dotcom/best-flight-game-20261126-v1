export function createAudio() {
  let context;
  let oscillator;
  let gain;
  let muted = false;
  return {
    unlock() {
      if (context) return;
      context = new AudioContext();
      oscillator = context.createOscillator();
      gain = context.createGain();
      gain.gain.value = 0.02;
      oscillator.type = 'sawtooth';
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
    },
    update(s) {
      if (!context) return;
      oscillator.frequency.value = 35 + s.throttle * 70;
      gain.gain.value = muted ? 0 : 0.02;
    },
    mute() {
      muted = !muted;
    },
  };
}
