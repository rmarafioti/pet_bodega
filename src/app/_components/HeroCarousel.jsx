// The home page's hero carousel: one photo at a time (a desktop and a mobile crop), with
// previous/next buttons on desktop, a swipe on touch screens, the arrow keys while a button has
// focus, and a dot per photo showing the current one. The photos sit side by side in one strip
// that slides left and right, and loops: a copy of the last photo sits before the first and a copy
// of the first after the last, so the strip slides onto the copy and then jumps, unseen, to the
// real photo.
"use client";

import { useRef, useState } from "react";
import { FaCircle } from "react-icons/fa6";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import ResponsiveImage from "@/app/_components/ResponsiveImage";
import { heroCarousel } from "@/app/_data/photos";

import styles from "@/app/_styling/hero_carousel.module.css";

const SWIPE_THRESHOLD = 50; // px the finger must travel to count as a swipe
const PHOTO_COUNT = heroCarousel.length;
// Positions in the strip: 0 is the copy of the last photo, 1 to PHOTO_COUNT the photos, and
// PHOTO_COUNT + 1 the copy of the first.
const FIRST_POSITION = 1;
const LAST_POSITION = PHOTO_COUNT;
const LAST_COPY_POSITION = 0;
const FIRST_COPY_POSITION = PHOTO_COUNT + 1;

export default function HeroCarousel() {
  const touchStart = useRef({ x: 0, y: 0 });
  const [position, setPosition] = useState(FIRST_POSITION);
  // Off only for the unseen jump from a copy to its real photo.
  const [isSliding, setIsSliding] = useState(true);

  const isOnCopy =
    position === LAST_COPY_POSITION || position === FIRST_COPY_POSITION;
  const currentIndex = (position - 1 + PHOTO_COUNT) % PHOTO_COUNT;

  // While the strip sits on a copy it is about to jump; a move then would run past the copy.
  function handleNext() {
    if (isOnCopy) return;
    setIsSliding(true);
    setPosition((prev) => prev + 1);
  }

  function handlePrev() {
    if (isOnCopy) return;
    setIsSliding(true);
    setPosition((prev) => prev - 1);
  }

  // Once the strip has slid onto a copy, jump to the real photo with the slide turned off.
  function handleTransitionEnd(event) {
    if (event.target !== event.currentTarget) return;
    if (position === FIRST_COPY_POSITION) {
      setIsSliding(false);
      setPosition(FIRST_POSITION);
    }
    if (position === LAST_COPY_POSITION) {
      setIsSliding(false);
      setPosition(LAST_POSITION);
    }
  }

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

    if (dx < 0)
      handleNext(); // swiped left -> next photo
    else handlePrev(); // swiped right -> previous photo
  }

  return (
    // The arrow keys reach handleKeyDown while either arrow button has focus.
    <div
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={styles.section}
    >
      {/* Moved one photo width per step; the CSS transition makes it slide. Only the current
          photo is exposed to screen readers, and only the first (the largest paint) is preloaded. */}
      <div
        className={styles.strip}
        style={{
          transform: `translateX(-${position * 100}%)`,
          transition: isSliding ? undefined : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        <div className={styles.strip_slide} aria-hidden="true">
          <ResponsiveImage
            photoData={heroCarousel[PHOTO_COUNT - 1]}
            isPreloaded={false}
            className={styles.photo}
          />
        </div>
        {heroCarousel.map((photo, index) => (
          <div
            key={photo.id}
            className={styles.strip_slide}
            aria-hidden={index !== currentIndex}
          >
            <ResponsiveImage
              photoData={photo}
              isPreloaded={index === 0}
              className={styles.photo}
            />
          </div>
        ))}
        <div className={styles.strip_slide} aria-hidden="true">
          <ResponsiveImage
            photoData={heroCarousel[0]}
            isPreloaded={false}
            className={styles.photo}
          />
        </div>
      </div>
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
