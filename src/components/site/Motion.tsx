"use client";

// Direction B (Dec 2026): nothing fades in or bobs. These stay as plain wrappers so the pages that use them need no change.
export function Reveal({ children, className, as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}

export function Float({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
