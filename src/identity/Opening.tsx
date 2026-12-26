import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { reduce } from './useOpening';
import './opening.css';

const paths = ['M1 36 21 2h10L11 36z', 'M16 36 26 19h10L26 36z', 'M30 36 35.4 26.6 30 17.3 35.2 8.3 51 36z'];
const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

// Sample one continuous camera movement, then hand only transform keyframes
// to the compositor. The hinge and keyboard rotate about separate axes.
function orbit() {
  const poses: { transform: string }[] = [];
  const hinge: { transform: string }[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    // Compensate for the extra height of the far corner as the lid rotates
    // past the camera, including in shallow laptop and landscape viewports.

    const turn = smooth((t - 0.055) / 0.88);
    const landing = smooth((t - 0.31) / 0.69);
    const reveal = smooth((t - 0.18) / 0.66);
    const rise =
      0.14 +
      4.28 * smooth((t - 0.23) / 0.65) +
      0.42 * Math.sin(Math.PI * Math.max(0, Math.min(1, (t - 0.38) / 0.43))) ** 2;
    const pitch = -90 + 89.6 * smooth(t / 0.92) ** 0.63;
    const yaw = 180 * (1 - turn) - 5 * Math.sin(Math.PI * landing);
    const scale = 1.035 - 0.373 * smooth(t / 0.35) + 0.338 * landing;

    poses.push({
      transform: `translateY(${rise}em) rotateX(${pitch}deg) rotateY(${yaw}deg) scale3d(${scale}, ${scale}, ${scale})`,
    });
    hinge.push({
      transform:
        'translateY(-5.2em) translateZ(-5.02em) rotateX(' +
        (-88.5 + 92.5 * reveal + 3 * Math.sin(Math.PI * reveal)) +
        'deg)',
    });
  }
  return { poses, hinge };
}
const movement = orbit();

export default function Opening({ end }: { end: () => void }) {
  const reel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = reel.current;
    const projection = document.querySelector('.projection');
    const mark = root?.querySelector<SVGSVGElement>('.opening-mark');
    const device = projection?.querySelector('.case-mechanism');
    const hinge = device?.querySelector('.case-pivot');
    const badge = hinge?.querySelector('.case-back img');
    if (!root || !projection || !mark?.animate || !device || !hinge || !badge) {
      end();
      return;
    }
    const animations: Animation[] = [];
    const tween = (
      element: Element,
      frames: Parameters<Element['animate']>[0],
      delay: number,
      duration: number,
      easing = 'cubic-bezier(.2,.8,.24,1)',
    ) => {
      const a = element.animate(frames, { delay, duration, easing, fill: 'both' });
      animations.push(a);
      return a;
    };
    const fadeIn = [{ opacity: 0 }, { opacity: 1 }];
    const fadeOut = [{ opacity: 1 }, { opacity: 0 }];
    const motion = tween(device, movement.poses, 835, 1970, 'linear');
    tween(hinge, movement.hinge, 835, 1970, 'linear');
    // Measure just once, with the lid closed. The badge and the moving LA
    // share their actual size and position, including on phones and tablets.
    const target = badge.getBoundingClientRect();
    const origin = mark.getBoundingClientRect();
    const dx = target.left + target.width / 2 - origin.left - origin.width / 2;
    const dy = target.top + target.height / 2 - origin.top - origin.height / 2;
    const scale = target.width / origin.width;
    const settle = 'cubic-bezier(.54,.01,.13,1)';
    mark.querySelectorAll('path').forEach((p, i) => {
      const from = ['translate(41%,-75%)', 'translate(-46%,84%)', 'translate(85%,0)'][i];
      tween(
        p,
        [
          { opacity: 0, transform: from },
          { opacity: 1, offset: 0.38 },
          { opacity: 1, transform: 'none' },
        ],
        i * 54,
        426,
      );
    });
    root.querySelectorAll('.opening-echo').forEach((el, i) => {
      tween(
        el,
        [
          { opacity: 0, transform: 'scale(.75)' },
          { opacity: 0.46, offset: 0.3 },
          { opacity: 0, transform: 'scale(2.8)' },
        ],
        i * 67,
        545,
      );
    });
    tween(
      mark,
      [
        { transform: 'translate3d(0,0,0) scale(1)' },
        { transform: 'translate3d(' + dx + 'px,' + dy + 'px,0) scale(' + scale + ')' },
      ],
      416,
      487,
      settle,
    );
    tween(root.querySelector('.opening-black')!, fadeOut, 582, 450, 'cubic-bezier(.56,0,.36,1)');
    tween(badge, fadeIn, 818, 95);
    tween(mark, fadeOut, 832, 90);
    tween(
      device.querySelector('.case-sheen')!,
      [{ transform: 'translate3d(-64%,0,0)' }, { transform: 'translate3d(65%,0,0)' }],
      706,
      1010,
      'ease-in-out',
    );
    tween(projection.querySelector('.studio-lights')!, fadeIn, 785, 1450, 'ease-in-out');
    tween(device.querySelector('.case-panel')!, fadeIn, 1740, 450);
    projection
      .querySelectorAll('.film-step,.feature-note,.projection-desk,.case-phone')
      .forEach((item, i) => {
        tween(
          item,
          [
            { opacity: 0, translate: '0 16px' },
            { opacity: 1, translate: '0 0' },
          ],
          1950 + i * 77,
          520,
        );
      });
    projection.querySelectorAll('.author-credit .autograph path').forEach((p, i) => {
      tween(
        p,
        [{ strokeDashoffset: '1' }, { strokeDashoffset: '0' }],
        2110 + i * 448,
        i ? 214 : 570,
        'ease-in-out',
      );
    });
    tween(root.querySelector('.opening-skip')!, fadeOut, 1940, 240);
    const media = matchMedia(reduce);
    const cancel = () => end();
    const cancelOnKey = (event: KeyboardEvent) => {
      if (['Tab', 'Escape', ' ', 'Enter', 'PageDown', 'ArrowDown'].includes(event.key)) end();
    };
    const interrupt = ['wheel', 'touchstart', 'pointerdown', 'pagehide'] as const;
    interrupt.forEach((event) => window.addEventListener(event, cancel, { passive: true }));
    window.addEventListener('keydown', cancelOnKey);
    media.addEventListener('change', cancel);
    // Changes in browser chrome height should not cut an animation short.
    motion.onfinish = end;
    return () => {
      motion.onfinish = null;
      animations.forEach((a) => a.cancel());
      interrupt.forEach((event) => window.removeEventListener(event, cancel));
      window.removeEventListener('keydown', cancelOnKey);
      media.removeEventListener('change', cancel);
    };
  }, [end]);
  return (
    <div className="opening" ref={reel}>
      <div className="opening-black" />
      {[0, 1, 2, 3].map((i) => (
        <svg aria-hidden="true" key={i} className="opening-echo" viewBox="0 0 52 38">
          {paths.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      ))}
      <svg aria-hidden="true" className="opening-mark" viewBox="0 0 52 38">
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      <button type="button" className="opening-skip" onClick={end}>
        Pular abertura <ArrowRight size={16} />
      </button>
    </div>
  );
}
