import React from 'react';
import styles from '../../../styles/lookbook.module.css';

interface CaseStudyVisualPageProps {
  data: {
    client?: string;
    project?: string;
    image?: string;
  };
}

export default function CaseStudyVisualPage({ data }: CaseStudyVisualPageProps) {
  const style = data.image ? { backgroundImage: `url(${data.image})` } : {};
  return (
    <div className={styles.caseStudyVisual} style={style}>
      <div className={styles.visualOverlay}>
        <h2 className={styles.caseStudyClient}>{data.client}</h2>
        <p className={styles.caseStudyProject}>{data.project}</p>
      </div>
    </div>
  );
}