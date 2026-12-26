function Icon({ size = 20, strokeWidth = 1.9, children, filled = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function SearchIcon({ size = 18 }) {
  return (
    <Icon size={size}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </Icon>
  );
}

export function MenuIcon({ size = 21 }) {
  return (
    <Icon size={size}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  );
}

export function CloseIcon({ size = 20 }) {
  return (
    <Icon size={size}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

export function ArrowLeftIcon({ size = 20 }) {
  return (
    <Icon size={size}>
      <path d="m15 18-6-6 6-6" />
    </Icon>
  );
}

export function HomeIcon({ size = 19 }) {
  return (
    <Icon size={size}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
    </Icon>
  );
}

export function HeartIcon({ size = 18, filled = false }) {
  return (
    <Icon size={size} filled={filled}>
      <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1l1.7 1.7L12 21l7.1-6.6 1.7-1.7a5 5 0 0 0 0-7.1Z" />
    </Icon>
  );
}

export function PlusIcon({ size = 20 }) {
  return (
    <Icon size={size}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  );
}

export function OrdersIcon({ size = 19 }) {
  return (
    <Icon size={size}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 9h8M8 13h8M8 17h5" />
    </Icon>
  );
}

export function UserIcon({ size = 19 }) {
  return (
    <Icon size={size}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" />
    </Icon>
  );
}

export function BellIcon({ size = 19 }) {
  return (
    <Icon size={size}>
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </Icon>
  );
}

export function MessageIcon({ size = 19 }) {
  return (
    <Icon size={size}>
      <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
    </Icon>
  );
}

export function CheckIcon({ size = 15 }) {
  return (
    <Icon size={size} strokeWidth={2.4}>
      <path d="m5 13 4 4L19 7" />
    </Icon>
  );
}

export function MapPinIcon({ size = 14 }) {
  return (
    <Icon size={size}>
      <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2" />
    </Icon>
  );
}

export function ChevronRightIcon({ size = 16 }) {
  return (
    <Icon size={size}>
      <path d="m9 6 6 6-6 6" />
    </Icon>
  );
}

export function ShieldIcon({ size = 14 }) {
  return (
    <Icon size={size}>
      <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  );
}

export function GridIcon({ size = 18 }) {
  return (
    <Icon size={size}>
      <rect x="4" y="4" width="6" height="6" rx="1.5" />
      <rect x="14" y="4" width="6" height="6" rx="1.5" />
      <rect x="4" y="14" width="6" height="6" rx="1.5" />
      <rect x="14" y="14" width="6" height="6" rx="1.5" />
    </Icon>
  );
}

export function StoreIcon({ size = 18 }) {
  return (
    <Icon size={size}>
      <path d="M3 9 5 4h14l2 5" />
      <path d="M5 9v10h14V9" />
      <path d="M9 19v-6h6v6" />
    </Icon>
  );
}

export function TagIcon({ size = 18 }) {
  return (
    <Icon size={size}>
      <path d="M20.6 13.4 11 3H4v7l9.6 9.6a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8Z" />
      <circle cx="8" cy="7" r="1.2" />
    </Icon>
  );
}
