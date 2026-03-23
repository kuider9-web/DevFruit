type SoundType = "collect" | "correct" | "wrong" | "levelup" | "gameover" | "tick";

export function playSound(type: SoundType, muted = false): void {
  if (muted) return;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();

    const tone = (
      freq: number,
      start: number,
      dur: number,
      wave: OscillatorType = "sine",
      vol = 0.22
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = wave;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + start + dur
      );
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur + 0.05);
    };

    switch (type) {
      case "collect":
        tone(880, 0, 0.08, "sine", 0.16);
        break;
      case "correct":
        tone(523, 0, 0.08);
        tone(659, 0.09, 0.08);
        tone(784, 0.18, 0.2);
        break;
      case "wrong":
        tone(280, 0, 0.12, "sawtooth", 0.26);
        tone(180, 0.13, 0.22, "sawtooth", 0.26);
        break;
      case "levelup":
        tone(523, 0, 0.08);
        tone(659, 0.09, 0.08);
        tone(784, 0.18, 0.08);
        tone(1047, 0.27, 0.3);
        break;
      case "gameover":
        tone(380, 0, 0.18, "sawtooth");
        tone(280, 0.2, 0.18, "sawtooth");
        tone(180, 0.4, 0.36, "sawtooth");
        break;
      case "tick":
        tone(600, 0, 0.04, "square", 0.1);
        break;
    }
  } catch {
    // AudioContext non disponible
  }
}
