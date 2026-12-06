// The two decorative dogs fixed at the page's left and right edges, on every page.
import Image from "next/image";

import { dogBookEndOne, dogBookEndTwo } from "@/app/_data/photos";

import styles from "@/app/_styling/dog_icons.module.css";

export default function DogIcons() {
  return (
    <div className={styles.dog_wrapper}>
      <Image
        src={dogBookEndOne.src}
        height={dogBookEndOne.height}
        width={dogBookEndOne.width}
        alt={dogBookEndOne.alt}
        className={styles.dog_icon_left}
      />
      <Image
        src={dogBookEndTwo.src}
        height={dogBookEndTwo.height}
        width={dogBookEndTwo.width}
        alt={dogBookEndTwo.alt}
        className={styles.dog_icon_right}
      />
    </div>
  );
}
