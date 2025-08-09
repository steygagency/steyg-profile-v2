import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface TeamPageProps {
  data: {
    title?: string;
    body?: string;
    outro?: string;
    roles?: string[];
  };
}

export default function TeamPage({ data }: TeamPageProps) {
  return (
    <div className={styles.leftPage}>
      <h2 className={styles.pageTitle}>{data.title}</h2>
      <p className={styles.body}>{data.body}</p>
      <p className={styles.body}>{data.outro}</p>
      <div style={{ marginTop: '2rem' }}>
        {data.roles?.map((role, index) => (
          <div key={index} style={{ marginBottom: '0.5rem' }}>
            <span className={styles.body}>• {role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}