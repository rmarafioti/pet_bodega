// One image with a desktop and a mobile source. next/image's getImageProps builds both, and a
// <picture> lets the browser pick by screen width. Used by the hero carousel. A preloaded image
// gets a <link rel="preload"> in the <head>; any other loads eagerly, so it is ready before it is
// shown.
import { getImageProps } from "next/image";

import styles from "@/app/_styling/responsive_image.module.css";

const MOBILE_QUERY = "(max-width: 800px)";

export default function ResponsiveImage({
  photoData,
  isPreloaded = true,
  className = "",
}) {
  const { desktop, mobile, alt } = photoData;
  const sharedProps = isPreloaded
    ? { alt, preload: true }
    : { alt, loading: "eager" };

  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({ ...sharedProps, ...mobile });
  const { props: desktopProps } = getImageProps({
    ...sharedProps,
    ...desktop,
  });

  return (
    <picture>
      <source media={MOBILE_QUERY} srcSet={mobileSrcSet} />
      <img
        {...desktopProps}
        alt={alt}
        className={`${styles.image} ${className}`}
      />
    </picture>
  );
}
