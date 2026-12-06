// The home page's dog photo gallery: the "come for the bath" tag line, a framed thumbnail per dog,
// and a modal with the enlarged photo and the dog's name and breed. Each thumbnail is a button,
// so the gallery works by keyboard.
"use client";

import Image from "next/image";

import GalleryModal from "@/app/_components/GalleryModal";
import { pictureFrames } from "@/app/_data/photos";
import { usePhotoGallery } from "@/app/_hooks/usePhotoGallery";

import styles from "@/app/_styling/photo_gallery.module.css";

function PhotoCard({ thumbnail, alt, onClick }) {
  return (
    <div className={styles.photo_container}>
      <button
        type="button"
        className={styles.thumbnail_button}
        onClick={onClick}
        aria-label={`Open the photo of ${alt}`}
      >
        <Image
          src={thumbnail.src}
          alt={alt}
          width={thumbnail.width}
          height={thumbnail.height}
          className={styles.picture}
        />
      </button>
    </div>
  );
}

export default function PhotoGallery() {
  const { openModal, closeModal, currentImageObj, isOpen } =
    usePhotoGallery(pictureFrames);

  return (
    <>
      <div className={styles.copy_section} id={styles.tag_line}>
        <p>
          Come for the bath, Stay
          <br />
          For the vibes.
        </p>
      </div>
      <div className={styles.gallery_container}>
        {pictureFrames.map(({ id, alt, thumbnail }, index) => (
          <PhotoCard
            key={id}
            thumbnail={thumbnail}
            alt={alt}
            onClick={() => openModal(index)}
          />
        ))}
      </div>
      <GalleryModal
        isOpen={isOpen}
        closeModal={closeModal}
        currentImageObj={currentImageObj}
      />
    </>
  );
}
