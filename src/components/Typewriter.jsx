
import { useEffect, useState } from 'react';

export default function Typewriter({
  words,
  typingSpeed = 75,
  deletingSpeed = 40,
  pause = 1800,
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentWord = words[wordIndex];

  useEffect(() => {
    let delay = isDeleting
      ? deletingSpeed
      : typingSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = pause;
    }

    if (isDeleting && charIndex === 0) {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);

        setWordIndex(
          (previous) => (previous + 1) % words.length
        );
      } else {
        setCharIndex(
          (previous) => previous + (isDeleting ? -1 : 1)
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [
    charIndex,
    currentWord,
    isDeleting,
    words.length,
    typingSpeed,
    deletingSpeed,
    pause,
  ]);

  return (
    <span>
      <span
        aria-hidden="true"
        className="motion-reduce:hidden"
      >
        {currentWord.slice(0, charIndex)}

        <span
          className="
            ml-1 font-normal text-pink-400
            motion-safe:animate-pulse
          "
        >
          |
        </span>
      </span>

      <span className="hidden motion-reduce:inline">
        {words[0]}
      </span>

      <span className="sr-only motion-reduce:hidden">
        {words.join(', ')}
      </span>
    </span>
  );
}
