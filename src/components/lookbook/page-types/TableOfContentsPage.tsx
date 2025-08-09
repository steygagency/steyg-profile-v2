import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface TableOfContentsPageProps {
  data: {
    title?: string;
    items?: {
      text: string;
      page: number;
    }[];
  };
}

export default function TableOfContentsPage({ data }: TableOfContentsPageProps) {
  return (
    <div className={`${styles.leftPage} ${styles.tocPage}`}>
      <h2 className={styles.pageTitle}>{data.title}</h2>
      <ul className={styles.tocList}>
        {data.items?.map((item, index) => (
          <li key={index} className={styles.tocItem}>
            <span className={styles.tocText}>{item.text}</span>
            <span className={styles.tocDots}></span>
            <span className={styles.tocPageNum}>{item.page}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}