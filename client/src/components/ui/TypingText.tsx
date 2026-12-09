import { useEffect, useState } from "react";

// Types each phrase, pauses, deletes it, then moves to the next one.
// With "reduce motion" turned on it just shows the first phrase.
export default function TypingText({ phrases, className }: { phrases: string[]; className?: string }) {
  const reduceMotion =
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(reduceMotion ? (phrases[0]?.length ?? 0) : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion || phrases.length === 0) return;
    const phrase = phrases[index % phrases.length];
    let delay = deleting ? 30 : 60;
    if (!deleting && length === phrase.length) delay = 1800; // pause on the full phrase
    if (deleting && length === 0) delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && length === phrase.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [length, deleting, index, phrases, reduceMotion]);

  const phrase = phrases[index % phrases.length] ?? "";
  return (
    <span className={className}>
      {/* full text for screen readers; the animated part is hidden from them */}
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true">
        {phrase.slice(0, length)}
        <span className="inline-block w-[2px] h-[1em] align-[-0.12em] ml-0.5 bg-sun animate-pulse" />
      </span>
    </span>
  );
}
