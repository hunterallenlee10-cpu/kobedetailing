/** Kobe's crown, traced from his logo. Used as the nav mark, tap pin, map pin and favicon. */
export function Crown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 60" fill="currentColor" className={className} aria-hidden="true" focusable="false">
      <path d="M42 2 49.2 14.6C44.4 16.8 43.4 19.8 45.2 22.4L54.6 35.6 77.6 21.4 67.2 48.4 61.4 46.7 68 30.6 53.2 41.8 42 27.2 30.8 41.8 16 30.6 22.6 46.7 16.8 48.4 6.4 21.4 29.4 35.6 38.8 22.4C40.6 19.8 39.6 16.8 34.8 14.6ZM16.6 51.4C32.8 45.6 51.2 45.6 67.4 51.4L65.9 57.4C50.6 52.2 33.4 52.2 18.1 57.4Z" />
    </svg>
  );
}
