// State for a set of photos shown one at a time: which photo is current, next and previous
// (wrapping around at either end), and whether its modal is open. Used by the dog photo gallery,
// with the site's own photos from _data/photos.js. (The hero carousel keeps its own position, for
// its looping slide.)
import { useState } from "react";

export function usePhotoGallery(photos) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const currentImageObj = photos[currentIndex];

  function openModal(index) {
    setCurrentIndex(index);
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  function handleNext() {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }

  function handlePrev() {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }

  return {
    handleNext,
    handlePrev,
    openModal,
    closeModal,
    currentImageObj,
    currentIndex,
    isOpen,
  };
}
