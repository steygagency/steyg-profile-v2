import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface CaseStudiesIntroPageProps {
  data: {
    title?: string;
    intro?: string;
  };
}

export default function CaseStudiesIntroPage({ data }: CaseStudiesIntroPageProps) {
  return (
    <div className={styles.caseStudiesIntroPage}>
      <div>
        <h1 className={styles.introTitle}>{data.title}</h1>
        <p className={styles.introText}>{data.intro}</p>
        <div className={styles.introDecor}>
          <div />
          <div />
          <div />
        </div>
      </div>
    </div>
  );
}