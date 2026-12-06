// An on/off switch for the accessibility menu.
import styles from "@/app/_styling/toggle.module.css";

export default function Toggle({ onToggle, isToggled }) {
  const handleToggle = () => {
    onToggle(!isToggled);
  };

  return (
    <article className={styles.toggleSection}>
      <div
        className={styles.toggleContainer}
        onClick={handleToggle}
        role="button"
        aria-pressed={isToggled}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggle();
          }
        }}
      >
        <div
          className={`${styles.toggleButton} ${
            isToggled ? styles.toggled : ""
          }`}
        ></div>
      </div>
    </article>
  );
}
