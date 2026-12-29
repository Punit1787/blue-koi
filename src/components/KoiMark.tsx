export function KoiMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
      <path d="M16 5C21 5 24 9 23 14C22 18 18 20 16 20C14 17 16 12 16 5Z" fill="currentColor" />
      <path d="M16 27C11 27 8 23 9 18C10 14 14 12 16 12C18 15 16 20 16 27Z" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}
