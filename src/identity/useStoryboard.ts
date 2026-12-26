import { useState, useRef, useEffect } from 'react';
import { reduce } from './useOpening';

// The progress strip is the clock. A hidden page or section pauses the same
// animation instead of adding a new timer on every scroll or scene change.
export function useStoryboard(count: number, duration: number, loop: boolean, disabled = false) {
  const [step, setStep] = useState(() => (!loop && matchMedia(reduce).matches ? count - 1 : 0));
  const [paused, setPaused] = useState(() => matchMedia(reduce).matches);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLSpanElement>(null);
  const clock = useRef<Animation | null>(null);
  const ended = !loop && step === count - 1;
  const playing = !paused && visible && !disabled && !ended;
  useEffect(() => {
    const media = matchMedia(reduce);
    const pref = () => setPaused(media.matches);
    let inside = false;
    const check = () => setVisible(inside && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inside = entry.intersectionRatio >= 0.44;
        check();
      },
      { threshold: [0, 0.44] },
    );
    observer.observe(stage.current!);
    document.addEventListener('visibilitychange', check);
    media.addEventListener('change', pref);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', check);
      media.removeEventListener('change', pref);
    };
  }, []);
  useEffect(() => {
    if (disabled || ended || !meter.current) return;
    const anim = meter.current.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
      duration,
      fill: 'both',
    });
    anim.pause();
    clock.current = anim;
    anim.onfinish = () => setStep((i) => (i + 1) % count);
    return () => {
      anim.onfinish = null;
      anim.cancel();
      clock.current = null;
    };
  }, [count, duration, disabled, ended, step]);
  useEffect(() => {
    if (playing) clock.current?.play();
    else clock.current?.pause();
  }, [playing, step]);
  const toggle = () => {
    if (ended) {
      setStep(0);
      setPaused(false);
    } else setPaused(!paused);
  };
  const seek = (i: number) => {
    if (!loop) setPaused(true);
    if (clock.current && i === step) clock.current.currentTime = 0;
    setStep(Math.min(count - 1, Math.max(0, i)));
  };
  return { stage, meter, step, paused, playing, ended, toggle, seek };
}
