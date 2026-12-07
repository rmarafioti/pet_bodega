// A field's message, shown under the field: from the browser's check or from the CMS.
import styles from "@/app/_styling/contact_form.module.css";

export default function FieldError({ message }) {
  if (!message) return null;
  return <p className={styles.required_error}>{message}</p>;
}
