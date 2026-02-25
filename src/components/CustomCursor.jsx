import { useEffect, useRef } from "react";

const clickableSelector = "a, button, [role='button'], [tabindex='0']";

export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const move = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (dot.current) {
        dot.current.style.left = `${x}px`;
        dot.current.style.top = `${y}px`;
      }
      if (ring.current) {
        ring.current.style.left = `${x}px`;
        ring.current.style.top = `${y}px`;
      }

      const isClickable = e.target?.closest(clickableSelector);
      const hoverClass = "cursor-hover";
      [dot.current, ring.current].forEach((el) => {
        if (!el) return;
        if (isClickable) el.classList.add(hoverClass);
        else el.classList.remove(hoverClass);
      });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={dot} className="cursor" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}
