import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface LetterPageProps {
  data: {
    title?: string;
    greeting?: string;
    body?: string[];
    salutation?: string;
    signature?: {
      name?: string;
      title?: string;
    };
  };
}

export default function LetterPage({ data }: LetterPageProps) {
  return (
    <div className={`${styles.rightPage} ${styles.letterPage}`}>
      <h2 className={styles.pageTitle}>{data.title}</h2>
      <div className={styles.letterBody}>
        <p>{data.greeting}</p>
        {data.body?.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <div className={styles.signatureBlock}>
        <p>{data.salutation}</p>
        <div className={styles.signatureName}>{data.signature?.name}</div>
        <div className={styles.signatureTitle}>{data.signature?.title}</div>
      </div>
    </div>
  );
}