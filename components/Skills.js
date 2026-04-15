"use client";
import React from "react";
import styles from "./Skills.module.css";
import { useLanguage } from "./LanguageProvider";

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {t.skills.title.replace('&', '')} <span className={styles.greenText}>& Tools</span>
        </h2>
        <p className={styles.desc}>{t.skills.desc}</p>
      </div>

      <div className={styles.sectionBlock}>
        <h3 className={styles.sectionTitle}>{t.skills.techTitle}</h3>
        <div className={styles.grid}>
          <div className={styles.skillCard}>
            <div className={styles.cardHeader}>{t.skills.progLanguages}</div>
            <div className={styles.progressRow}>
              <div className={styles.progressLabel}><span>Python</span><span>Advanced</span></div>
              <div className={styles.progressBar}><div className={styles.progressFill} style={{width: '75%'}}></div></div>
            </div>
            <div className={styles.progressRow}>
              <div className={styles.progressLabel}><span>SQL</span><span>Expert</span></div>
              <div className={styles.progressBar}><div className={styles.progressFill} style={{width: '90%'}}></div></div>
            </div>
            <div className={styles.progressRow}>
              <div className={styles.progressLabel}><span>Bash Command</span><span>Intermediate</span></div>
              <div className={styles.progressBar}><div className={styles.progressFill} style={{width: '60%'}}></div></div>
            </div>
          </div>

          <div className={styles.skillCard}>
            <div className={styles.cardHeader}>{t.skills.diagram}</div>
            <div className={styles.tags}>
              <span>ER Diagram</span>
              <span>Swimlane</span>
              <span>User Flow</span>
              <span>Data Flow</span>
              <span>Sequence Diagram</span>
              <span>Work Flow Diagram</span>
            </div>
          </div>

          <div className={styles.skillCard}>
            <div className={styles.cardHeader}>{t.skills.docStandards}</div>
            <div className={styles.checklist}>
              <span>✓ Task Breakdown</span>
              <span>✓ API Spec</span>
              <span>✓ Data Dictionary</span>
              <span>✓ SRS</span>
              <span>✓ Proposal</span>
              <span>✓ Test Case</span>
              <span>✓ TOR</span>
              <span>✓ SLDC</span>
              <span>✓ Roles Metrix</span>
              <span>✓ User Manual</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.sectionBlock}>
        <h3 className={styles.sectionTitle}>{t.skills.manageTitle}</h3>
        <div className={styles.managementGrid}>
          <div className={styles.manageCard}>
            <div className={styles.cardHeaderInfo}>{t.skills.management}</div>
            <h4 className={styles.manageTitle}>Click up, Jira, Monday, and Lark</h4>
          </div>
          <div className={styles.manageCard}>
            <div className={styles.cardHeaderInfo}>{t.skills.diagramming}</div>
            <h4 className={styles.manageTitle}>Lucidchart, Draw.io, and Mermaid</h4>
          </div>
          <div className={styles.manageCard}>
            <div className={styles.cardHeaderInfo}>{t.skills.productivity}</div>
            <h4 className={styles.manageTitle}>Google Workspace and Microsoft Office</h4>
          </div>
          <div className={styles.manageCard}>
            <div className={styles.cardHeaderInfo}>{t.skills.designAI}</div>
            <h4 className={styles.manageTitle}>Figma, Canva and AI Tools</h4>
          </div>
          <div className={styles.manageCard}>
            <div className={styles.cardHeaderInfo}>{t.skills.dataViz}</div>
            <h4 className={styles.manageTitle}>Looker Studio, Power BI, Tableau Public, Metabase and Apache Superset</h4>
          </div>
          <div className={styles.manageCard}>
            <div className={styles.cardHeaderInfo}>{t.skills.apiTest}</div>
            <h4 className={styles.manageTitle}>Postman, Apidog and Curl</h4>
          </div>
        </div>
      </div>
    </section>
  );
}
