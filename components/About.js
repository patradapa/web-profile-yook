"use client";
import React from "react";
import styles from "./About.module.css";
import { useLanguage } from "./LanguageProvider";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.discovery}>{t.about.discovery}</div>
          <h2 className={styles.title}>{t.about.title}</h2>
        </div>
        
        <div className={styles.content}>
          <p className={styles.description}>{t.about.description}</p>
          
          <div className={styles.grid}>
            <div className={styles.card}>
              <div className={styles.icon}>ᐁ</div>
              <h3 className={styles.cardTitle}>{t.about.cards.arch.title}</h3>
              <p className={styles.cardDesc}>{t.about.cards.arch.desc}</p>
            </div>
            
            <div className={styles.card}>
              <div className={styles.icon}>◨</div>
              <h3 className={styles.cardTitle}>{t.about.cards.visual.title}</h3>
              <p className={styles.cardDesc}>{t.about.cards.visual.desc}</p>
            </div>
            
            <div className={styles.card}>
              <div className={styles.icon}>⟠</div>
              <h3 className={styles.cardTitle}>{t.about.cards.inclusive.title}</h3>
              <p className={styles.cardDesc}>{t.about.cards.inclusive.desc}</p>
            </div>
            
            <div className={styles.card}>
              <div className={styles.icon}>▤</div>
              <h3 className={styles.cardTitle}>{t.about.cards.data.title}</h3>
              <p className={styles.cardDesc}>{t.about.cards.data.desc}</p>
            </div>
          </div>
          
          <div className={styles.mission}>
            <h4 className={styles.missionTitle}>{t.about.mission.title}</h4>
            <p className={styles.missionDesc}>{t.about.mission.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
