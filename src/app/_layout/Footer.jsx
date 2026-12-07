// The site footer, on every page: the shop's name, address, phone and Instagram, its opening
// hours (all from _data/shop.js), the header bar and the 3D Web Dev credit.
import Image from "next/image";

import { two_box_header } from "@/app/_data/photos";
import { ADDRESS, HOURS, INSTAGRAM, PHONE, SHOP_NAME } from "@/app/_data/shop";

import styles from "@/app/_styling/footer.module.css";

export default function Footer() {
  return (
    <footer>
      <div className={styles.info_container}>
        <div className={styles.links}>
          <p className={styles.name}>{SHOP_NAME}</p>
          <a
            href={ADDRESS.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.google_link}
          >
            {ADDRESS.street},
            <br />
            {ADDRESS.city}
          </a>
          <a href={PHONE.href} className={styles.phone_number}>
            {PHONE.label}
          </a>
          <a
            href={INSTAGRAM.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ig_link}
          >
            {INSTAGRAM.label}
          </a>
        </div>
        <div className={styles.hours}>
          {HOURS.map(({ day, time }) => (
            <p key={day}>
              {day}: {time}
            </p>
          ))}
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
