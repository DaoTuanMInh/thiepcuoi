'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Pause, Play, ChevronsDown } from 'lucide-react';
import { serifFont } from '@/lib/fonts';

const SCROLL_SPEED_PX_PER_SEC = 46;
const IDLE_RESUME_DELAY_MS = 2600;

export default function AutoScrollController() {
  const [gateOpened, setGateOpened] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);

  const isManuallyPausedRef = useRef(false);
  const isInteractingRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isGateOpenedRef = useRef(false);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const subPixelAccumulatorRef = useRef(0);

  useEffect(() => {
    isManuallyPausedRef.current = isManuallyPaused;
  }, [isManuallyPaused]);

  const pauseLoop = useCallback(() => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    lastTimeRef.current = null;
    setIsAutoScrolling(false);
  }, []);

  const step = useCallback((timestamp: number) => {
    if (
      isManuallyPausedRef.current ||
      isInteractingRef.current ||
      isTouchingRef.current ||
      !isGateOpenedRef.current
    ) {
      lastTimeRef.current = null;
      return;
    }

    const activeEl = document.activeElement;
    if (
      activeEl &&
      (activeEl.tagName === 'INPUT' ||
        activeEl.tagName === 'TEXTAREA' ||
        activeEl.tagName === 'SELECT')
    ) {
      lastTimeRef.current = null;
      return;
    }

    if (document.querySelector('[role="dialog"]')) {
      lastTimeRef.current = null;
      return;
    }

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 8) {
      lastTimeRef.current = null;
      setIsAutoScrolling(false);
      setIsHolding(false);
      return;
    }

    if (lastTimeRef.current !== null) {
      const deltaMs = Math.min(timestamp - lastTimeRef.current, 60);
      const toScroll = (SCROLL_SPEED_PX_PER_SEC * deltaMs) / 1000;
      subPixelAccumulatorRef.current += toScroll;

      if (subPixelAccumulatorRef.current >= 1) {
        const px = Math.floor(subPixelAccumulatorRef.current);
        window.scrollBy(0, px);
        subPixelAccumulatorRef.current -= px;
      }
    }

    lastTimeRef.current = timestamp;
    rafIdRef.current = requestAnimationFrame(step);
  }, []);

  const startLoop = useCallback(() => {
    if (!isGateOpenedRef.current) return;
    if (isManuallyPausedRef.current) return;
    if (isInteractingRef.current || isTouchingRef.current) return;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 8) return;

    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }
    lastTimeRef.current = null;
    setIsAutoScrolling(true);
    setIsHolding(false);
    rafIdRef.current = requestAnimationFrame(step);
  }, [step]);

  const handleUserActivity = useCallback(() => {
    if (isManuallyPausedRef.current) return;

    isInteractingRef.current = true;
    setIsHolding(true);
    pauseLoop();

    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }

    if (isTouchingRef.current) {
      return;
    }

    idleTimerRef.current = setTimeout(() => {
      if (isTouchingRef.current) return;
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.tagName === 'SELECT')
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) {
        return;
      }

      isInteractingRef.current = false;
      setIsHolding(false);
      startLoop();
    }, IDLE_RESUME_DELAY_MS);
  }, [pauseLoop, startLoop]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
    }
  }, []);

  // Bắt đầu tự động cuộn êm ái sau khi hiệu ứng hoa & chữ ở Slide 1 hiện ra hoàn tất (~2.4s)
  useEffect(() => {
    const startTimer = setTimeout(() => {
      setGateOpened(true);
      isGateOpenedRef.current = true;
      startLoop();
    }, 2400);

    return () => {
      clearTimeout(startTimer);
    };
  }, [startLoop]);

  useEffect(() => {
    const onTouchStart = () => {
      isTouchingRef.current = true;
      handleUserActivity();
    };

    const onTouchMove = () => {
      isTouchingRef.current = true;
      handleUserActivity();
    };

    const onTouchEnd = () => {
      isTouchingRef.current = false;
      handleUserActivity();
    };

    const onWheel = () => {
      handleUserActivity();
    };

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest('#auto-scroll-toggle-btn')) {
        return;
      }
      handleUserActivity();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        [
          'ArrowDown',
          'ArrowUp',
          'PageDown',
          'PageUp',
          'Space',
          'Home',
          'End',
        ].includes(e.code)
      ) {
        handleUserActivity();
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        isInteractingRef.current = true;
        setIsHolding(true);
        pauseLoop();
        if (idleTimerRef.current) {
          clearTimeout(idleTimerRef.current);
          idleTimerRef.current = null;
        }
      }
    };

    const onFocusOut = () => {
      handleUserActivity();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        pauseLoop();
      } else {
        handleUserActivity();
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [handleUserActivity, pauseLoop]);

  const handleToggle = () => {
    if (isManuallyPaused) {
      isManuallyPausedRef.current = false;
      setIsManuallyPaused(false);
      isInteractingRef.current = false;
      setIsHolding(false);
      startLoop();
    } else {
      isManuallyPausedRef.current = true;
      setIsManuallyPaused(true);
      setIsHolding(false);
      pauseLoop();
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    }
  };

  if (!gateOpened) return null;

  return (
    <div className="fixed bottom-5 right-4 z-40 select-none animate-in fade-in duration-500">
      <button
        id="auto-scroll-toggle-btn"
        type="button"
        onClick={handleToggle}
        aria-label={
          isManuallyPaused
            ? 'Bật tự động cuộn thiệp'
            : 'Tạm dừng tự động cuộn thiệp'
        }
        className={`${serifFont.className} group flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF5F8]/92 hover:bg-[#FFF5F8] text-[#9D2B4C] border border-[#9D2B4C]/30 shadow-[0_4px_16px_rgba(157,43,76,0.2)] backdrop-blur-md active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B64266]/45 transition-all text-[12px] font-semibold cursor-pointer`}
      >
        {isManuallyPaused ? (
          <>
            <Play size={13} className="fill-[#9D2B4C]" />
            <span>Tự cuộn: Tắt</span>
          </>
        ) : isHolding ? (
          <>
            <Pause size={13} className="fill-[#9D2B4C]" />
            <span className="text-[#82203E]">Đang giữ</span>
          </>
        ) : isAutoScrolling ? (
          <>
            <Pause size={13} className="fill-[#9D2B4C] opacity-80" />
            <span className="flex items-center gap-0.5">
              <span>Đang cuộn</span>
              <ChevronsDown size={14} className="animate-bounce" />
            </span>
          </>
        ) : (
          <>
            <Play size={13} className="fill-[#9D2B4C]" />
            <span>Tự cuộn</span>
          </>
        )}
      </button>
    </div>
  );
}
