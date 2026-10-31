import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Cursor — custom cursor that follows the mouse.
 *
 * Props
 * - attachToParent: show only while hovering the parent element.
 * - springConfig:   framer-motion spring options for smooth follow.
 *                   If omitted, the cursor sticks to the pointer exactly.
 * - variants:       { initial, animate, exit } for enter/exit animation.
 * - transition:     transition for the enter/exit animation.
 * - onPositionChange(x, y): called on every move with viewport coordinates.
 */
const NO_SPRING = { stiffness: 100000, damping: 1000, mass: 0.001 }; // effectively instant

export function Cursor({
  children,
  className = "",
  springConfig,
  attachToParent = false,
  transition,
  variants,
  onPositionChange,
}) {
  const [isVisible, setIsVisible] = useState(!attachToParent);
  const markerRef = useRef(null);
  const onMoveRef = useRef(onPositionChange);
  onMoveRef.current = onPositionChange;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Hooks are always called (never conditionally); config decides how smooth it is.
  const springX = useSpring(x, springConfig ?? NO_SPRING);
  const springY = useSpring(y, springConfig ?? NO_SPRING);

  useEffect(() => {
    const parent = markerRef.current?.parentElement;
    const target = attachToParent ? parent : window;
    if (!target) return;

    const handleMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      onMoveRef.current?.(e.clientX, e.clientY);
    };
    const handleEnter = () => setIsVisible(true);
    const handleLeave = () => setIsVisible(false);

    target.addEventListener("mousemove", handleMove);
    if (attachToParent) {
      target.addEventListener("mouseenter", handleEnter);
      target.addEventListener("mouseleave", handleLeave);
    }
    return () => {
      target.removeEventListener("mousemove", handleMove);
      if (attachToParent) {
        target.removeEventListener("mouseenter", handleEnter);
        target.removeEventListener("mouseleave", handleLeave);
      }
    };
  }, [attachToParent, x, y]);

  return (
    <>
      {/* hidden marker, used only to find the parent element */}
      <span ref={markerRef} style={{ display: "none" }} />
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={className}
            initial={variants?.initial ?? { opacity: 0 }}
            animate={variants?.animate ?? { opacity: 1 }}
            exit={variants?.exit ?? { opacity: 0 }}
            transition={transition}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              x: springX,
              y: springY,
              translateX: "-50%",
              translateY: "-50%",
              pointerEvents: "none",
              zIndex: 9999,
            }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Cursor;