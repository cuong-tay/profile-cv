"use client";

import { useEffect, useState } from "react";

const phrases = [
  "Software Engineer",
  "Backend Developer - Java Spring Boot",
  "Fullstack Developer",
  "AI Integration Enthusiast",
];

export function TypedHeroTitle() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    const atEnd = charIndex === current.length;
    const atStart = charIndex === 0;

    let timeout = 75;
    if (!deleting && atEnd) timeout = 1400;
    else if (deleting && atStart) timeout = 220;
    else if (deleting) timeout = 36;

    const id = window.setTimeout(() => {
      if (!deleting && atEnd) {
        setDeleting(true);
        return;
      }

      if (deleting && atStart) {
        setDeleting(false);
        setPhraseIndex((value) => (value + 1) % phrases.length);
        return;
      }

      setCharIndex((value) => value + (deleting ? -1 : 1));
    }, timeout);

    return () => window.clearTimeout(id);
  }, [charIndex, deleting, phraseIndex]);

  return (
    <p className="font-mono text-sm uppercase tracking-[0.18em] text-cyan-300">
      {phrases[phraseIndex].slice(0, charIndex)}
      <span className="typed-cursor" />
    </p>
  );
}
