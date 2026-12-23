import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type SoundCue = 'tap' | 'switch' | 'confirm' | 'navigate' | 'hover';

interface SoundContextValue {
  enabled: boolean;
  volume: number;
  toggleSound: () => void;
  setVolume: (volume: number) => void;
  playCue: (cue?: SoundCue) => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

const STORAGE_ENABLED_KEY = 'byral_sound';
const STORAGE_VOLUME_KEY = 'byral_sound_volume';
const DEFAULT_VOLUME = 0.55;

// Warm Fmaj9 / Dmin9 pentatonic voicing (Hz) for cohesive ambient atmosphere & navigation chimes
const PAD_VOICES: ReadonlyArray<{ freq: number; detune: number; type: OscillatorType; gain: number }> = [
  { freq: 87.31, detune: -3, type: 'sine', gain: 0.24 },      // F2 root
  { freq: 130.81, detune: 4, type: 'triangle', gain: 0.11 },  // C3 fifth
  { freq: 164.81, detune: -5, type: 'sine', gain: 0.14 },     // E3 maj7
  { freq: 196.0, detune: 3, type: 'sine', gain: 0.12 },       // G3 ninth
  { freq: 220.0, detune: -2, type: 'triangle', gain: 0.065 }, // A3 third
];

const NAV_CHIME_NOTES = [440.0, 523.25, 659.25, 587.33]; // A4, C5, E5, D5

interface PadEngine {
  oscillators: OscillatorNode[];
  lfos: OscillatorNode[];
  padGain: GainNode;
}

function createHallImpulse(ctx: AudioContext, duration = 1.9, decay = 2.6): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * duration);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const channelData = impulse.getChannelData(ch);
    let prev = 0;
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      // One-pole lowpassed noise for silky, dark studio reverb tail
      const white = (Math.random() * 2 - 1) * env;
      prev = prev * 0.72 + white * 0.28;
      channelData[i] = prev * 0.65;
    }
  }
  return impulse;
}

/**
 * Capa sonora ambiental y táctil opcional:
 * - Apagada por defecto hasta interacción explícita del usuario.
 * - Motor ambient-synth 100% Web Audio API (sin archivos externos).
 * - Bus máster con compresor suave, reverb espacial y control de volumen en Footer.
 */
export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(STORAGE_ENABLED_KEY) === 'on';
  });

  const [volume, setVolumeState] = useState<number>(() => {
    if (typeof window === 'undefined') return DEFAULT_VOLUME;
    const raw = window.localStorage.getItem(STORAGE_VOLUME_KEY);
    const parsed = raw !== null ? Number.parseFloat(raw) : Number.NaN;
    if (!Number.isFinite(parsed)) return DEFAULT_VOLUME;
    return Math.min(1, Math.max(0, parsed));
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const dryBusRef = useRef<GainNode | null>(null);
  const wetBusRef = useRef<GainNode | null>(null);
  const padRef = useRef<PadEngine | null>(null);
  const stopPadTimerRef = useRef<number | null>(null);
  const lastHoverAtRef = useRef<number>(0);
  const navNoteIndexRef = useRef<number>(0);

  const enabledRef = useRef(enabled);
  const volumeRef = useRef(volume);
  enabledRef.current = enabled;
  volumeRef.current = volume;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_ENABLED_KEY, enabled ? 'on' : 'off');
    }
  }, [enabled]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_VOLUME_KEY, volume.toFixed(2));
    }
  }, [volume]);

  const ensureAudioGraph = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(enabledRef.current ? volumeRef.current * 0.85 : 0, ctx.currentTime);

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      compressor.knee.setValueAtTime(18, ctx.currentTime);
      compressor.ratio.setValueAtTime(3.5, ctx.currentTime);
      compressor.attack.setValueAtTime(0.01, ctx.currentTime);
      compressor.release.setValueAtTime(0.22, ctx.currentTime);

      const dryBus = ctx.createGain();
      dryBus.gain.setValueAtTime(1, ctx.currentTime);

      const wetBus = ctx.createGain();
      wetBus.gain.setValueAtTime(0.45, ctx.currentTime);

      const reverbFilter = ctx.createBiquadFilter();
      reverbFilter.type = 'lowpass';
      reverbFilter.frequency.setValueAtTime(1950, ctx.currentTime);

      const convolver = ctx.createConvolver();
      convolver.buffer = createHallImpulse(ctx);

      dryBus.connect(masterGain);
      wetBus.connect(reverbFilter);
      reverbFilter.connect(convolver);
      convolver.connect(masterGain);

      masterGain.connect(compressor);
      compressor.connect(ctx.destination);

      audioCtxRef.current = ctx;
      masterGainRef.current = masterGain;
      dryBusRef.current = dryBus;
      wetBusRef.current = wetBus;
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }

    return {
      ctx: audioCtxRef.current,
      masterGain: masterGainRef.current!,
      dryBus: dryBusRef.current!,
      wetBus: wetBusRef.current!,
    };
  }, []);

  const stopAmbientPad = useCallback((immediate = false) => {
    const pad = padRef.current;
    const ctx = audioCtxRef.current;
    if (!pad || !ctx) return;

    if (stopPadTimerRef.current) {
      window.clearTimeout(stopPadTimerRef.current);
      stopPadTimerRef.current = null;
    }

    const now = ctx.currentTime;
    try {
      pad.padGain.gain.cancelScheduledValues(now);
      pad.padGain.gain.setTargetAtTime(0.0001, now, immediate ? 0.03 : 0.22);
    } catch {
      // Ignore
    }

    const cleanup = () => {
      pad.oscillators.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore
        }
      });
      pad.lfos.forEach((lfo) => {
        try {
          lfo.stop();
          lfo.disconnect();
        } catch {
          // Ignore
        }
      });
      try {
        pad.padGain.disconnect();
      } catch {
        // Ignore
      }
      if (padRef.current === pad) {
        padRef.current = null;
      }
    };

    if (immediate) {
      cleanup();
    } else {
      stopPadTimerRef.current = window.setTimeout(cleanup, 750);
    }
  }, []);

  const startAmbientPad = useCallback(() => {
    const graph = ensureAudioGraph();
    if (!graph) return;
    const { ctx, dryBus, wetBus } = graph;

    if (stopPadTimerRef.current) {
      window.clearTimeout(stopPadTimerRef.current);
      stopPadTimerRef.current = null;
    }

    const now = ctx.currentTime;

    if (padRef.current) {
      padRef.current.padGain.gain.cancelScheduledValues(now);
      padRef.current.padGain.gain.setTargetAtTime(0.16, now, 0.45);
      return;
    }

    try {
      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.setTargetAtTime(0.16, now, 0.65);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(440, now);
      filter.Q.setValueAtTime(0.75, now);

      // Slow organic cutoff sweep LFO (0.055 Hz)
      const filterLfo = ctx.createOscillator();
      const filterLfoDepth = ctx.createGain();
      filterLfo.type = 'sine';
      filterLfo.frequency.setValueAtTime(0.055, now);
      filterLfoDepth.gain.setValueAtTime(175, now);
      filterLfo.connect(filterLfoDepth);
      filterLfoDepth.connect(filter.frequency);
      filterLfo.start(now);

      // Gentle breathing amplitude LFO (0.04 Hz)
      const ampLfo = ctx.createOscillator();
      const ampLfoDepth = ctx.createGain();
      ampLfo.type = 'sine';
      ampLfo.frequency.setValueAtTime(0.04, now);
      ampLfoDepth.gain.setValueAtTime(0.028, now);
      ampLfo.connect(ampLfoDepth);
      ampLfoDepth.connect(padGain.gain);
      ampLfo.start(now);

      const padDry = ctx.createGain();
      padDry.gain.setValueAtTime(0.28, now);
      const padWet = ctx.createGain();
      padWet.gain.setValueAtTime(0.85, now);

      filter.connect(padGain);
      padGain.connect(padDry);
      padGain.connect(padWet);
      padDry.connect(dryBus);
      padWet.connect(wetBus);

      const oscillators = PAD_VOICES.map((voice) => {
        const osc = ctx.createOscillator();
        const vGain = ctx.createGain();
        osc.type = voice.type;
        osc.frequency.setValueAtTime(voice.freq, now);
        osc.detune.setValueAtTime(voice.detune, now);
        vGain.gain.setValueAtTime(voice.gain, now);
        osc.connect(vGain);
        vGain.connect(filter);
        osc.start(now);
        return osc;
      });

      padRef.current = {
        oscillators,
        lfos: [filterLfo, ampLfo],
        padGain,
      };
    } catch {
      // Ignore autoplay restrictions before user gesture
    }
  }, [ensureAudioGraph]);

  // Sync master gain whenever enabled or volume changes
  useEffect(() => {
    const ctx = audioCtxRef.current;
    const masterGain = masterGainRef.current;
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      const target = enabled ? volume * 0.85 : 0;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(target, now, 0.08);
    }

    if (enabled && volume > 0) {
      // Note: if already granted user gesture (or resuming persisted preference after first interaction), start pad
      if (audioCtxRef.current) {
        startAmbientPad();
      }
    } else {
      stopAmbientPad(false);
    }
  }, [enabled, volume, startAmbientPad, stopAmbientPad]);

  // Duck smoothly when browser tab goes to background
  useEffect(() => {
    const onVisibility = () => {
      const ctx = audioCtxRef.current;
      const masterGain = masterGainRef.current;
      if (!ctx || !masterGain) return;
      const now = ctx.currentTime;
      const target = document.hidden || !enabledRef.current ? 0 : volumeRef.current * 0.85;
      masterGain.gain.setTargetAtTime(target, now, 0.25);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // If persisted as "on", unlock cleanly on the user's first pointer/key gesture
  useEffect(() => {
    if (!enabled || volume <= 0) return;
    const unlockOnGesture = () => {
      if (enabledRef.current && volumeRef.current > 0) {
        startAmbientPad();
      }
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, [enabled, volume, startAmbientPad]);

  useEffect(() => {
    return () => {
      stopAmbientPad(true);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopAmbientPad]);

  const playCue = useCallback(
    (cue: SoundCue = 'tap') => {
      if (!enabledRef.current || volumeRef.current <= 0) return;

      if (cue === 'hover') {
        const nowMs = performance.now();
        if (nowMs - lastHoverAtRef.current < 95) return;
        lastHoverAtRef.current = nowMs;
      }

      const graph = ensureAudioGraph();
      if (!graph) return;
      const { ctx, dryBus, wetBus } = graph;

      // Ensure ambient pad is running if AudioContext just unlocked
      if (!padRef.current) {
        startAmbientPad();
      }

      try {
        const now = ctx.currentTime;

        if (cue === 'hover') {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          const wetSend = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(659.25, now); // E5
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1450, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.018, now + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

          wetSend.gain.setValueAtTime(0.4, now);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(dryBus);
          gain.connect(wetSend);
          wetSend.connect(wetBus);

          osc.start(now);
          osc.stop(now + 0.095);
        } else if (cue === 'tap') {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          const wetSend = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.055);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1250, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.042, now + 0.006);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

          wetSend.gain.setValueAtTime(0.35, now);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(dryBus);
          gain.connect(wetSend);
          wetSend.connect(wetBus);

          osc.start(now);
          osc.stop(now + 0.085);
        } else if (cue === 'switch') {
          const osc = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          const wetSend = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(392.0, now);
          osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.075);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1500, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.045, now + 0.008);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

          wetSend.gain.setValueAtTime(0.55, now);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(dryBus);
          gain.connect(wetSend);
          wetSend.connect(wetBus);

          osc.start(now);
          osc.stop(now + 0.13);
        } else if (cue === 'navigate') {
          const baseFreq = NAV_CHIME_NOTES[navNoteIndexRef.current % NAV_CHIME_NOTES.length];
          navNoteIndexRef.current += 1;

          const voiceOsc1 = ctx.createOscillator();
          const voiceOsc2 = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          const gain = ctx.createGain();
          const wetSend = ctx.createGain();

          voiceOsc1.type = 'sine';
          voiceOsc1.frequency.setValueAtTime(baseFreq, now);
          voiceOsc2.type = 'triangle';
          voiceOsc2.frequency.setValueAtTime(baseFreq * 1.5, now); // soft fifth overtone

          const overtoneGain = ctx.createGain();
          overtoneGain.gain.setValueAtTime(0.28, now);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1600, now);
          filter.frequency.exponentialRampToValueAtTime(620, now + 0.42);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.055, now + 0.018);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);

          wetSend.gain.setValueAtTime(0.8, now);

          voiceOsc1.connect(filter);
          voiceOsc2.connect(overtoneGain);
          overtoneGain.connect(filter);
          filter.connect(gain);
          gain.connect(dryBus);
          gain.connect(wetSend);
          wetSend.connect(wetBus);

          voiceOsc1.start(now);
          voiceOsc2.start(now);
          voiceOsc1.stop(now + 0.46);
          voiceOsc2.stop(now + 0.46);
        } else {
          // confirm: lush 3-note ambient arpeggio (F4 -> A4 -> C5)
          const notes = [349.23, 440.0, 523.25];
          notes.forEach((freq, idx) => {
            const start = now + idx * 0.052;
            const osc = ctx.createOscillator();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();
            const wetSend = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, start);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1850, start);

            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.linearRampToValueAtTime(0.048, start + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);

            wetSend.gain.setValueAtTime(0.75, start);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(dryBus);
            gain.connect(wetSend);
            wetSend.connect(wetBus);

            osc.start(start);
            osc.stop(start + 0.36);
          });
        }
      } catch {
        // Ignore browser audio policy restrictions cleanly
      }
    },
    [ensureAudioGraph, startAmbientPad]
  );

  const toggleSound = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) {
        if (volumeRef.current <= 0.02) {
          setVolumeState(DEFAULT_VOLUME);
          volumeRef.current = DEFAULT_VOLUME;
        }
        const graph = ensureAudioGraph();
        if (graph) {
          const { ctx, masterGain, dryBus, wetBus } = graph;
          const now = ctx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setTargetAtTime(volumeRef.current * 0.85, now, 0.06);
          startAmbientPad();

          // Soft welcome ambient interval
          try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(523.25, now + 0.14);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.045, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
            osc.connect(gain);
            gain.connect(dryBus);
            gain.connect(wetBus);
            osc.start(now);
            osc.stop(now + 0.3);
          } catch {
            // Ignore
          }
        }
      }
      return next;
    });
  }, [ensureAudioGraph, startAmbientPad]);

  const setVolume = useCallback(
    (nextRaw: number) => {
      const clamped = Math.min(1, Math.max(0, nextRaw));
      setVolumeState(clamped);
      volumeRef.current = clamped;

      if (clamped > 0 && !enabledRef.current) {
        setEnabled(true);
        enabledRef.current = true;
        ensureAudioGraph();
        startAmbientPad();
      } else if (clamped === 0 && enabledRef.current) {
        setEnabled(false);
        enabledRef.current = false;
      }

      const ctx = audioCtxRef.current;
      const masterGain = masterGainRef.current;
      if (ctx && masterGain) {
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(enabledRef.current ? clamped * 0.85 : 0, now, 0.04);
      }
    },
    [ensureAudioGraph, startAmbientPad]
  );

  return (
    <SoundContext.Provider value={{ enabled, volume, toggleSound, setVolume, playCue }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    return {
      enabled: false,
      volume: DEFAULT_VOLUME,
      toggleSound: () => {},
      setVolume: () => {},
      playCue: () => {},
    };
  }
  return ctx;
}
