/**
 * Film grain over the whole page: fractal noise at 14% opacity, fixed to the
 * viewport so it is rasterised once rather than on every scroll, and
 * click-through so it never intercepts a tap.
 */
export function Grain() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 size-full opacity-[0.14]"
    >
      <filter id="ember-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} />
      </filter>
      <rect width="100%" height="100%" filter="url(#ember-grain)" />
    </svg>
  );
}
