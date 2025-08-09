'use client';

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { loadBookData, parseContentToPages, type ParsedPage } from '../utils/content-parser';
import { audioManager } from '../utils/AudioManager';
import { LookbookProvider } from '../contexts/LookbookContext';
import { useScrollFlip } from '../hooks/useScrollFlip';
import { animationManager } from '../utils/AnimationManager';
import { Canvas } from '@react-three/fiber';
import InteractivePage from './lookbook/InteractivePage';
import ProgressBar from './ProgressBar';
import SoundToggle from './SoundToggle';
import styles from '../styles/lookbook.module.css';
import PageContentRenderer from './lookbook/PageContentRenderer';

export default function Lookbook() {
  const [pages, setPages] = useState<ParsedPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  
  const prevPageIndexRef = useRef(currentPageIndex);
  const containerRef = useRef<HTMLDivElement>(null);

  // --- Responsive Handling ---
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // --- Data Loading ---
  useEffect(() => {
    async function loadContent() {
      try {
        const bookData = await loadBookData();
        setPages(parseContentToPages(bookData));
      } catch (err) {
        console.error('Failed to load lookbook content:', err);
        setError('Failed to load lookbook content.');
      } finally {
        setIsLoading(false);
      }
    }
    loadContent();
  }, []);

  // --- Page Navigation Logic ---
  const handlePageChange = useCallback((direction: number) => {
    if (animationManager.getIsAnimating()) return;

    setCurrentPageIndex(prev => {
      const newIndex = prev + direction;
      if (newIndex >= 0 && newIndex < pages.length) {
        return newIndex;
      }
      return prev;
    });
  }, [pages.length]);

  const goToPage = useCallback((pageIndex: number) => {
    if (animationManager.getIsAnimating()) return;
    if (pageIndex >= 0 && pageIndex < pages.length) {
      setCurrentPageIndex(pageIndex);
    }
  }, [pages.length]);

  // --- Animation Trigger ---
  useEffect(() => {
    if (currentPageIndex === prevPageIndexRef.current || pages.length === 0) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const currentPageEl = container.querySelector(`[data-page="${prevPageIndexRef.current}"]`) as HTMLElement;
    const nextPageEl = container.querySelector(`[data-page="${currentPageIndex}"]`) as HTMLElement;

    if (currentPageEl && nextPageEl) {
      const direction = currentPageIndex > prevPageIndexRef.current ? 'next' : 'prev';
      audioManager.playPageFlip();
      animationManager.flipPage(currentPageEl, nextPageEl, direction).then(() => {
        prevPageIndexRef.current = currentPageIndex;
      });
    } else {
       prevPageIndexRef.current = currentPageIndex;
    }
  }, [currentPageIndex, pages]);

  // --- Input Handling ---
  useScrollFlip({
    onPageChange: handlePageChange,
  });

  // --- UI Rendering ---
  const pagesToRender = useMemo(() => {
    return pages.filter((_, index) => Math.abs(index - currentPageIndex) <= 1);
  }, [pages, currentPageIndex]);

  const handleSoundToggle = (enabled: boolean) => {
    setSoundEnabled(enabled);
    audioManager.setEnabled(enabled);
    if (enabled) {
      audioManager.playButtonClick();
    }
  };

  if (isLoading) {
    return <div className={styles.messageScreen}>Đang tải Digital Lookbook...</div>;
  }

  if (error) {
    return (
      <div className={`${styles.messageScreen} ${styles.error}`}>
        <div>
          <h2>Có lỗi xảy ra</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className={styles.button}>
            Thử lại
          </button>
        </div>
      </div>
    );
  }
  
  const progress = pages.length > 1 ? (currentPageIndex / (pages.length - 1)) * 100 : 0;
  const hasPrev = currentPageIndex > 0;
  const hasNext = currentPageIndex < pages.length - 1;

  const contextValue = {
    pages,
    currentPageIndex,
    isAnimating: animationManager.getIsAnimating(),
    soundEnabled,
    goToPage,
    setSoundEnabled,
  };

  return (
    <LookbookProvider value={contextValue}>
      <div className={styles.lookbook}>
        {isMobile ? (
          <div className={styles.mobilePageContainer}>
            {pages.length > 0 && (
              <div className={`${styles.page} ${styles.spread}`}>
                <div className={`${styles.leftPage} showOnMobile`}>
                  <PageContentRenderer page={pages[currentPageIndex]} />
                </div>
              </div>
            )}
          </div>
        ) : (
          <Canvas camera={{ position: [0, 0, 3.5] }}>
            <ambientLight intensity={0.5} />
            <directionalLight intensity={1} position={} />
            {pagesToRender.map((page) => (
              <InteractivePage
                key={page.id}
                page={page}
                isFlipping={animationManager.getIsAnimating()}
                direction={currentPageIndex > prevPageIndexRef.current ? 'next' : 'prev'}
                progress={0} // This will be driven by GSAP later
              />
            ))}
          </Canvas>
        )}

        <ProgressBar
          progress={progress}
          currentPage={currentPageIndex}
          totalPages={pages.length}
          onGoToPage={goToPage}
        />
        <SoundToggle onToggle={handleSoundToggle} isChecked={soundEnabled} />

        <div className={styles.navHints}>
          <div>Cuộn chuột hoặc dùng phím mũi tên để lật trang</div>
          <div style={{ fontSize: '12px', marginTop: '5px' }}>
            {hasPrev && '← Trang trước'}
            {hasPrev && hasNext && ' • '}
            {hasNext && 'Trang sau →'}
          </div>
        </div>
      </div>
    </LookbookProvider>
  );
}