import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ title, children, onClose }) {
  useEffect(() => {
    const previousFocus =
      document.activeElement === document.body
        ? document.getElementById("appointment-submit")
        : document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = document.getElementById("confirmation-dialog");
    dialog.querySelector("button")?.focus();
    function handleKey(event) {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const focusable = dialog.querySelectorAll(
          'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      previousFocus?.focus();
    };
  }, [onClose]);
  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        id="confirmation-dialog"
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close confirmation"
        >
          <X />
        </button>
        <span className="confirmation-mark">✓</span>
        <span className="eyebrow">A STEP TOWARD BETTER HEALTH</span>
        <h2 id="modal-title">{title}</h2>
        {children}
      </section>
    </div>
  );
}
