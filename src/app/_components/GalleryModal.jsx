// The dog photo gallery's modal: the enlarged photo with the dog's name and breed, in a native
// <dialog>. Closes with its X button or Escape.
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import styles from "@/app/_styling/gallery_modal.module.css";

export default function GalleryModal({ isOpen, closeModal, currentImageObj }) {
  const dialogRef = useRef(null);

  // Opens and closes the native dialog to match isOpen.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // Escape: close through closeModal, so isOpen stays in step with the dialog.
  function handleCancel(event) {
    event.preventDefault();
    closeModal();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      onCancel={handleCancel}
      aria-label={`Image viewer: ${currentImageObj.alt}`}
    >
      <div className={styles.modalContent}>
        <div className={styles.section}>
          <Image
            src={currentImageObj.enlarged.src}
            alt={currentImageObj.alt}
            width={currentImageObj.enlarged.width}
            height={currentImageObj.enlarged.height}
            className={styles.photo}
            preload
          />
          <button
            type="button"
            onClick={closeModal}
            className={styles.closeButton}
            aria-label="close modal"
          >
            X
          </button>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <p className={styles.stat_key}>Name:</p>
              <p>{currentImageObj.enlarged.name}</p>
            </div>
            <div className={styles.stat}>
              <p className={styles.stat_key}>Breed:</p>
              <p>{currentImageObj.enlarged.breed}</p>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
