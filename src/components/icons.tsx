import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function MapFoldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M3.75 6.2 8.9 4.1l6.2 2.1 5.15-2.1v13.7l-5.15 2.1-6.2-2.1-5.15 2.1V6.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8.9 4.1v13.7M15.1 6.2v13.7" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export function CalendarCheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M7.2 3.5v3M16.8 3.5v3M4.5 9.2h15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M5 6.1h14v13.4H5V6.1Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="m8.2 14.2 2.3 2.2 5.2-5.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HeadsetIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4.7 13.6v-1.9a7.3 7.3 0 0 1 14.6 0v1.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M7 12.7H5.6c-.9 0-1.6.7-1.6 1.6v2.4c0 .9.7 1.6 1.6 1.6H7v-5.6ZM17 12.7h1.4c.9 0 1.6.7 1.6 1.6v2.4c0 .9-.7 1.6-1.6 1.6H17v-5.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M17 18.3c-.9 1.45-2.35 2.2-4.35 2.2H12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function CompassIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M12 20.3a8.3 8.3 0 1 0 0-16.6 8.3 8.3 0 0 0 0 16.6Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="m15.7 8.3-2 5.4-5.4 2 2-5.4 5.4-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="m12 3.8 2.35 4.75 5.25.77-3.8 3.7.9 5.23L12 15.78l-4.7 2.47.9-5.23-3.8-3.7 5.25-.77L12 3.8Z" />
    </svg>
  );
}
