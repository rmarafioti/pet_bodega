// The home page's contact form: full name, email and message. Checks the fields in the browser,
// sends them with EmailJS, then shows a dialog saying the message was sent or failed.
//
// EmailJS sends from the browser with public ids (NEXT_PUBLIC_EMAILJS_*): the one standing
// exception to the 3DWD rule that a contact form never sends from the browser. The form moves to
// the 3DWD CMS, sending through Resend from the server, in issue #4.
"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { IoCloseOutline } from "react-icons/io5";

import {
  hasErrors,
  validateContactMessage,
} from "@/app/_lib/validateContactMessage";

import styles from "@/app/_styling/contact_form.module.css";

// The field names are the EmailJS template's variables, so they must not change.
const EMPTY_MESSAGE = {
  full_name: "",
  email: "",
  message: "",
};
const NO_ERRORS = {
  full_name: false,
  email: false,
  message: false,
};

export default function ContactForm() {
  const formRef = useRef(null);
  const dialogRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  // null before any send, then "success" or "error" for the last send.
  const [messageStatus, setMessageStatus] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_MESSAGE);
  const [validationError, setValidationError] = useState(NO_ERRORS);

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const errors = validateContactMessage(formValues);
    setValidationError(errors);
    if (hasErrors(errors)) return;

    setIsLoading(true);
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      );
      setMessageStatus("success");
      setValidationError({});
      formRef.current.reset();
      setFormValues(EMPTY_MESSAGE);
    } catch {
      setMessageStatus("error");
    }
    setIsLoading(false);
    dialogRef.current.showModal();
  }

  function closeDialog() {
    dialogRef.current.close();
  }

  return (
    <article className={styles.contact_form_container} id="contact_us">
      <h3 className={styles.header}>Send us a message!</h3>
      <form ref={formRef} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="contact_full_name">
          Full name*
        </label>
        <input
          className={styles.name}
          type="text"
          id="contact_full_name"
          name="full_name"
          value={formValues.full_name}
          onChange={handleInputChange}
        />
        <label className={styles.label} htmlFor="contact_email">
          Email*
        </label>
        <input
          className={styles.email}
          type="email"
          id="contact_email"
          name="email"
          value={formValues.email}
          onChange={handleInputChange}
        />
        <label className={styles.label} htmlFor="contact_message">
          Your message*
        </label>
        <textarea
          className={styles.message}
          id="contact_message"
          name="message"
          value={formValues.message}
          onChange={handleInputChange}
        />
        <p className={styles.required}>*Required</p>
        <input
          className={styles.send}
          type="submit"
          value={isLoading ? "Sending..." : "Send"}
          disabled={isLoading}
        />

        {validationError.full_name && (
          <p className={styles.required_error}>*Please enter your full name</p>
        )}
        {validationError.email && (
          <p className={styles.required_error}>*Please enter your email</p>
        )}
        {validationError.message && (
          <p className={styles.required_error}>*Please leave us a message</p>
        )}
        {messageStatus === "error" && (
          <p className={styles.required_error}>
            *Message failed to send. Please try again
          </p>
        )}
      </form>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        onClick={(event) => {
          // close when clicking the backdrop (::backdrop is the dialog element itself)
          if (event.target === dialogRef.current) closeDialog();
        }}
      >
        <div className={styles.close_button_container}>
          <IoCloseOutline
            onClick={closeDialog}
            className={styles.close_button}
            aria-label="close modal button"
          />
        </div>
        {messageStatus === "success" ? (
          <p className={styles.dialog_message}>Message Sent!</p>
        ) : (
          <p>Error Sending Message. Please Try Again.</p>
        )}
      </dialog>
    </article>
  );
}
