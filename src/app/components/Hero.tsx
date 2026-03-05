"use client";

import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={`${styles.hero} ${styles.hasBefore}`}>
      <div className="container">
        <p className={styles.sectionSubtitle}>Enjoy The Games</p>

        <h1 className={styles.heroTitle}>
          Epic Games Made For <br /> True Gamers!
        </h1>

        <a href="#contact" className={styles.btn}>
          Join With Us
        </a>

        <div className={styles.heroBanner}>
        <Image
  src="/images/hero-banner.png"
  width={850}
  height={414}
  alt="hero banner"
  className={styles.heroImg}
  priority
  sizes="(max-width: 900px) 92vw, 850px"
/>

          <Image
            src="/images/hero-banner-bg.png"
            width={900}
            height={500}
            alt=""
            aria-hidden="true"
            className={styles.bannerBg}
          />
        </div>
      </div>
    </section>
  );
}