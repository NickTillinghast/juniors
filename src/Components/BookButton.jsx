import React, { useId, useRef } from "react";

// Stands in for the real booking link while the site is a sample:
// opens a notice instead of the Square booking page.
export default function BookButton({ className, onClick, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  const open = () => {
    if (onClick) onClick();
    dialogRef.current.showModal();
  };

  // Clicking the dimmed backdrop (the dialog element itself) closes it
  const handleDialogClick = (event) => {
    if (event.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <>
      <button type="button" className={className} onClick={open}>
        {children}
      </button>
      <dialog ref={dialogRef} className="sample-dialog" aria-labelledby={titleId} onClick={handleDialogClick}>
        <div className="sample-dialog__body">
          <span className="label">Heads up</span>
          <h2 id={titleId}>This is a sample site</h2>
          <p className="muted">Online booking is turned off, so no appointment will be made.</p>
          <form method="dialog">
            <button className="button button--signal">Got it</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
