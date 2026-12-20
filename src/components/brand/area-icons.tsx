/** Iconografía propia, trazo fino sobre grilla de 48. */
const areaPaths = {
  scales: "M24 7v32M16 41h16M9 14c6 0 9-3 15-3s9 3 15 3M9 14 4 27h10L9 14ZM39 14l-5 13h10l-5-13ZM4 27c.6 3 2.5 4.5 5 4.5s4.4-1.5 5-4.5M34 27c.6 3 2.5 4.5 5 4.5s4.4-1.5 5-4.5",
  contract: "M30 41H10V6h19l8 8v8M29 6v8h8M16 18h9M16 24h13M16 30h8M42 24 30 37l-1.5 5.5L34 41l11-13.5c.8-1 .6-2.3-.3-3.1s-2-.9-2.7-.4ZM39 27.5l3.3 3",
  family: "M5 23 24 7l19 16M9 20v21h30V20M17.5 26a3 3 0 1 0 0-.1M27.5 26a3 3 0 1 0 0-.1M15 41v-5.5c0-3 2.2-5 5.5-5 1.5 0 2.7.5 3.5 1.3.8-.8 2-1.3 3.5-1.3 3.3 0 5.5 2 5.5 5V41",
  institution: "M24 6 6 16v3h36v-3L24 6ZM11 19v16M19 19v16M29 19v16M37 19v16M8 35h32M5 41h38M24 11.5v3",
  association: "M24 19a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM10.5 22a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM37.5 22a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM15 33v-3c0-4 3.5-7 9-7s9 3 9 7v3M4 33v-2c0-3 2.5-5 6.5-5M44 33v-2c0-3-2.5-5-6.5-5M4 33h40M8 39h32",
  person: "M24 22a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM9 41c0-8 6-13 15-13s15 5 15 13M24 33v4M22 35h4",
  search: "M8 7h22v12M8 7v34h14M14 15h10M14 21h7M14 27h5M32 36a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM37.7 33.7 44 41",
  dialogue: "M6 9h26v18H18l-7 6v-6H6V9ZM12 15h14M12 20h9M36 17h6v17h-5v6l-7-6h-9",
  lock: "M24 5 8 11v12c0 10 6.5 16.5 16 20 9.5-3.5 16-10 16-20V11L24 5ZM17 22h14v10H17V22ZM20 22v-3a4 4 0 0 1 8 0v3M24 26v2.5",
} as const;

export type IconName = keyof typeof areaPaths;
export type AreaIconName = Extract<IconName, "scales" | "contract" | "family" | "institution" | "association">;

export function LineIcon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={areaPaths[name]} />
    </svg>
  );
}
