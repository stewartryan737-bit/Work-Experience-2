import React, { useEffect, useRef } from "react";

export default function Dialog({ title, onClose, children, footer }) {
  const panelRef = useRef(null);

  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "Tab") {
        const focusableElements = panelRef.current.querySelectorAll(
          "input, select, textarea, button, a[href]",
        );
        if (!focusableElements.length) return;
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        const activeElement = document.activeElement;

        if (event.shiftKey) {
          if (activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
          }
        } else {
          if (activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
          }
        }
      }
    }
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement;
    const first =
      panelRef.current &&
      panelRef.current.querySelector(
        "input, select, textarea, button, a[href]",
      );
    if (first) first.focus();

    return () => {
      if (opener && typeof opener.focus === "function") opener.focus();
    };
  }, []);

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        ref={panelRef}
      >
        <div className="dialog__head">
          <h3 className="dialog__title">{title}</h3>
          <button
            type="button"
            className="dialog__close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="dialog__body">{children}</div>
        {footer && <div className="dialog__foot">{footer}</div>}
      </div>
    </div>
  );
}
