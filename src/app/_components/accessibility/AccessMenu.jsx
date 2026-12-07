// The accessibility menu: Remove Font Style and Font Size (four steps), with Reset. There is no
// Theme setting: the site has no dark mode, by the client's choice. Every control is a real
// button, so the menu works by keyboard. The settings live in AppWrapper; the Navbar renders the
// menu in its link bar, and the panel opens below the bar. It closes on Close, a press outside it
// or Escape.
"use client";

import { useRef, useState } from "react";
import { FaCircle, FaMinus, FaPlus, FaXmark } from "react-icons/fa6";
import { IoAccessibility } from "react-icons/io5";

import Toggle from "./Toggle";
import { useDismiss } from "@/app/_hooks/useDismiss";

import styles from "@/app/_styling/access_menu.module.css";

const FONT_SIZE_LEVELS = [1, 1.5, 2, 2.5];
const FONT_SIZE_STEP = 0.5;

export default function AccessMenu({
  isRemoveFontStyle,
  fontSizeAdjust,
  toggleRemoveFontStyle,
  adjustFontSize,
  resetSettings,
}) {
  const menuRef = useRef(null);
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  useDismiss(menuRef, isMenuVisible, closeMenu);

  function closeMenu() {
    setIsMenuVisible(false);
  }

  return (
    <div ref={menuRef}>
      <button
        type="button"
        className={styles.accessIcon}
        onClick={() => setIsMenuVisible(true)}
        aria-label="Open accessibility menu"
        aria-expanded={isMenuVisible}
        aria-controls="access-menu"
      >
        <IoAccessibility aria-hidden="true" />
      </button>

      {isMenuVisible && (
        <menu id="access-menu" className={styles.accessMenu}>
          <div className={styles.headerSection}>
            <p className={styles.menuHeader}>Accessibility Menu</p>
            <button
              type="button"
              className={`${styles.iconButton} ${styles.closeButton}`}
              onClick={closeMenu}
              aria-label="Close accessibility menu"
            >
              <FaXmark aria-hidden="true" />
            </button>
          </div>
          <article>
            <div className={styles.controlSection}>
              <p className={styles.controlItem}>Remove Font Style</p>
              <div className={styles.controlItem}>
                <Toggle
                  label="Remove font style"
                  onToggle={toggleRemoveFontStyle}
                  isToggled={isRemoveFontStyle}
                />
              </div>
            </div>
            <div className={styles.controlSection}>
              <p className={styles.controlItem}>Font Size</p>
              <div className={styles.resizingContainer}>
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => adjustFontSize(-FONT_SIZE_STEP)}
                  aria-label="Decrease font size"
                >
                  <FaMinus aria-hidden="true" />
                </button>
                <div className={styles.indicators} aria-hidden="true">
                  {FONT_SIZE_LEVELS.map((level) => (
                    <FaCircle
                      key={level}
                      className={`${styles.indicator} ${
                        fontSizeAdjust === level ? styles.active : ""
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => adjustFontSize(FONT_SIZE_STEP)}
                  aria-label="Increase font size"
                >
                  <FaPlus aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
          <button
            type="button"
            className={styles.resetButton}
            onClick={resetSettings}
          >
            Reset
          </button>
        </menu>
      )}
    </div>
  );
}
