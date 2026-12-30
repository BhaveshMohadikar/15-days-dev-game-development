let context,
  master,
  wind,
  last = -1;
export function enable(muted, pitch) {
  if (!window.AudioContext) return;
  if (!context) {
    context = new AudioContext();
    master = context.createGain();
    master.connect(context.destination);
    wind = context.createGain();
    wind.gain.value = 0;
    wind.connect(master);
    const buffer = context.createBuffer(1, context.sampleRate * 3, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let low = 0;
    for (let i = 0; i < samples.length; i++) {
      low = .97 * low + .03 * (Math.random() * 2 - 1);
      samples[i] = low;
    }
    const noise = context.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    noise.playbackRate.value = pitch / 400;
    noise.connect(wind);
    noise.start();
  }
  context.resume();
  master.gain.value = muted ? 0 : .42;
}
export function ambience(active) {
  if (context) wind.gain.setTargetAtTime(active ? .32 : 0, context.currentTime, .08);
}
export function play(effect, pitch) {
  if (!context) return;
  const t = context.currentTime;
  if (t - last < .055 && !['win', 'loss'].includes(effect)) return;
  last = t;
  const [start, end, length] = {
    menu: [1, 1.5, .08],
    action: [.6, 2, .16],
    hit: [.5, .09, .28],
    goal: [1, 3, .3],
    win: [.7, 4, .75],
    loss: [1, .06, .7]
  }[effect];
  const tone = context.createOscillator(),
    volume = context.createGain();
  tone.type = pitch < 350 ? 'triangle' : 'sine';
  tone.frequency.setValueAtTime(pitch * start, t);
  tone.frequency.exponentialRampToValueAtTime(pitch * end, t + length);
  volume.gain.setValueAtTime(.19, t);
  volume.gain.exponentialRampToValueAtTime(.001, t + length);
  tone.connect(volume).connect(master);
  tone.start(t);
  tone.stop(t + length);
}
