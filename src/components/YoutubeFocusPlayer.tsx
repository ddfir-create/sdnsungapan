"use client";

import { useEffect, useRef, useState } from "react";
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      host?: string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
      };
    }
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YoutubeFocusPlayerProps {
  videoId: string;
  title: string;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onClose: () => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function YoutubeFocusPlayer({
  videoId,
  title,
  isFullscreen,
  onToggleFullscreen,
  onClose,
}: YoutubeFocusPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);

  const [ready, setReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isEnded, setIsEnded] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let mounted = true;
    let pollTimer: ReturnType<typeof setInterval> | null = null;

    const initPlayer = () => {
      if (!mounted || !containerRef.current || !window.YT?.Player) return;
      containerRef.current.innerHTML = "";
      const mountEl = document.createElement("div");
      mountEl.className = "h-full w-full";
      containerRef.current.appendChild(mountEl);

      playerRef.current = new window.YT.Player(mountEl, {
        host: "https://www.youtube-nocookie.com",
        videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          disablekb: 1,
          fs: 0,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            if (!mounted) return;
            setReady(true);
            setDuration(event.target.getDuration() || 0);
            setIsMuted(event.target.isMuted());
          },
          onStateChange: (event) => {
            if (!mounted || !window.YT) return;
            const { PLAYING, PAUSED, ENDED } = window.YT.PlayerState;
            if (event.data === PLAYING) {
              setIsPlaying(true);
              setIsEnded(false);
              setDuration(event.target.getDuration() || 0);
            } else if (event.data === PAUSED) {
              setIsPlaying(false);
            } else if (event.data === ENDED) {
              setIsPlaying(false);
              setIsEnded(true);
            }
          },
        },
      });

      pollTimer = setInterval(() => {
        if (!mounted || !playerRef.current) return;
        try {
          setCurrentTime(playerRef.current.getCurrentTime() || 0);
          const d = playerRef.current.getDuration();
          if (d) setDuration(d);
        } catch {
          // ignore before ready
        }
      }, 400);
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initPlayer();
      };
    }

    return () => {
      mounted = false;
      if (pollTimer) clearInterval(pollTimer);
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore cleanup error
      }
      playerRef.current = null;
    };
  }, [videoId]);

  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isEnded) {
      playerRef.current.seekTo(0, true);
      playerRef.current.playVideo();
      setIsEnded(false);
      setIsPlaying(true);
      return;
    }
    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  const toggleMute = () => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute();
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    playerRef.current?.seekTo(val, true);
  };

  return (
    <div
      className={`relative overflow-hidden bg-black shadow-2xl transition-all select-none ${
        isFullscreen ? "h-full w-full rounded-none" : "w-full max-w-4xl rounded-2xl"
      }`}
    >
      {/* Tombol Fullscreen & Close di pojok kanan atas */}
      <div className="absolute right-3 top-3 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="rounded-full bg-slate-900/80 p-2 text-white backdrop-blur-xs transition hover:bg-slate-800"
          aria-label={isFullscreen ? "Keluar layar penuh" : "Layar penuh"}
          title={isFullscreen ? "Keluar layar penuh" : "Layar penuh"}
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-slate-900/80 p-2 text-white backdrop-blur-xs transition hover:bg-red-600"
          aria-label="Tutup video"
          title="Tutup video"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Area Video */}
      <div
        className={
          isFullscreen ? "h-full w-full" : "aspect-video w-full bg-black"
        }
      >
        <div
          ref={containerRef}
          aria-label={title}
          className="h-full w-full [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0"
        />
      </div>

      {/* Pelindung klik agar elemen/rekomendasi YouTube tidak bisa diklik */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Jeda video" : "Putar video"}
        className={`absolute inset-0 z-10 flex items-center justify-center transition ${
          ready && !isPlaying ? "bg-slate-950/75 backdrop-blur-[2px]" : "bg-transparent"
        }`}
      >
        {ready && !isPlaying && (
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-700 text-white shadow-xl transition hover:scale-105">
            {isEnded ? (
              <RotateCcw className="h-7 w-7" />
            ) : (
              <Play className="h-7 w-7 translate-x-0.5" />
            )}
          </span>
        )}
      </button>

      {/* Kontrol Putar Bersih di Bawah (menggantikan bar YouTube) */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pb-3 pt-8 text-white">
        <button
          type="button"
          onClick={togglePlay}
          className="rounded-lg p-1.5 hover:bg-white/15"
          aria-label={isPlaying ? "Jeda" : "Putar"}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
        </button>

        <span className="w-20 shrink-0 text-[11px] font-medium tabular-nums text-slate-200">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <input
          type="range"
          min={0}
          max={duration || 100}
          value={Math.min(currentTime, duration || 100)}
          onChange={handleSeek}
          aria-label="Geser waktu video"
          className="h-1.5 flex-1 cursor-pointer accent-amber-400"
        />

        <button
          type="button"
          onClick={toggleMute}
          className="rounded-lg p-1.5 hover:bg-white/15"
          aria-label={isMuted ? "Nyalakan suara" : "Bisukan suara"}
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
