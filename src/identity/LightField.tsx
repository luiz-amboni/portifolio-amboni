import { memo } from 'react';

// Two sets of independently curved fibres pass behind the device. Only the
// groups move, so a change of project doesn't rebuild paths or a canvas.
export default memo(function LightField() {
  return (
    <svg viewBox="0 0 1600 660" preserveAspectRatio="none" className="light-field" aria-hidden="true">
      <defs>
        <linearGradient id="light-fade">
          <stop stopColor="currentColor" stopOpacity=".18" />
          <stop offset=".2" stopColor="currentColor" />
          <stop offset=".42" stopColor="currentColor" stopOpacity=".03" />
          <stop offset=".6" stopColor="currentColor" stopOpacity=".03" />
          <stop offset=".84" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".25" />
        </linearGradient>
        <linearGradient id="light-tint">
          <stop stopColor="currentColor" stopOpacity=".5" />
          <stop offset=".24" stopColor="white" />
          <stop offset=".45" stopColor="currentColor" stopOpacity="0" />
          <stop offset=".6" stopColor="currentColor" stopOpacity=".1" />
          <stop offset=".79" stopColor="white" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
      </defs>
      {[0, 1].map((layer) => (
        <g key={layer} stroke="url(#light-fade)" fill="none">
          {Array.from({ length: 42 }, (_, j) => {
            const k = j / 41;
            const y = layer ? 565 - 245 * k : 90 + 185 * k;
            const d = layer
              ? `M-10 ${y} C280 ${615 - 280 * k} 317 ${53 + 375 * k} 790 355 S1380 ${409 - 320 * k} 1610 ${520 - 396 * k}`
              : `M-10 ${y} C250 ${75 + 410 * k} 350 ${633 - 170 * k} 780 325 S1390 ${43 + 112 * k} 1610 ${410 - 208 * k}`;
            return (
              <path
                key={j}
                d={d}
                stroke={j === 0 ? 'url(#light-tint)' : undefined}
                strokeWidth={j === 0 ? 1.35 : 0.88}
                opacity={j === 0 ? 0.86 : 0.09 + 0.48 * (1 - k) ** 3}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
});
