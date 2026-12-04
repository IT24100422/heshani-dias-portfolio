import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';

export default function Modal({ open, onClose, children, labelledBy, className = '', dialogClassName = '' }) {
  const dialogRef = useRef(null);
  const restoreRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    restoreRef.current = document.activeElement;
    const main = document.querySelector('.scroll-area');
    const previousOverflow = main ? main.style.overflow : '';
    if (main) main.style.overflow = 'hidden';
    document.body.classList.add('modal-open');

    const focusTimer = window.setTimeout(() => {
      const target = dialogRef.current?.querySelector('[data-autofocus]') || dialogRef.current;
      target?.focus();
    }, 40);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('modal-open');
      if (main) main.style.overflow = previousOverflow;
      if (restoreRef.current instanceof HTMLElement) restoreRef.current.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className={`modal-layer ${className}`} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className={`modal ${dialogClassName}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        ref={dialogRef}
        tabIndex={-1}
      >
        <button className="modal__close" onClick={onClose} aria-label="Close dialog" data-autofocus>
          <Icon name="close" size={18} />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
