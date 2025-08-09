import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface CoreValuesPageProps {
  data: {
    title?: string;
    values?: {
      name: string;
      description: string;
    }[];
  };
}

export default function CoreValuesPage({ data }: CoreValuesPageProps) {
  return (
    <div className={`${styles.rightPage} ${styles.coreValuesPage}`}>
      <h2 className={styles.pageTitle}>{data.title}</h2>
      <div className={styles.valuesGrid}>
        {data.values?.map((value, index) => (
          <div key={index} className={`${styles.valueCard} ${styles.interactive}`}>
            <h4 className={styles.valueName}>{value.name}</h4>
            <p className={styles.valueDescription}>{value.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}