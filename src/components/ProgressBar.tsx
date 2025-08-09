import React from 'react';
import styles from '../styles/lookbook.module.css';

interface ProgressBarProps {
  progress: number;
  currentPage: number;
  totalPages: number;
  onGoToPage?: (pageIndex: number) => void;
}

export default function ProgressBar({ 
  progress, 
  currentPage, 
  totalPages, 
  onGoToPage 
}: ProgressBarProps) {
  
  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!onGoToPage) return;
    
    const rect = event.currentTarget.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const percentage = clickX / rect.width;
    const targetPage = Math.round(percentage * (totalPages - 1));
    
    onGoToPage(targetPage);
  };

  return (
    <div
      className={styles.progressBar}
      onClick={handleClick}
      role="progressbar"
      title={`Trang ${currentPage + 1} / ${totalPages}`}
      aria-valuenow={currentPage + 1}
      aria-valuemin={1}
      aria-valuemax={totalPages}
      aria-valuetext={`Trang ${currentPage + 1} của ${totalPages}`}
    >
      <div
        className={styles.progressFill}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}