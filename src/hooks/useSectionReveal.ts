import { useEffect, useRef, useState } from "react";

function useSectionReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let animationFrame = 0;

    const checkVisibility = () => {
      const section = sectionRef.current;

      if (!section) return;

      const bounds = section.getBoundingClientRect();
      const visibleHeight = Math.max(
        0,
        Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0),
      );

      if (visibleHeight / window.innerHeight >= 0.5) {
        setIsVisible(true);
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
      }

      animationFrame = 0;
    };

    const handleScroll = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(checkVisibility);
      }
    };

    checkVisibility();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return { sectionRef, isVisible };
}

export default useSectionReveal;
