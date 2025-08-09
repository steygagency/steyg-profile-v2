import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface AIPowerPageProps {
  data: {
    title?: string;
    intro?: string;
    features?: string[];
  };
}

export default function AIPowerPage({ data }: AIPowerPageProps) {
  return (
    <div className={`${styles.rightPage} ${styles.aiPowerPage}`}>
      <h2 className={styles.pageTitle} style={{ color: '#00d4ff' }}>{data.title}</h2>
      <p className={styles.body} style={{ color: '#ccc' }}>{data.intro}</p>
      <div style={{ marginTop: '2rem' }}>
        {data.features?.map((feature, index) => (
          <div key={index} className={`${styles.featureCard} ${styles.interactive}`}>
            <p className={styles.body} style={{ color: 'white' }}>• {feature}</p>
          </div>
        ))}
      </div>
    </div>
  );
}