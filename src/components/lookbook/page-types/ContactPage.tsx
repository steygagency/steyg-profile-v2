import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface ContactPageProps {
  data: {
    title?: string;
    body?: string;
    cta?: string;
    info?: {
      company?: string;
      address?: string;
      email?: string;
      hotline?: string;
      website?: string;
    };
  };
}

export default function ContactPage({ data }: ContactPageProps) {
  return (
    <div className={`${styles.rightPage} ${styles.contactPage}`}>
      <h2 className={styles.pageTitle} style={{ color: 'white' }}>{data.title}</h2>
      <p className={styles.body} style={{ color: 'white' }}>{data.body}</p>
      <p className={styles.body} style={{ color: 'white' }}>{data.cta}</p>
      
      <div style={{ marginTop: '2rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <strong>{data.info?.company}</strong>
        </div>
        <div style={{ marginBottom: '0.5rem' }}>{data.info?.address}</div>
        <div style={{ marginBottom: '0.5rem' }}>{data.info?.email}</div>
        <div style={{ marginBottom: '0.5rem' }}>{data.info?.hotline}</div>
        <div style={{ marginBottom: '0.5rem' }}>{data.info?.website}</div>
      </div>
    </div>
  );
}