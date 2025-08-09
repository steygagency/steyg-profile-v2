import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface CoverPageProps {
  data: {
    title?: string;
    subtitle?: string;
    slogan?: string;
  };
}

export default function CoverPage({ data }: CoverPageProps) {
  return (
    <div className={styles.coverPage}>
      <div className={styles.coverContent}>
        <div className={`${styles.logo} ${styles.shimmer}`}>
          STEYG
        </div>
        <h2 className={styles.coverTitle}>
          {data?.title || 'HỒ SƠ NĂNG LỰC'}
        </h2>
        <p className={styles.coverSlogan}>
          {data?.slogan || 'Show Them Everything You Got'}
        </p>
      </div>
    </div>
  );
}