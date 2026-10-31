import { useEffect, useRef } from "react";

export default function CursorTubes() {
  const canvasRef = useRef(null);
  const appRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    let handleClick;

    async function init() {
      const { default: TubesCursor } = await import(
        "https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js"
      );

      if (!mounted || !canvasRef.current) return;

      const app = TubesCursor(canvasRef.current, {
        tubes: {
          colors: ["#f967fb", "#53bc28", "#6958d5"],
          lights: {
            intensity: 200,
            colors: ["#83f36e", "#fe8a2e", "#ff008a", "#60aed5"],
          },
        },
      });
      appRef.current = app;

      const randomColors = (count) =>
        Array.from(
          { length: count },
          () => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")
        );

      handleClick = () => {
        app.tubes.setColors(randomColors(3));
        app.tubes.setLightsColors(randomColors(4));
      };

      canvasRef.current.addEventListener("click", handleClick);
    }

    init();

    return () => {
      mounted = false;
      if (handleClick && canvasRef.current) {
        canvasRef.current.removeEventListener("click", handleClick);
      }
      appRef.current?.dispose?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-auto absolute inset-0 h-full w-full"
    />
  );
}