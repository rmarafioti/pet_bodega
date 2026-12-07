// The Contact Us page: "Come check us out..." with the shop's address, phone, Instagram and hours
// beside a Google map, then "...or hit us up!", the general contact form. A Server Component; the
// form is the client island inside it.
import ContactForm from "@/app/_components/forms/ContactForm";
import {
  ADDRESS,
  HOURS,
  INSTAGRAM,
  MAP_EMBED_URL,
  PHONE,
  SHOP_NAME,
} from "@/app/_data/shop";

import landing from "@/app/_styling/landing_page.module.css";
import styles from "@/app/_styling/contact_page.module.css";

export const metadata = {
  title: "Contact Us",
  description:
    "Visit The Pet Bodega at 109 E Prospect Ave, Mt Prospect, IL: our hours, a map and a form to send us a message.",
};

export default function ContactUs() {
  return (
    <main>
      {/* A div, as on the home page: globals.css hides a plain <section> until FadeInSection
          marks it visible. */}
      <div className={landing.review_section}>
        <h2 className={landing.reviews_header}>Come check us out...</h2>
        <div className={styles.visit}>
          <div className={styles.details}>
            <div className={styles.links}>
              <strong>{SHOP_NAME}</strong>
              <a href={ADDRESS.href} target="_blank" rel="noopener noreferrer">
                {ADDRESS.street}
                <br />
                {ADDRESS.city}
              </a>
              <a href={PHONE.href}>{PHONE.label}</a>
              <a
                href={INSTAGRAM.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {INSTAGRAM.label}
              </a>
            </div>
            <div>
              {HOURS.map(({ day, time }) => (
                <p key={day}>
                  <strong>{day}:</strong> {time}
                </p>
              ))}
            </div>
          </div>
          <iframe
            className={styles.map}
            src={MAP_EMBED_URL}
            title="Map to The Pet Bodega"
            width="600"
            height="450"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
      <ContactForm />
    </main>
  );
}
