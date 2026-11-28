'use client';
import { useEffect, useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';

// The LegalOps demo (74 s, 720p). Nothing is downloaded until it scrolls into view; then it
// plays muted and inline (allowed on iOS and in Instagram's browser) and pauses when it leaves
// the screen. "Ver com som" restarts it with sound and the native controls. With reduced motion
// it never starts by itself: the poster and the play button are shown instead.

const SRC = '/legalops/legalops-demo-720p.mp4';
const SRC_PHONE = '/legalops/legalops-demo-540p.mp4';
const POSTER = '/legalops/legalops-demo-poster.webp';

export function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [withSound, setWithSound] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (reduced && !video.controls) return;
        video.play().then(() => setStarted(true)).catch(() => { /* autoplay blocked: the play button stays */ });
      } else {
        video.pause();
      }
    }, { threshold: 0.35 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function playWithSound() {
    const video = ref.current;
    if (!video) return;
    video.muted = false;
    video.loop = false;
    video.controls = true;
    video.currentTime = 0;
    video.play().catch(() => {});
    setWithSound(true);
    setStarted(true);
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#182848] shadow-[0_40px_80px_-40px_rgba(24,40,72,0.55)] ring-1 ring-[#182848]/10 dark:ring-white/10 md:rounded-3xl">
      <video
        ref={ref}
        className="block aspect-video h-auto w-full"
        poster={POSTER}
        muted
        loop
        playsInline
        preload="none"
        aria-label="Demonstração do LegalOps"
      >
        {/* Phones get the lighter 540p file (about half the data); larger screens the 720p one. */}
        <source src={SRC_PHONE} type="video/mp4" media="(max-width: 640px)" />
        <source src={SRC} type="video/mp4" />
      </video>
      {!withSound && (
        <button
          type="button"
          onClick={playWithSound}
          className="absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-white/95 px-4 text-[14px] font-semibold tracking-[-0.14px] text-[#182848] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)] backdrop-blur transition-colors hover:bg-white md:bottom-5 md:left-5 md:px-5 md:text-[16px]"
        >
          {started ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4 fill-current" aria-hidden="true" />}
          {started ? 'Ver com som' : 'Ver o vídeo'}
        </button>
      )}
    </div>
  );
}
