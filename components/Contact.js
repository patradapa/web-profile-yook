"use client";
import React from "react";
import styles from "./Contact.module.css";
import { useLanguage } from "./LanguageProvider";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            {t.contact.title1} <br />
            <span className={styles.greenText}>{t.contact.title2}</span>
          </h2>
        </div>

        <div className={styles.card}>
          <div className={styles.iconContainer}>
            <div className={styles.icon}>🪪</div>
            <div className={styles.dot}></div>
          </div>
          
          <div className={styles.profileInfo}>
            <h3 className={styles.name}>PATRADAPA SOONTONBUT</h3>
            <div className={styles.role}>{t.contact.role}</div>
          </div>

          <div className={styles.details}>
            <div className={styles.detailItem}>
              <span className={styles.detailIcon}>✉</span>
              <a href="mailto:patradapa.yook@gmail.com">patradapa.yook@gmail.com</a>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailIcon}>📍</span>
              <span>{t.contact.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
