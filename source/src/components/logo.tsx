import { cn } from "@/lib/cn";

export function Logo({
  className,
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  const plate = inverse ? "var(--color-cream)" : "currentColor";
  const mark = inverse ? "var(--color-navy)" : "var(--color-cream)";

  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("text-navy", className)}
      fill="none"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="10" fill={plate} />
      <path
        d="M10 30.5c4.2-2.4 8.4-2.6 14-0.2 5.6-2.4 9.8-2.2 14 0.2v6.2c-4.2-2.1-8.4-2.3-14 .2-5.6-2.5-9.8-2.3-14-.2V30.5Z"
        fill={mark}
      />
      <path
        d="M24 16.2V36"
        stroke={mark}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M18.5 21.4h11"
        stroke={mark}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="16" r="3.1" stroke={mark} strokeWidth="1.6" />
    </svg>
  );
}
