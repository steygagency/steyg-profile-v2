import React from 'react';
import styles from '../../../styles/lookbook.module.css';

// A placeholder for icons - in a real project, you'd use an icon library or SVGs
function ServiceIcon() {
  return (
    <div className={styles.serviceIcon}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
      </svg>
    </div>
  );
}

interface ServicesPageProps {
  data: {
    title?: string;
    intro?: string;
    services?: {
      name: string;
      solution: string;
    }[];
  };
}

export default function ServicesPage({ data }: ServicesPageProps) {
  // Split services for a 3x2 grid across two pages
  const leftServices = data.services?.slice(0, 3) || [];
  const rightServices = data.services?.slice(3, 6) || [];

  return (
    <>
      <div className={`${styles.leftPage} ${styles.servicesPage}`}>
        <h2 className={styles.pageTitle}>{data.title}</h2>
        <p className={styles.pageIntro}>{data.intro}</p>
        <div className={styles.servicesGrid}>
          {leftServices.map((service, index) => (
            <div key={index} className={`${styles.serviceCard} ${styles.interactive}`}>
              <ServiceIcon />
              <h4 className={styles.serviceName}>{service.name}</h4>
              <p className={styles.serviceSolution}>{service.solution}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={`${styles.rightPage} ${styles.servicesPage}`}>
        <div className={styles.servicesGrid} style={{ paddingTop: 'calc(3rem + 3rem)' }}> {/* Align with left page title */}
          {rightServices.map((service, index) => (
            <div key={index} className={`${styles.serviceCard} ${styles.interactive}`}>
              <ServiceIcon />
              <h4 className={styles.serviceName}>{service.name}</h4>
              <p className={styles.serviceSolution}>{service.solution}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}