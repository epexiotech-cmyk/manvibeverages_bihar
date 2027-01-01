import { useEffect, useRef, useState } from 'react';

interface ClickSplash {
  id: number;
  x: number;
  y: number;
}

/**
 * Desktop-only (@media (pointer: fine)) custom cursor styled as a sleek
 * miniature 3D-shaded Aquaessence water bottle with spring lag, directional
 * tilt, and a click ripple ring. Hidden on touch/mobile devices.
 */
export function WaterBottleCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [splashes, setSplashes] = useState<ClickSplash[]>([]);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const currentTilt = useRef(0);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      setEnabled(finePointerQuery.matches && !reducedMotionQuery.matches);
    };

    updateEnabled();
    finePointerQuery.addEventListener('change', updateEnabled);
    reducedMotionQuery.addEventListener('change', updateEnabled);

    return () => {
      finePointerQuery.removeEventListener('change', updateEnabled);
      reducedMotionQuery.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add('custom-bottle-cursor');

    let animationFrameId = 0;
    let splashCounter = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetPos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]')
      );
      setIsInteractive(interactive);
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const onMouseDown = (e: MouseEvent) => {
      const id = ++splashCounter;
      setSplashes((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setSplashes((prev) => prev.filter((item) => item.id !== id));
      }, 550);
    };

    const animate = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;

      currentPos.current.x += dx * 0.22;
      currentPos.current.y += dy * 0.22;

      const targetTilt = Math.max(-18, Math.min(18, dx * 0.65));
      currentTilt.current += (targetTilt - currentTilt.current) * 0.2;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) rotate(${currentTilt.current.toFixed(2)}deg)`;
      }

      animationFrameId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mousedown', onMouseDown, { passive: true });

    animationFrameId = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('custom-bottle-cursor');
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  return (
    <>
      {/* Expanding Click Ripple Rings */}
      {splashes.map((splash) => (
        <span
          key={splash.id}
          aria-hidden="true"
          style={{ left: splash.x, top: splash.y }}
          className="pointer-events-none fixed z-[9998] -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full border-2 border-aqua-sky/70 animate-ping"
        />
      ))}

      {/* Miniature 3D-Shaded Aquaessence Bottle Cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] -ml-3 -mt-2 transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`transition-transform duration-150 ease-out ${
            isInteractive ? 'scale-125' : 'scale-100'
          }`}
        >
          <svg
            width="28"
            height="42"
            viewBox="0 0 28 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_4px_10px_rgba(11,59,140,0.35)]"
          >
            <defs>
              <linearGradient id="bottleBodyGrad" x1="4" y1="10" x2="24" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="40%" stopColor="#BAE6FD" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.92" />
              </linearGradient>
              <linearGradient id="bottleCapGrad" x1="9" y1="2" x2="19" y2="8" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E40AF" />
                <stop offset="100%" stopColor="#072761" />
              </linearGradient>
              <linearGradient id="bottleLabelGrad" x1="6" y1="20" x2="22" y2="29" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0B3B8C" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
            </defs>

            {/* Royal-Blue Bottle Cap */}
            <rect x="9.5" y="2" width="9" height="5.5" rx="2" fill="url(#bottleCapGrad)" />
            <rect x="9" y="7" width="10" height="1.8" rx="0.9" fill="#0B3B8C" />

            {/* Bottle Neck & Shoulders + Body */}
            <path
              d="M10.5 8.8H17.5L18.4 11.4C19.8 12.6 21.5 14.3 21.5 16.5V35.5C21.5 38 19.6 39.8 17.2 39.8H10.8C8.4 39.8 6.5 38 6.5 35.5V16.5C6.5 14.3 8.2 12.6 9.6 11.4L10.5 8.8Z"
              fill="url(#bottleBodyGrad)"
              stroke="#0284C7"
              strokeOpacity="0.45"
              strokeWidth="1"
            />

            {/* Aquaessence Wrap Label */}
            <rect x="6.9" y="20" width="14.2" height="8.5" rx="1.5" fill="url(#bottleLabelGrad)" />
            <circle cx="14" cy="24.2" r="2.2" fill="#E0F2FE" fillOpacity="0.9" />

            {/* 3D Glossy Specular Highlight */}
            <path
              d="M9.5 15.5V35"
              stroke="white"
              strokeOpacity="0.8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Interactive Halo Ring */}
            {isInteractive && (
              <circle
                cx="14"
                cy="22"
                r="13"
                stroke="#0EA5E9"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            )}
          </svg>
        </div>
      </div>
    </>
  );
}
