/** Decorative contour lines. The drawing is a static file so it isn't repeated in every page's HTML. */
export default function TopographicLines({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`topographic-lines pointer-events-none select-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
