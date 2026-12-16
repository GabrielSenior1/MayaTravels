"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX, X } from "lucide-react";

export function MacondoAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || dismissed) return;

    audio.volume = 0.72;
    let cleanedUp = false;

    const tryPlay = () => {
      if (cleanedUp || !audioRef.current) return;
      const promise = audioRef.current.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            if (!cleanedUp) setPlaying(true);
          })
          .catch(() => {
            // Browser blocked autoplay before first gesture: start on first interaction
            const resumeOnGesture = () => {
              if (cleanedUp || !audioRef.current) return;
              audioRef.current
                .play()
                .then(() => setPlaying(true))
                .catch(() => {});
              window.removeEventListener("pointerdown", resumeOnGesture);
              window.removeEventListener("keydown", resumeOnGesture);
            };
            window.addEventListener("pointerdown", resumeOnGesture, { once: true });
            window.addEventListener("keydown", resumeOnGesture, { once: true });
          });
      }
    };

    tryPlay();

    return () => {
      cleanedUp = true;
      audio.pause();
    };
  }, [dismissed]);

  if (dismissed) return null;

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  const handleClose = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setPlaying(false);
    setDismissed(true);
  };

  return (
    <aside
      aria-label="Reproductor musical de la Ruta Macondo"
      className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)] sm:max-w-sm rounded-2xl bg-[#052348]/95 backdrop-blur-md text-[#FAF4EA] border border-[#DFAC4A]/55 shadow-2xl px-3.5 py-2.5 flex items-center gap-3"
    >
      <audio
        ref={audioRef}
        src="/media/macondo/cancion-macondo.mp3"
        loop
        preload="auto"
      />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "Pausar canción de Macondo" : "Reproducir canción de Macondo"}
        className="min-w-[44px] min-h-[44px] rounded-full bg-[#DFAC4A] text-[#072F5F] hover:bg-[#C68B2C] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
      >
        {playing ? (
          <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
        ) : (
          <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-[11px] font-mono-data text-[#DFAC4A]">
          <Music className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {playing ? "Sonando en ruta" : "Música de ruta"}
          </span>
        </div>
        <p className="font-display text-sm font-semibold text-[#FAF4EA] truncate leading-snug">
          Mi Mágico Macondo
        </p>
      </div>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Activar sonido" : "Silenciar audio"}
        className="min-w-[40px] min-h-[40px] rounded-full hover:bg-[#0B4D94] text-[#FAF4EA]/85 hover:text-[#DFAC4A] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
      >
        {muted ? (
          <VolumeX className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Volume2 className="w-4 h-4" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={handleClose}
        aria-label="Cerrar reproductor de audio"
        title="Cerrar audio"
        className="min-w-[40px] min-h-[40px] rounded-full hover:bg-[#0B4D94] text-[#FAF4EA]/75 hover:text-[#FAF4EA] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </aside>
  );
}
