"use client";
import React from "react";
import styles from "./Projects.module.css";
import { useLanguage } from "./LanguageProvider";

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {t.projects.title.split('\n')[0]}<br />
          <span className={styles.greenText}>{t.projects.title.split('\n')[1]}</span>
        </h2>
        <p className={styles.desc}>{t.projects.desc}</p>
      </div>

      <div className={styles.carousel}>
        <button className={styles.arrowBtn} aria-label="Previous Project">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        
        <div className={styles.grid}>
          {t.projects.projs.map((proj, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.icon}>
                  {i === 0 ? "◎" : i === 1 ? "⚡" : "👛"}
                </div>
                <div className={styles.tag}>{proj.tag}</div>
              </div>
              <h3 className={styles.projTitle}>{proj.title}</h3>
              <p className={styles.projDesc}>{proj.desc}</p>
              <div className={styles.cardFooter}>
                <span className={styles.category}>{proj.category}</span>
                <span className={styles.arrow}>↗</span>
              </div>
            </div>
          ))}
        </div>

        <button className={styles.arrowBtn} aria-label="Next Project">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
    </section>
  );
}
