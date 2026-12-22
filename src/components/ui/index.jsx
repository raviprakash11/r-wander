import { useEffect, useRef } from 'react';
export const Label = ({ children, dot, className = '', ...props }) => (
  <div className={`label ${className}`} {...props}>{dot && <span className="dot" />}{children}</div>
);
export const Arrow = () => <span className="arr">↗</span>;
export function Modal({ open, onClose, closeLabel, children, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} {...props}>
      <button className="dialog-close" onClick={onClose} aria-label={closeLabel}>×</button>
      {children}
    </dialog>
  );
}
