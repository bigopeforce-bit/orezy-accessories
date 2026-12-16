import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { name: IconName; size?: number };

export type IconName =
  | "bag" | "heart" | "user" | "search" | "menu" | "close" | "plus" | "minus"
  | "trash" | "arrow" | "whatsapp" | "instagram" | "facebook" | "tiktok"
  | "youtube" | "phone" | "pin" | "clock" | "star" | "check" | "shield"
  | "truck" | "sparkle" | "chevron" | "filter" | "crown" | "edit" | "logout"
  | "image" | "box" | "tag" | "menu-book" | "chart" | "message" | "settings";

const paths: Record<IconName, React.ReactNode> = {
  bag: <><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
  heart: <path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  menu: <><path d="M3 6h18M3 12h18M3 18h18"/></>,
  close: <><path d="M5 5l14 14M19 5 5 19"/></>,
  plus: <><path d="M12 5v14M5 12h14"/></>,
  minus: <><path d="M5 12h14"/></>,
  trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></>,
  arrow: <><path d="M4 12h16M14 6l6 6-6 6"/></>,
  whatsapp: <><path d="M20.5 11.6a8.5 8.5 0 0 1-12.7 7.4L3 20l1.1-4.6a8.5 8.5 0 1 1 16.4-3.8Z"/><path d="M9 9c.3 2.6 2.4 4.7 5 5l1-1.5 2 1c-.5 1.6-2 2.3-3.6 2-3.2-.5-5.6-2.9-6-6-.2-1.6.5-3.1 2-3.6l1 2L9 9Z"/></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></>,
  facebook: <path d="M14 8V6.5c0-.8.5-1 1-1h2V2h-3c-3 0-4 1.7-4 4.2V8H8v3h2v9h4v-9h3l.5-3H14Z"/>,
  tiktok: <path d="M14 3c.4 2.5 2 4 4.5 4.2V10c-1.8 0-3.4-.6-4.5-1.6v6.3a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v3a2.4 2.4 0 1 0 1.5 2.2V3H14Z"/>,
  youtube: <><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none"/></>,
  phone: <path d="M6 3h3l2 5-2.2 1.5a13 13 0 0 0 5.7 5.7L16 13l5 2v3c0 1.7-1.5 3-3.2 2.7A17 17 0 0 1 3.3 6.2C3 4.5 4.3 3 6 3Z"/>,
  pin: <><path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  star: <path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.6l6.5-.9L12 2.8Z"/>,
  check: <path d="m4 12 5 5L20 6"/>,
  shield: <><path d="M12 2 4 6v6c0 5 3.4 8.3 8 10 4.6-1.7 8-5 8-10V6l-8-4Z"/><path d="m9 12 2 2 4-4"/></>,
  truck: <><path d="M2 6h12v10H2zM14 9h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  sparkle: <><path d="m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2Z"/><path d="M19 17l.7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7L19 17Z"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  filter: <><path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/></>,
  crown: <><path d="m3 7 4 4 5-7 5 7 4-4-2 12H5L3 7Z"/><path d="M5 19h14"/></>,
  edit: <><path d="m4 20 1-4 11-11 3 3L8 19l-4 1Z"/><path d="m14 6 3 3"/></>,
  logout: <><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 18 5-5 4 4 3-3 4 4"/></>,
  box: <><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3 7 9 5 9-5M12 22V12"/></>,
  tag: <><path d="M3 12V3h9l9 9-9 9-9-9Z"/><circle cx="7.5" cy="7.5" r="1.5"/></>,
  "menu-book": <><path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4V4Z"/><path d="M20 4h-4a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h4V4Z"/></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
  message: <path d="M21 12a8 8 0 0 1-8 8H4l-2 2V12a8 8 0 0 1 16 0Z"/>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></>,
};

export function Icon({ name, size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
