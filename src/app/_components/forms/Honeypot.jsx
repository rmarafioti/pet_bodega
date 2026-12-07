// The forms' spam trap: a field hidden from people that only a bot fills. Its name gives browser
// autofill nothing to fill. The server action answers as if sent, and sends nothing, when it has
// a value (docs/cms/contact.md → The honeypot).
import styles from "@/app/_styling/contact_form.module.css";

export default function Honeypot() {
  return (
    <input
      className={styles.honeypot}
      type="text"
      name="contactCode"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
    />
  );
}
