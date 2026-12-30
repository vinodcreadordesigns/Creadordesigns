import { useEffect } from "react";

export default function Preloader({ onDone }) {
  useEffect(() => {
    onDone?.(); // tells the parent right away that loading is done
  }, []);

  return null; // shows nothing
}