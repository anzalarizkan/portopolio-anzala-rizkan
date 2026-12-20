"use client";

export function AiLogoMark({ id }: { id: "chatgpt" | "gemini" | "claude" }) {
  if (id === "chatgpt") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7 text-emerald-300" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M16 7.5v17M8.6 11.75l14.8 8.5M23.4 11.75l-14.8 8.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "gemini") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7 text-amber-300" fill="none" aria-hidden="true">
        <path
          d="M16 4c0 6.8-5.2 12-12 12 6.8 0 12 5.2 12 12 0-6.8 5.2-12 12-12-6.8 0-12-5.2-12-12Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7 text-orange-300" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M16 4v5M16 23v5M4 16h5M23 16h5M7.5 7.5l3.5 3.5M21 21l3.5 3.5M24.5 7.5 21 11M11 21l-3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
