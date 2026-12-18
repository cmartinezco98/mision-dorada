import type { ReactNode } from 'react';

interface IconProps {
  readonly className?: string;
}

function OutlineIcon({ className, children }: IconProps & { readonly children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className ?? 'size-5'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function ChefHatIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M7 13.5A4 4 0 0 1 8.2 6a4.6 4.6 0 0 1 7.6 0A4 4 0 0 1 17 13.5V19H7v-5.5Z" />
      <path d="M7 16h10" />
    </OutlineIcon>
  );
}

export function SliceIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M3.5 3.5c5.5.7 12.5 6 17 17-6.5-.6-13.2-5.8-17-17Z" />
      <path d="M8.5 7.2V9M12 10.3v1.9M10 13.7v1.8" />
    </OutlineIcon>
  );
}

export function OvenIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 20V9a8 8 0 0 1 16 0v11" />
      <path d="M2.5 20h19" />
      <path d="M12 9.5c1.4 1.7 2.2 2.9 2.2 4a2.2 2.2 0 0 1-4.4 0c0-1.1.8-2.3 2.2-4Z" />
    </OutlineIcon>
  );
}

export function CutterIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <circle cx="7" cy="17" r="3" />
      <path d="M9.2 14.8 20 4" />
      <path d="m15.5 8.5 2.5 2.5" />
    </OutlineIcon>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M12 21s7-5.8 7-11a7 7 0 1 0-14 0c0 5.2 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </OutlineIcon>
  );
}

export function SparkIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z" />
    </OutlineIcon>
  );
}

export function SealIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="m12 3 2.2 1.7 2.7-.2.9 2.6 2.2 1.6-.7 2.6.7 2.6-2.2 1.6-.9 2.6-2.7-.2L12 21l-2.2-1.7-2.7.2-.9-2.6-2.2-1.6.7-2.6-.7-2.6 2.2-1.6.9-2.6 2.7.2L12 3Z" />
      <path d="m8.8 12.2 2.1 2.1 4.4-4.4" />
    </OutlineIcon>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className ?? 'size-6'}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8h.01" />
    </OutlineIcon>
  );
}

export function TikTokIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className ?? 'size-6'}>
      <path d="M14 3v10.8a3.8 3.8 0 1 1-3.8-3.8c.3 0 .6 0 .8.1" />
      <path d="M14 3c.4 2.5 2 4.1 4.5 4.4v3c-1.7 0-3.2-.5-4.5-1.4" />
    </OutlineIcon>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className ?? 'size-6'}>
      <path d="M14 8.5h3V5.2h-3c-2.2 0-3.8 1.6-3.8 3.8v2H8v3.2h2.2V21h3.2v-6.8h2.6l.5-3.2h-3.1V9.3c0-.5.3-.8.6-.8Z" />
    </OutlineIcon>
  );
}
