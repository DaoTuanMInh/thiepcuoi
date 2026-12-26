'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Disc, VolumeX } from 'lucide-react';
import { serifFont } from '@/lib/fonts';

interface BackgroundMusicProps {
  audioUrl?: string;
  songTitle?: string;
}

export default function BackgroundMusic({
  audioUrl = '/music/beautiful-in-white.mp3',
  songTitle = 'Beautiful In White',
}: BackgroundMusicProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const userPausedRef = useRef(false);
  const isUnlockingRef = useRef(false);

  const clearFade = useCallback(() => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const playWithFadeIn = useCallback((): Promise<boolean> => {
    const audio = audioRef.current;
    if (!audio) return Promise.resolve(false);
    if (!audio.paused) {
      setIsPlaying(true);
      return Promise.resolve(true);
    }

    clearFade();
    audio.muted = false;
    audio.volume = 0.25;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      return playPromise
        .then(() => {
          setIsPlaying(true);
          let vol = 0.25;
          const targetVol = 0.75;
          const step = 0.05;
          fadeIntervalRef.current = setInterval(() => {
            if (!audioRef.current || audioRef.current.paused) {
              clearFade();
              return;
            }
            vol = Math.min(vol + step, targetVol);
            audioRef.current.volume = vol;
            if (vol >= targetVol) {
              clearFade();
            }
          }, 70);
          return true;
        })
        .catch(() => {
          setIsPlaying(false);
          return false;
        });
    }

    setIsPlaying(true);
    audio.volume = 0.75;
    return Promise.resolve(true);
  }, [clearFade]);

  const pauseAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();
    audio.pause();
    setIsPlaying(false);
  }, [clearFade]);

  // Dọn dẹp fade timer chỉ khi component unmount
  useEffect(() => {
    return () => {
      clearFade();
    };
  }, [clearFade]);

  // Thử tự động phát ngay khi mở thiệp; bắt toàn bộ thao tác lướt/chạm/nhấn (kể cả touchend trên iOS/Android & wheel/scroll)
  useEffect(() => {
    let unlocked = false;
    const gestureEvents: (keyof WindowEventMap)[] = [
      'touchstart',
      'touchend',
      'pointerdown',
      'pointerup',
      'mousedown',
      'click',
      'keydown',
      'wheel',
      'scroll',
    ];

    const removeGestureListeners = () => {
      gestureEvents.forEach((evt) => {
        window.removeEventListener(evt, handleGesture, true);
      });
    };

    const handleGesture = (e: Event) => {
      if (unlocked || userPausedRef.current || isUnlockingRef.current) return;
      const target = e.target as HTMLElement | null;
      // Không tranh sự kiện với chính nút bật/tắt nhạc
      if (target?.closest?.('#wedding-music-btn')) return;

      const audio = audioRef.current;
      if (!audio) return;
      if (!audio.paused) {
        unlocked = true;
        removeGestureListeners();
        return;
      }

      isUnlockingRef.current = true;
      playWithFadeIn()
        .then((ok) => {
          if (ok) {
            unlocked = true;
            removeGestureListeners();
          }
        })
        .finally(() => {
          isUnlockingRef.current = false;
        });
    };

    // Đăng ký lắng nghe ngay từ đầu ở pha capture để không bỏ lỡ cú lướt đầu tiên
    gestureEvents.forEach((evt) => {
      window.addEventListener(evt, handleGesture, { capture: true, passive: true });
    });

    // Đồng thời thử tự phát ngay khi vừa mở trang
    playWithFadeIn().then((ok) => {
      if (ok) {
        unlocked = true;
        removeGestureListeners();
      }
    });

    return () => {
      removeGestureListeners();
    };
  }, [playWithFadeIn]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      pauseAudio();
    } else {
      userPausedRef.current = false;
      playWithFadeIn();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        preload="auto"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <style jsx global>{`
        @keyframes discRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes eqWave1 {
          0%, 100% { height: 4px; }
          50% { height: 15px; }
        }
        @keyframes eqWave2 {
          0%, 100% { height: 14px; }
          50% { height: 5px; }
        }
        @keyframes eqWave3 {
          0%, 100% { height: 6px; }
          50% { height: 16px; }
        }
        @keyframes eqWave4 {
          0%, 100% { height: 12px; }
          50% { height: 4px; }
        }
      `}</style>

      <div className="fixed top-3.5 left-3.5 sm:top-5 sm:left-5 z-50 select-none animate-in fade-in duration-500">
        <button
          id="wedding-music-btn"
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Tạm dừng nhạc cưới' : 'Bật nhạc cưới'}
          className={`${serifFont.className} group flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-[#FFF5F8]/92 hover:bg-[#FFF5F8] text-[#9D2B4C] border border-[#9D2B4C]/30 shadow-[0_4px_18px_rgba(157,43,76,0.2)] backdrop-blur-md active:scale-95 transition-all cursor-pointer`}
        >
          <div className="relative flex items-center justify-center">
            {isPlaying ? (
              <Disc
                size={16}
                style={{ animation: 'discRotate 3.6s linear infinite' }}
                className="text-[#9D2B4C]"
              />
            ) : (
              <VolumeX size={16} className="text-[#9A4863]" />
            )}
          </div>

          {isPlaying ? (
            <div className="flex items-end gap-[2px] h-[16px] px-0.5">
              <span
                style={{ animation: 'eqWave1 0.65s ease-in-out infinite' }}
                className="w-[2.5px] bg-[#9D2B4C] rounded-full inline-block"
              />
              <span
                style={{ animation: 'eqWave2 0.85s ease-in-out infinite 0.15s' }}
                className="w-[2.5px] bg-[#D96E92] rounded-full inline-block"
              />
              <span
                style={{ animation: 'eqWave3 0.75s ease-in-out infinite 0.3s' }}
                className="w-[2.5px] bg-[#9D2B4C] rounded-full inline-block"
              />
              <span
                style={{ animation: 'eqWave4 0.95s ease-in-out infinite 0.45s' }}
                className="w-[2.5px] bg-[#D96E92] rounded-full inline-block"
              />
            </div>
          ) : (
            <div className="flex items-center gap-[2px] h-[16px] px-0.5">
              <span className="w-[2.5px] h-[3px] bg-[#D29BB0] rounded-full inline-block" />
              <span className="w-[2.5px] h-[3px] bg-[#D29BB0] rounded-full inline-block" />
              <span className="w-[2.5px] h-[3px] bg-[#D29BB0] rounded-full inline-block" />
              <span className="w-[2.5px] h-[3px] bg-[#D29BB0] rounded-full inline-block" />
            </div>
          )}

          <span className="text-[11.5px] sm:text-[12.5px] font-semibold tracking-tight whitespace-nowrap">
            {isPlaying ? songTitle : 'Bật nhạc'}
          </span>
        </button>
      </div>
    </>
  );
}
