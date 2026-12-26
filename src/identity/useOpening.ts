import { createContext, useLayoutEffect, useCallback, useState } from 'react';
export const reduce = '(prefers-reduced-motion: reduce)';
export const OpeningContext = createContext(false);
export function useOpening(home: boolean) {
  // A deep link or a return from a project should take the visitor directly there.
  const [active, setActive] = useState(() => home && !window.location.hash && !matchMedia(reduce).matches);
  const end = useCallback(() => setActive(false), []);
  const replay = useCallback(() => {
    document.querySelector<HTMLElement>('.brand')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!matchMedia(reduce).matches) setActive(true);
  }, []);
  useLayoutEffect(() => {
    if (!home) end();
  }, [home, end]);
  return { active: home && active, replay, end };
}
