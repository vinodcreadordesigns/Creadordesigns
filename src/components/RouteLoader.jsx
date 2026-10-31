import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Preloader from "./Preloader";

/*
  Shows the 1-100% preloader briefly whenever the route changes
  (skips the very first mount — that's handled by the initial preloader in App).
*/
export default function RouteLoader() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setLoading(true);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {loading && <Preloader key="routeloader" onDone={() => setLoading(false)} />}
    </AnimatePresence>
  );
}
