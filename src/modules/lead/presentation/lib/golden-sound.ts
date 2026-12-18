/**
 * Sonido "dorado" sintetizado con Web Audio API (sin archivos externos):
 * arpegio brillante ascendente + destello agudo, tipo campanilla de premio.
 * Se invoca dentro del click del usuario para cumplir autoplay policy.
 */
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  if (!audioContext || audioContext.state === 'closed') {
    audioContext = new Ctor();
  }
  return audioContext;
}

export function playGoldenSound(): void {
  try {
    const context = getAudioContext();
    if (!context) return;

    if (context.state === 'suspended') {
      void context.resume();
    }

    const now = context.currentTime;
    const output = context.createGain();
    output.gain.value = 0.16;
    output.connect(context.destination);

    // Arpegio ascendente C6 · E6 · G6 · B6 · C7
    const notes = [1046.5, 1318.51, 1567.98, 1975.53, 2093.0];
    notes.forEach((frequency, index) => {
      const start = now + index * 0.065;
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(frequency, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.9, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);

      oscillator.connect(gain);
      gain.connect(output);
      oscillator.start(start);
      oscillator.stop(start + 0.9);
    });

    // Destello agudo final
    const shimmerStart = now + 0.36;
    const shimmer = context.createOscillator();
    const shimmerGain = context.createGain();
    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(4186, shimmerStart);
    shimmer.frequency.exponentialRampToValueAtTime(5274, shimmerStart + 0.25);
    shimmerGain.gain.setValueAtTime(0.0001, shimmerStart);
    shimmerGain.gain.linearRampToValueAtTime(0.35, shimmerStart + 0.03);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, shimmerStart + 0.6);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(output);
    shimmer.start(shimmerStart);
    shimmer.stop(shimmerStart + 0.65);
  } catch {
    // Navegador sin Web Audio o bloqueo de audio: el modal abre igual.
  }
}
