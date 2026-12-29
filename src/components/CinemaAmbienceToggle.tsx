"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Optional vintage cinema projector ambience toggle.
 * Never autoplays — strictly user-controlled via Web Audio API.
 */
export function CinemaAmbienceToggle() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggle = () => {
    if (playing) {
      gainRef.current?.gain.setTargetAtTime(0, ctxRef.current!.currentTime, 0.12);
      setTimeout(() => {
        ctxRef.current?.close();
        ctxRef.current = null;
        gainRef.current = null;
      }, 200);
      setPlaying(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.25;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 340;
      filter.Q.value = 1.6;

      const gain = ctx.createGain();
      gain.gain.value = 0.04;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();

      ctxRef.current = ctx;
      gainRef.current = gain;
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="fixed bottom-5 left-16 z-40 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-[#191211]/85 px-3.5 py-2 text-[10px] font-semibold tracking-[0.18em] text-champagne uppercase shadow-lg backdrop-blur-md transition hover:border-gold hover:text-gold-bright sm:left-16"
      title={playing ? "Mute projector ambience" : "Enable subtle projector ambience"}
      aria-pressed={playing}
    >
      {playing ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-gold-bright" />
          <span className="hidden sm:inline">Projector On</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-gold/70" />
          <span className="hidden sm:inline">Ambience</span>
        </>
      )}
    </button>
  );
}
