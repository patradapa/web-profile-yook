"use client";
import React from "react";
import Image from "next/image";
import styles from "./Hero.module.css";
import { useLanguage } from "./LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          <span className={styles.greenText}>{t.hero.title.split('\n')[0]}</span>
          <br />
          {t.hero.title.split('\n')[1]}
        </h1>
        <p className={styles.subtitle}>{t.hero.subtitle}</p>
        <a href="#about" className={styles.button}>{t.hero.button}</a>
      </div>
      <div className={styles.imageContainer}>
        <Image
          src="/portrait.png"
          alt="Profile Portrait"
          width={400}
          height={400}
          className={styles.image}
          priority
        />
      </div>
    </section>
  );
}
