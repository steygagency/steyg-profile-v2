import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface PhilosophyPageProps {
  data: {
    title?: string;
    sections?: {
      subtitle: string;
      content: string;
    }[];
  };
}

export default function PhilosophyPage({ data }: PhilosophyPageProps) {
  return (
    <div className={styles.leftPage}>
      <h2 className={styles.pageTitle}>{data.title}</h2>
      {data.sections?.map((section, index) => (
        <div key={index} style={{ marginBottom: '2rem' }}>
          <h3 className={styles.subtitle}>{section.subtitle}</h3>
          <p className={styles.body}>{section.content}</p>
        </div>
      ))}
    </div>
  );
}