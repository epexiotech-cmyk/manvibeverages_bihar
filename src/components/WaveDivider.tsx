interface WaveDividerProps {
  fillClassName?: string;
  accentClassName?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Layered translucent SVG wave divider for organic fluid transitions between sections.
 */
export function WaveDivider({
  fillClassName = 'fill-white',
  accentClassName = 'fill-aqua-sky-soft/40',
  flip = false,
  className = '',
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="relative block w-full h-12 sm:h-16 md:h-20"
      >
        <path
          d="M0,48 C240,104 480,4 720,48 C960,92 1200,18 1440,56 L1440,110 L0,110 Z"
          className={accentClassName}
        />
        <path
          d="M0,72 C320,16 640,106 960,52 C1180,14 1320,42 1440,68 L1440,110 L0,110 Z"
          className={fillClassName}
        />
      </svg>
    </div>
  );
}
