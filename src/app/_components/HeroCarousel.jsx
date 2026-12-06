// The home page's hero carousel: one photo at a time (a desktop and a mobile crop), with
// previous/next buttons on desktop, a swipe on touch screens, the arrow keys once the carousel
// has focus, and a dot per photo showing the current one.
"use client";

import { useRef } from "react";
import { FaCircle } from "react-icons/fa6";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import ResponsiveImage from "@/app/_components/ResponsiveImage";
import { heroCarousel } from "@/app/_data/photos";
import { usePhotoGallery } from "@/app/_hooks/usePhotoGallery";

import styles from "@/app/_styling/hero_carousel.module.css";

const SWIPE_THRESHOLD = 50; // px the finger must travel to count as a swipe

export default function HeroCarousel() {
  const touchStart = useRef({ x: 0, y: 0 });
  const { handleNext, handlePrev, currentImageObj, currentIndex } =
    usePhotoGallery(heroCarousel);

  function handleKeyDown(event) {
    if (event.key === "ArrowRight") handleNext();
    if (event.key === "ArrowLeft") handlePrev();
  }

  function handleTouchStart(event) {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event) {
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;

    // Ignore short movements and mostly-vertical gestures (page scrolling)
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;

    if (dx < 0) handleNext(); // swiped left -> next photo
    else handlePrev(); // swiped right -> previous photo
  }

  return (
    // Focusable so the arrow keys reach handleKeyDown; the region names it for screen readers.
    <div
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of the shop"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={styles.section}
    >
      <ResponsiveImage photoData={currentImageObj} className={styles.photo} />
      <button
        type="button"
        className={`${styles.gallery_button} ${styles.prev_button}`}
        onClick={handlePrev}
        aria-label="previous photo"
      >
        <IoIosArrowBack />
      </button>
      <button
        type="button"
        className={`${styles.gallery_button} ${styles.next_button}`}
        onClick={handleNext}
        aria-label="next photo"
      >
        <IoIosArrowForward />
      </button>

      <div className={styles.indicators} aria-hidden="true">
        {heroCarousel.map((photo, index) => (
          <FaCircle
            key={photo.id}
            className={`${styles.indicator} ${
              index === currentIndex ? styles.active : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
}
