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

export function VerifiedIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className ?? 'size-5'}
      fill="currentColor"
    >
      <path d="M8.6,22.5L6.7,19.3L3.1,18.5l0.35-3.7L1,12L3.45,9.2L3.1,5.5L6.7,4.7L8.6,1.5L12,2.95L15.4,1.5l1.9,3.2l3.6,0.8L20.55,9.2L23,12l-2.45,2.8l0.35,3.7l-3.6,0.8l-1.9,3.2L12,21.05L8.6,22.5Zm0.85-2.55L12,18.85l2.6,1.1l1.4-2.4l2.75-0.65L18.5,14.1L20.35,12L18.5,9.85l0.25-2.8L16,6.45l-1.45-2.4L12,5.15L9.4,4.05L8,6.45L5.25,7.05L5.5,9.85L3.65,12L5.5,14.1L5.25,16.95L8,17.55l1.45,2.4ZM12,12Zm-1.05,3.55L16.6,9.9L15.2,8.45L10.95,12.7L8.8,10.6L7.4,12l3.55,3.55Z" />
    </svg>
  );
}

export function GlobeIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className ?? 'size-6'}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.6 2.5 4 5.5 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.5-4-9s1.4-6.5 4-9Z" />
    </OutlineIcon>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className ?? 'size-6'}>
      <path d="M4.5 19.5 5.7 16A8 8 0 1 1 8.4 18.6L4.5 19.5Z" />
      <path d="M9.2 8.6c.3-.1.6 0 .8.4l.7 1.3c.1.3.1.5-.1.7l-.5.6c.6 1.1 1.4 1.9 2.5 2.5l.6-.5c.2-.2.5-.2.7-.1l1.3.7c.3.2.4.5.4.8-.1.7-.7 1.2-1.5 1.2-2.9-.2-5.6-2.9-5.8-5.8 0-.7.4-1.5 1.1-1.8Z" />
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

export function FacebookIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className ?? 'size-6'}>
      <path d="M14 8.5h3V5.2h-3c-2.2 0-3.8 1.6-3.8 3.8v2H8v3.2h2.2V21h3.2v-6.8h2.6l.5-3.2h-3.1V9.3c0-.5.3-.8.6-.8Z" />
    </OutlineIcon>
  );
}
