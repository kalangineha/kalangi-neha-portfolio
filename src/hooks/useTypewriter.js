import { useEffect, useState } from "react";

/**
 * Cycles through phrases with a typing and deleting animation.
 */
export function useTypewriter(
  phrases,
  { typingSpeed = 60, deletingSpeed = 35, pauseMs = 1800 } = {}
) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!phrases || phrases.length === 0) return;

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timeoutId;

    if (!isDeleting && text === currentPhrase) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === "") {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 250);
    } else {
      const nextLength = isDeleting ? text.length - 1 : text.length + 1;
      const delay = isDeleting ? deletingSpeed : typingSpeed;
      timeoutId = setTimeout(() => {
        setText(currentPhrase.slice(0, nextLength));
      }, delay);
    }

    return () => clearTimeout(timeoutId);
  }, [phrases, phraseIndex, text, isDeleting, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}
