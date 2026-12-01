import React, { useId, useRef } from "react";

export const BOOKING_MESSAGE = "Online booking is turned off, so no appointment will be made.";
export const SOCIAL_MESSAGE = "Links to Junior's social media and review pages are turned off.";

// Stands in for real outside links (booking, social) while the site is a sample:
// opens a "this is a sample site" notice instead of leaving the site.
export default function SampleButton({ className, onClick, message, ariaLabel, children }) {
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
      <button type="button" className={className} onClick={open} aria-label={ariaLabel}>
        {children}
      </button>
      <dialog ref={dialogRef} className="sample-dialog" aria-labelledby={titleId} onClick={handleDialogClick}>
        <div className="sample-dialog__body">
          <span className="label">Heads up</span>
          <h2 id={titleId}>This is a sample site</h2>
          <p className="muted">{message}</p>
          <form method="dialog">
            <button className="button button--signal">Got it</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
