import { useEffect, useRef, useState } from "react";

function LetterReveal({ parts, startDelay = 0 }) {
  const [visible, setVisible] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  let letterIndex = 0;
  const accessibleText = parts.map((part) => part.text).join("");

  return (
    <span
      ref={textRef}
      className={`letter-reveal ${visible ? "is-visible" : ""}`}
      role="text"
      aria-label={accessibleText}
    >
      {parts.map((part, partIndex) => {
        const PartTag = part.italic ? "em" : "span";

        return (
          <PartTag
            className="letter-reveal__part"
            key={partIndex}
            aria-hidden="true"
          >
            {Array.from(part.text).map((character, charIndex) => {
              const currentIndex = letterIndex++;

              if (character === " ") {
                return " ";
              }

              return (
                <span
                  className="letter-reveal__char"
                  key={`${partIndex}-${charIndex}`}
                  style={{
                    "--letter-delay": `${startDelay + currentIndex * 35}ms`,
                  }}
                >
                  {character}
                </span>
              );
            })}
          </PartTag>
        );
      })}
    </span>
  );
}

export default LetterReveal;