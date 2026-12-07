// The Contact Us page's general form: full name, email and message, all required. Checks the
// fields in the browser, sends them through the CMS (useSendForm → the sendContactMessage server
// action), then shows a dialog saying the message was sent or failed. A field's message shows
// under it.
"use client";

import FieldError from "@/app/_components/forms/FieldError";
import Honeypot from "@/app/_components/forms/Honeypot";
import SentDialog from "@/app/_components/forms/SentDialog";
import { useSendForm } from "@/app/_hooks/useSendForm";
import { validateContactMessage } from "@/app/_lib/validateContactMessage";

import styles from "@/app/_styling/contact_form.module.css";

const EMPTY_MESSAGE = {
  name: "",
  email: "",
  message: "",
};

export default function ContactForm() {
  const {
    formRef,
    dialogRef,
    values,
    errors,
    isLoading,
    status,
    handleChange,
    handleSubmit,
  } = useSendForm(EMPTY_MESSAGE, validateContactMessage);

  return (
    <article className={styles.contact_form_container}>
      <h3 className={styles.header}>...or hit us up!</h3>
      <form ref={formRef} onSubmit={handleSubmit}>
        <input type="hidden" name="form" value="contact" />
        <Honeypot />
        <label className={styles.label} htmlFor="contact_name">
          Full name*
        </label>
        <input
          className={styles.name}
          type="text"
          id="contact_name"
          name="name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
        />
        <FieldError message={errors.name} />
        <label className={styles.label} htmlFor="contact_email">
          Email*
        </label>
        <input
          className={styles.email}
          type="email"
          id="contact_email"
          name="email"
          value={values.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
        />
        <FieldError message={errors.email} />
        <label className={styles.label} htmlFor="contact_message">
          Your message*
        </label>
        <textarea
          className={styles.message}
          id="contact_message"
          name="message"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
        />
        <FieldError message={errors.message} />
        <p className={styles.required}>*Required</p>
        <input
          className={styles.send}
          type="submit"
          value={isLoading ? "Sending..." : "Send"}
          disabled={isLoading}
        />
        {status === "error" && (
          <p className={styles.required_error}>
            *Message failed to send. Please try again
          </p>
        )}
      </form>
      <SentDialog dialogRef={dialogRef} isSent={status === "success"} />
    </article>
  );
}
