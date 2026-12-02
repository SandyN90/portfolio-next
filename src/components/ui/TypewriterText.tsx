'use client';

import { useEffect, useState } from 'react';

export interface TypewriterTextProps {
  words: readonly string[];
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
  className?: string;
}

/** Cycles through phrases character-by-character with backspace transitions and reduced-motion support. */
export const TypewriterText = ({
  words,
  typingSpeedMs = 85,
  deletingSpeedMs = 45,
  pauseMs = 1800,
  className = '',
}: TypewriterTextProps) => {
  const firstWord = words[0] ?? '';
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const currentWord = words[wordIndex] ?? firstWord;

  useEffect(() => {
    if (prefersReducedMotion || words.length === 0) return;

    let delay = isDeleting ? deletingSpeedMs : typingSpeedMs;

    if (!isDeleting && charCount === currentWord.length) {
      delay = pauseMs;
    } else if (isDeleting && charCount === 0) {
      delay = 250;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentWord.length) {
          setCharCount((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    charCount,
    currentWord,
    deletingSpeedMs,
    isDeleting,
    pauseMs,
    prefersReducedMotion,
    typingSpeedMs,
    words.length,
  ]);

  const visibleText = prefersReducedMotion
    ? firstWord
    : currentWord.slice(0, charCount);

  return (
    <span className={`inline-block ${className}`.trim()}>
      <span className="sr-only">{firstWord}</span>
      <span aria-hidden="true">
        {visibleText}
        <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] animate-pulse bg-current align-baseline" />
      </span>
    </span>
  );
};
