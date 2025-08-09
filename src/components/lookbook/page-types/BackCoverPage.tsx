import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface BackCoverPageProps {
  data: {
    website?: string;
  };
}

export default function BackCoverPage({ data }: BackCoverPageProps) {
  return (
    <div className={styles.coverPage}>
      <div className={styles.coverContent}>
        <div className={styles.logo}>
          STEYG
        </div>
        <p className={styles.coverSlogan}>
          {data?.website || 'steyg.agency'}
        </p>
      </div>
    </div>
  );
}