"use client";
import React from "react";
import styles from "./Experience.module.css";
import { useLanguage } from "./LanguageProvider";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className={styles.experience}>
      <h2 className={styles.mainTitle}>
        {t.experience.title.split('\n')[0]}<br />{t.experience.title.split('\n')[1]}
      </h2>

      <div className={styles.timelineBox}>
        {t.experience.jobs.map((job, idx) => (
          <div key={idx} className={styles.jobRow}>
            <div className={styles.jobDate}>{job.date}</div>
            <div className={styles.jobCard}>
              <div className={styles.jobHeader}>
                <h3 className={styles.jobTitle}>{job.title}</h3>
                <div className={styles.jobCompany}>{job.company}</div>
              </div>
              <ul className={styles.jobBullets}>
                {job.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.academicSection}>
        <div className={styles.academicTitle}>
          <h3>{t.experience.academic}</h3>
          <span>{t.experience.global_education}</span>
        </div>
        <div className={styles.academicGrid}>
          {t.experience.education.map((edu, idx) => (
            <div key={idx} className={styles.eduCard}>
              <div className={styles.eduDate}>{edu.date}</div>
              <h4 className={styles.eduDegree}>{edu.degree}</h4>
              <div className={styles.eduSchool}>{edu.school}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
