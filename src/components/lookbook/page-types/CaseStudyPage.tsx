import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styles from '../../../styles/lookbook.module.css';
import { useLookbook } from '../../../contexts/LookbookContext';

interface CaseStudyPageProps {
  data: {
    client?: string;
    project?: string;
    field?: string;
    context?: string;
    solution?: string;
    results?: {
      value: string;
      description: string;
    }[];
  };
}

function AnimatedNumber({ value }: { value: string }) {
  const numberRef = useRef<HTMLHeadingElement>(null);
  const { currentPageIndex, isAnimating, pages } = useLookbook();

  useEffect(() => {
    const element = numberRef.current;
    const currentPage = pages[currentPageIndex];
    if (element && currentPage?.type === 'case_study' && !isAnimating) {
      const numericValue = parseFloat(value.replace(/[^0-9.-]+/g,""));
      const isNumeric = !isNaN(numericValue);

      if (isNumeric) {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: numericValue,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => {
            element.textContent = Math.ceil(counter.val).toLocaleString('en-US');
          }
        });
      }
    }
  }, [currentPageIndex, isAnimating, value, pages]);

  return <h4 ref={numberRef} className={`${styles.highlight} ${styles.resultValue}`}>{value}</h4>;
}

export default function CaseStudyPage({ data }: CaseStudyPageProps) {
  return (
    <>
      <div className={`${styles.leftPage} ${styles.caseStudyVisual}`}>
        <h2 className={styles.caseStudyClient}>{data.client}</h2>
        <p className={styles.caseStudyProject}>{data.project}</p>
      </div>
      <div className={`${styles.rightPage} ${styles.caseStudyContent}`}>
        <div>
          <h3 className={styles.sectionTitle}>Thách thức</h3>
          <p className={styles.body}>{data.context}</p>
        </div>
        <div>
          <h3 className={styles.sectionTitle}>Giải pháp</h3>
          <p className={styles.body}>{data.solution}</p>
        </div>
        <div>
          <h3 className={styles.sectionTitle}>Kết quả</h3>
          <div className={styles.resultsGrid}>
            {data.results?.map((result, index) => (
              <div key={index} className={`${styles.resultCard} ${styles.interactive}`}>
                <AnimatedNumber value={result.value} />
                <p className={styles.resultDescription}>{result.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}