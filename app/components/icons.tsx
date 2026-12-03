export function Check({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M14 7l5 5-5 5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

export function WhatsApp() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11.6a8 8 0 0 1-11.9 7L4 19.7l1.1-4A8 8 0 1 1 20 11.6Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
      <path d="M9 8.2c.2-.4.4-.4.7-.4h.3c.2 0 .4.1.5.4l.7 1.7c.1.3 0 .5-.2.7l-.6.7c.8 1.5 1.8 2.4 3.3 3.1l.6-.8c.2-.2.4-.3.7-.2l1.8.8c.3.1.4.3.4.6 0 .8-.5 1.5-1.2 1.8-.6.2-1.4.2-2.3-.1-1.4-.5-2.9-1.4-4-2.6-1.1-1.2-1.9-2.6-2.2-3.8-.2-.8 0-1.4.3-1.9.3-.4.7-.7 1.2-.7Z" fill="currentColor" />
    </svg>
  );
}

export function Phone() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.1 3.8 9.8 7c.4.5.4 1.1 0 1.5L8.4 10c1 2.3 2.8 4.1 5.1 5.1l1.5-1.4c.4-.4 1-.4 1.5-.1l3.2 2.7c.5.4.6 1 .3 1.6l-.8 1.5c-.4.8-1.3 1.3-2.2 1.2C10 19.8 4.3 14.1 3.5 7.1c-.1-.9.4-1.8 1.2-2.2l1.5-.8c.3-.2.7-.3.9-.3Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
    </svg>
  );
}

export function Mail() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="m4.5 7 7.5 6 7.5-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
    </svg>
  );
}
