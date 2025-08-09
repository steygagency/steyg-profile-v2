import { useEffect, useRef, useCallback } from 'react';

interface UseScrollFlipOptions {
  onPageChange: (direction: number) => void;
}

export function useScrollFlip({ onPageChange }: UseScrollFlipOptions) {
  const lastInteractionTime = useRef(Date.now());
  // Cooldown to prevent rapid firing, can be adjusted
  const interactionCooldown = 400; 

  const handleInteraction = useCallback((direction: number) => {
    const now = Date.now();
    if (now - lastInteractionTime.current < interactionCooldown) {
      return;
    }
    lastInteractionTime.current = now;
    onPageChange(direction);
  }, [onPageChange]);

  const handleWheel = useCallback((event: WheelEvent) => {
    event.preventDefault();
    const direction = event.deltaY > 0 ? 1 : -1;
    handleInteraction(direction);
  }, [handleInteraction]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    let direction = 0;
    if (event.key === 'ArrowRight' || event.key === ' ') {
      direction = 1;
    } else if (event.key === 'ArrowLeft') {
      direction = -1;
    }

    if (direction !== 0) {
      event.preventDefault();
      handleInteraction(direction);
    }
  }, [handleInteraction]);

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleWheel, handleKeyDown]);
}