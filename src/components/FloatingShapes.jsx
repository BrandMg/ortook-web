import { useEffect, useRef } from "react";
import "./FloatingShapes.css";

const SHAPE_PATHS = {
  star: (color) => (
    <svg viewBox="0 0 24 24" fill={color}>
      <path d="M12 1.5l2.9 7.3 7.6.6-5.9 4.9 1.9 7.4L12 17.6 5.5 21.7l1.9-7.4-5.9-4.9 7.6-.6z" />
    </svg>
  ),
  cloud: (color) => (
    <svg viewBox="0 0 64 40" fill={color}>
      <path d="M18 32a14 14 0 010-28 16 16 0 0130 6 12 12 0 01-4 22H18z" />
    </svg>
  ),
  blob: (color) => (
    <svg viewBox="0 0 200 200" fill={color}>
      <path d="M141 20c22 12 39 34 43 58 4 24-4 51-22 68-18 17-46 24-71 19-25-5-47-21-58-43C22 100 22 74 35 54 48 34 68 20 91 15c23-5 27 -7 50 5z" />
    </svg>
  ),
  dot: (color) => (
    <svg viewBox="0 0 20 20" fill={color}>
      <circle cx="10" cy="10" r="9" />
    </svg>
  ),
  ring: (color) => (
    <svg viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="2.4">
      <circle cx="10" cy="10" r="7.5" />
    </svg>
  ),
};

/**
 * shapes: [{ type, top, left, right, bottom, size, color, anim, delay, parallax }]
 * anim: "a" | "b" | "spin"  — de qué forma flota
 * parallax: cuántos px se mueve al seguir el mouse (0 para desactivar)
 */
export default function FloatingShapes({ shapes }) {
  const itemRefs = useRef([]);

  useEffect(() => {
    let raf = null;

    function onMove(e) {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const nx = e.clientX / vw - 0.5;
        const ny = e.clientY / vh - 0.5;
        itemRefs.current.forEach((el, i) => {
          if (!el) return;
          const strength = shapes[i]?.parallax ?? 0;
          if (!strength) return;
          el.style.transform = `translate(${nx * strength}px, ${ny * strength}px)`;
        });
      });
    }

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [shapes]);

  return (
    <div className="floating-shapes" aria-hidden="true">
      {shapes.map((s, i) => (
        <div
          key={i}
          ref={(el) => (itemRefs.current[i] = el)}
          className="floating-shapes__parallax"
          style={{ top: s.top, left: s.left, right: s.right, bottom: s.bottom, width: s.size, height: s.size }}
        >
          <div
            className={`floating-shapes__item floating-shapes__item--${s.anim || "a"}`}
            style={{ animationDelay: s.delay || "0s" }}
          >
            {SHAPE_PATHS[s.type](s.color)}
          </div>
        </div>
      ))}
    </div>
  );
}
