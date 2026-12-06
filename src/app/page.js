// The home page: the hero carousel, the "best sh*t" headline and the four info cards, the dog
// photo gallery, the reviews and the contact form. A Server Component; the carousel, the fade-in,
// the gallery and the form are the client islands inside it.
import Image from "next/image";

import FadeInSection from "@/app/_components/FadeInSection";
import HeroCarousel from "@/app/_components/HeroCarousel";
import PhotoGallery from "@/app/_components/PhotoGallery";
import ContactForm from "@/app/_components/forms/ContactForm";
import { infoCards, navBarDogOne } from "@/app/_data/photos";

import styles from "@/app/_styling/landing_page.module.css";

function InfoCard() {
  return (
    <FadeInSection>
      <div className={styles.info_section}>
        {infoCards.map(({ id, header, copy, icon }) => (
          <div key={id} className={styles.info_card}>
            <Image
              src={icon.src}
              height={icon.height}
              width={icon.width}
              alt={icon.alt}
              className={styles.icon}
            />
            <div className={styles.copy}>
              <p className={styles.title}>{header}</p>
              <p>{copy}</p>
            </div>
          </div>
        ))}
      </div>
    </FadeInSection>
  );
}

export default function Home() {
  return (
    <main>
      <HeroCarousel />
      <div className={styles.copy_section} id={styles.copy_section_blk}>
        <div className={styles.info_headline}>
          <h2 className={styles.info_header}>We have the</h2>
          <div className={styles.best_sh}>
            <h2 className={styles.info_header} id={styles.word_space}>
              best sh
            </h2>
            <Image
              src={navBarDogOne.src}
              height={navBarDogOne.height}
              width={navBarDogOne.width}
              alt={navBarDogOne.alt}
              className={styles.dog_icon}
            />
            <h2 className={styles.info_header}>t...</h2>
          </div>
        </div>
        <InfoCard />
      </div>
      <PhotoGallery />
      <div className={styles.review_section}>
        <h2 className={styles.reviews_header}>Bodega Pet Owners Say</h2>
        <div className={styles.reviews}>
          <p>
            “My dog came out looking so dapper and handsome, with his coat soft
            and shiny. I also loved that they used high-quality, gentle products
            that didn&apos;t irritate his sensitive skin. ”
          </p>
          <p>
            “Great place with tons of goodies for your pups! Owner and employees
            are super nice and accommodating. My dogs love all their new
            treats/toys and it seems like they have close relationships with
            local vendors. Will definitely be back!”
          </p>
          <p>
            “Amazing place with everything you need for a seamless dog wash.
            Super helpful and kind. Also, there is a very extensive retail store
            with excellent product lines. Thanks from Lexi the German Shepherd!
            ”
          </p>
        </div>
      </div>
      <ContactForm />
    </main>
  );
}
