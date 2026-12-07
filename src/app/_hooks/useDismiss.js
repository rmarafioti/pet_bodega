// Closes a popup (the hamburger menu, the accessibility menu) when the visitor presses or taps
// outside it, or presses Escape. While the popup is open it listens on the document; the listeners
// are removed when it closes. Opening one of the navbar's popups is a press outside the other, so
// only one is ever open.
import { useEffect } from "react";

export function useDismiss(ref, isOpen, onDismiss) {
  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event) {
      if (ref.current && !ref.current.contains(event.target)) onDismiss();
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") onDismiss();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [ref, isOpen, onDismiss]);
}
