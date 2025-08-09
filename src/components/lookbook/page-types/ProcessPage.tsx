import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styles from '../../../styles/lookbook.module.css';
import { useLookbook } from '../../../contexts/LookbookContext';

interface ProcessPageProps {
  data: {
    title?: string;
    intro?: string;
    steps?: {
      name: string;
      description: string;
    }[];
  };
}

export default function ProcessPage({ data }: ProcessPageProps) {
  const { currentPageIndex, isAnimating, pages } = useLookbook();
  const pageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const currentPage = pages[currentPageIndex];
    if (pageRef.current && currentPage?.type === 'process' && !isAnimating) {
      const steps = pageRef.current.querySelectorAll(`.${styles.processStep}`);
      const lines = pageRef.current.querySelectorAll(`.${styles.processLine}`);
      
      timelineRef.current = gsap.timeline({ paused: true })
        .fromTo(steps, 
          { opacity: 0, y: 30 }, 
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.2, ease: 'power2.out' }
        )
        .fromTo(lines, 
          { strokeDashoffset: 500 }, 
          { strokeDashoffset: 0, duration: 1, ease: 'power1.inOut' },
          "-=0.5" // Start line animation slightly after steps start appearing
        );
        
      timelineRef.current.play();
    } else if (timelineRef.current) {
      timelineRef.current.revert();
    }
  }, [currentPageIndex, isAnimating, pages]);

  return (
    <div ref={pageRef} className={`${styles.spread} ${styles.processPage}`}>
      <div className={styles.leftPage}>
        <h2 className={styles.pageTitle}>{data.title}</h2>
        <p className={styles.pageIntro}>{data.intro}</p>
      </div>
      <div className={styles.rightPage}>
        <div className={styles.processFlow}>
          {data.steps?.map((step, index) => (
            <React.Fragment key={index}>
              <div className={styles.processStep}>
                <div className={styles.stepNumber}>{`0${index + 1}`}</div>
                <h4 className={styles.stepName}>{step.name}</h4>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
              {index < (data.steps?.length || 0) - 1 && (
                <svg className={styles.processConnector} viewBox="0 0 100 100">
                  <path className={styles.processLine} d="M 50 0 V 100" />
                </svg>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}