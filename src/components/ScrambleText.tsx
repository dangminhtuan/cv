import { useEffect, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  delayMs?: number;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+<>';

export function ScrambleText({ text, className = '', delayMs = 80 }: ScrambleTextProps) {
  const [displayed, setDisplayed] = useState(text);

  useEffect(() => {
    let frame = 0;
    const totalFrames = Math.max(18, Math.min(36, text.length));
    let timer: ReturnType<typeof setInterval> | null = null;

    const startTimeout = setTimeout(() => {
      timer = setInterval(() => {
        frame += 1;
        const progress = frame / totalFrames;
        const resolvedCount = Math.floor(progress * text.length);

        const next = text
          .split('')
          .map((char, idx) => {
            if (char === ' ' || char === '•' || char === '–') return char;
            if (idx < resolvedCount) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('');

        setDisplayed(next);

        if (frame >= totalFrames) {
          setDisplayed(text);
          if (timer) clearInterval(timer);
        }
      }, 28);
    }, delayMs);

    return () => {
      clearTimeout(startTimeout);
      if (timer) clearInterval(timer);
    };
  }, [text, delayMs]);

  return <span className={className}>{displayed}</span>;
}
