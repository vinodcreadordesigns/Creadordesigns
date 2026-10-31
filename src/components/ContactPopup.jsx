import { useEffect } from "react";

const KEY = "contactPopupShown";

const wasShown = () => {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
};

const markShown = () => {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* storage block ho to ignore */
  }
};

/*
  Popup ko website khulte hi nahi, kuch seconds baad khud kholta hai.

  - minMs..maxMs ke beech random time (default 10 se 20 second)
  - Ek visit me sirf ek baar (user ne band kar diya to dobara nahi aayega)
  - Agar user ne khud popup khol liya, to auto popup nahi aayega
  - App level par lagao, to har page par kaam karega

  localStorage use karna ho ("kabhi dobara na aaye") to sessionStorage ko
  localStorage se badal do.
*/
export default function useAutoPopup(open, setOpen, minMs = 10000, maxMs = 20000) {
  // user ne khud khola ho to mark kar do
  useEffect(() => {
    if (open) markShown();
  }, [open]);

  useEffect(() => {
    if (wasShown()) return;

    const delay = minMs + Math.random() * (maxMs - minMs);
    const timer = setTimeout(() => {
      if (!wasShown()) {
        markShown();
        setOpen(true);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [minMs, maxMs, setOpen]);
}