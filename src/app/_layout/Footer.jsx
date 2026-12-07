// The site footer, on every page: the shop's name, address, phone and Instagram, its opening
// hours, the header bar and the 3D Web Dev credit.
import Image from "next/image";

import { two_box_header } from "@/app/_data/photos";

import styles from "@/app/_styling/footer.module.css";

export default function Footer() {
  return (
    <footer>
      <div className={styles.info_container}>
        <div className={styles.links}>
          <p className={styles.name}>The Pet Bodega</p>
          <a
            href="https://share.google/NzzMfuacDRT21yZvV"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.google_link}
          >
            109 E Prospect Ave,
            <br />
            Mt Prospect, IL 60056
          </a>
          <a href="tel:+18472228005" className={styles.phone_number}>
            847.222.8005
          </a>
          <a
            href="https://www.instagram.com/the.pet.bodega/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ig_link}
          >
            @the.pet.bodega
          </a>
        </div>
        <div className={styles.hours}>
          <p>Sun: Closed</p>
          <p>Mon: 10am - 7pm</p>
          <p>Tues: 9am - 7pm</p>
          <p>Wed: 10am - 7pm</p>
          <p>Thurs: 9am - 7pm</p>
          <p>Fri: 9am - 7pm</p>
          <p>Sat: 9am - 5pm</p>
        </div>
      </div>
      <Image
        src={two_box_header.src}
        height={two_box_header.height}
        width={two_box_header.width}
        alt={two_box_header.alt}
        className={styles.footer_banner}
      />
      <p>
        Site by{" "}
        <a
          href="https://3dwebdev.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          3D Web Dev
        </a>{" "}
        copyright {new Date().getFullYear()}
      </p>
    </footer>
  );
}
