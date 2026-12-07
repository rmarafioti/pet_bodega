// The dialog both forms open after a send: the message was sent, or it failed. It closes with
// its close button, Escape, or a press on the backdrop.
"use client";

import { IoCloseOutline } from "react-icons/io5";

import styles from "@/app/_styling/contact_form.module.css";

export default function SentDialog({ dialogRef, isSent }) {
  function closeDialog() {
    dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClick={(event) => {
        // close when clicking the backdrop (::backdrop is the dialog element itself)
        if (event.target === dialogRef.current) closeDialog();
      }}
    >
      <button
        type="button"
        className={styles.close_button_container}
        onClick={closeDialog}
        aria-label="Close"
      >
        <IoCloseOutline className={styles.close_button} aria-hidden="true" />
      </button>
      {isSent ? (
        <p className={styles.dialog_message}>Message Sent!</p>
      ) : (
        <p>Error Sending Message. Please Try Again.</p>
      )}
    </dialog>
  );
}
