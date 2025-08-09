import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface StoryPageProps {
  data: {
    title?: string;
    sections?: {
      subtitle: string;
      content: string[] | string;
    }[];
  };
}

export default function StoryPage({ data }: StoryPageProps) {
  return (
    <div className={`${styles.leftPage} ${styles.storyPage}`}>
      <h2 className={styles.pageTitle}>{data.title}</h2>
      {data.sections?.map((section, index) => (
        <div key={index} style={{ marginBottom: '2rem' }}>
          <h3 className={styles.subtitle}>{section.subtitle}</h3>
          {Array.isArray(section.content) ? 
            section.content.map((paragraph: string, pIndex: number) => (
              <p key={pIndex} className={styles.body}>{paragraph}</p>
            )) :
            <p className={styles.body}>{section.content}</p>
          }
        </div>
      ))}
    </div>
  );
}