import { useState, useEffect, useRef } from "react";

interface UseEraseTypewriterOptions {
  text: string;
  typeSpeed?: number;
  eraseSpeed?: number;
  pauseAfterType?: number;
  pauseAfterErase?: number;
  delay?: number;
}

export const useEraseTypewriter = ({
  text,
  typeSpeed = 80,
  eraseSpeed = 50,
  pauseAfterType = 2000,
  pauseAfterErase = 500,
  delay = 300,
}: UseEraseTypewriterOptions) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!hasStarted) return;

    if (isTyping) {
      if (indexRef.current < text.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(text.slice(0, indexRef.current + 1));
          indexRef.current += 1;
        }, typeSpeed);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, pauseAfterType);
        return () => clearTimeout(timeout);
      }
    } else {
      if (indexRef.current > 0) {
        const timeout = setTimeout(() => {
          indexRef.current -= 1;
          setDisplayedText(text.slice(0, indexRef.current));
        }, eraseSpeed);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsTyping(true);
        }, pauseAfterErase);
        return () => clearTimeout(timeout);
      }
    }
  }, [displayedText, isTyping, text, typeSpeed, eraseSpeed, pauseAfterType, pauseAfterErase, hasStarted]);

  useEffect(() => {
    const timeout = setTimeout(() => setHasStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  return { displayedText };
};
