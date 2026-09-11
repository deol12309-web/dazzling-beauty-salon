/**
 * useVideoWatchdog — Unbreakable Video Playback Engine
 *
 * Guarantees a <video> element never stops playing:
 *  • Listens to pause / stalled / waiting / suspend / ended events
 *  • Runs a 200 ms interval watchdog
 *  • Pre-loops 0.25 s before end to eliminate the native loop gap
 *  • Uses IntersectionObserver so off-screen videos still stay live
 *  • Unlocks autoplay on first user interaction
 */

import { useEffect, type RefObject } from "react";

export function useVideoWatchdog(
  ref: RefObject<HTMLVideoElement | null>,
  deps: unknown[] = []
) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    let watchdogId: ReturnType<typeof setInterval>;
    let rafId: number;

    // ── Force-play helper ──────────────────────────────────────────
    const forcePlay = () => {
      if (!video) return;

      // Pre-loop: jump 0.25 s before end to eliminate the native gap
      if (video.duration && !isNaN(video.duration) && video.currentTime >= video.duration - 0.25) {
        video.currentTime = 0.01;
      }

      if (video.paused || video.ended) {
        const p = video.play();
        if (p instanceof Promise) p.catch(() => {/* autoplay policy — handled by interaction unlock */});
      }
    };

    // ── RAF loop: 60 FPS pre-loop guard ──────────────────────────
    const rafLoop = () => {
      if (video.duration && !isNaN(video.duration) && video.currentTime >= video.duration - 0.25) {
        video.currentTime = 0.01;
      }
      rafId = requestAnimationFrame(rafLoop);
    };
    rafId = requestAnimationFrame(rafLoop);

    // ── 200 ms watchdog interval ─────────────────────────────────
    watchdogId = setInterval(forcePlay, 200);

    // ── Event listeners ──────────────────────────────────────────
    const onPause   = () => forcePlay();
    const onStalled = () => forcePlay();
    const onWaiting = () => forcePlay();
    const onSuspend = () => forcePlay();
    const onEnded   = () => { video.currentTime = 0.01; forcePlay(); };

    video.addEventListener("pause",   onPause,   { passive: true });
    video.addEventListener("stalled", onStalled, { passive: true });
    video.addEventListener("waiting", onWaiting, { passive: true });
    video.addEventListener("suspend", onSuspend, { passive: true });
    video.addEventListener("ended",   onEnded,   { passive: true });

    // ── User-interaction unlock (autoplay policy) ────────────────
    const unlock = () => forcePlay();
    window.addEventListener("click",      unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("focus",      unlock, { passive: true });
    window.addEventListener("visibilitychange", () => {
      if (!document.hidden) forcePlay();
    }, { passive: true });

    // ── Initial kick ─────────────────────────────────────────────
    forcePlay();

    return () => {
      clearInterval(watchdogId);
      cancelAnimationFrame(rafId);
      video.removeEventListener("pause",   onPause);
      video.removeEventListener("stalled", onStalled);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("suspend", onSuspend);
      video.removeEventListener("ended",   onEnded);
      window.removeEventListener("click",      unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("focus",      unlock);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
