// GSAP setup và configuration
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// GSAP default settings
gsap.config({
  force3D: true,
  nullTargetWarn: false,
});

// Animation durations và easing
export const ANIMATION_CONFIG = {
  pageFlip: {
    duration: 1.0,
    ease: "power2.inOut"
  },
  microInteraction: {
    duration: 0.3,
    ease: "power2.out"
  }
};

// Core page flip animation
export function createPageFlipAnimation(
  currentPage: HTMLElement, // The page we are flipping *away from*
  nextPage: HTMLElement,    // The page we are flipping *to*
  direction: 'next' | 'prev'
): gsap.core.Timeline {
  const tl = gsap.timeline();

  if (direction === 'next') {
    // Page we are going to is underneath
    gsap.set(currentPage, { zIndex: 2 });
    gsap.set(nextPage, { zIndex: 1 });

    // Animate the current page away
    tl.to(currentPage, {
      rotationY: -180,
      transformOrigin: 'left center',
      duration: ANIMATION_CONFIG.pageFlip.duration,
      ease: ANIMATION_CONFIG.pageFlip.ease,
    });
  } else { // direction === 'prev'
    // Page we are going to (the previous page) starts flipped and animates into view
    gsap.set(currentPage, { zIndex: 1 }); // Current page is underneath
    gsap.set(nextPage, { zIndex: 2, rotationY: -180, transformOrigin: 'left center' }); // Page to flip to is on top and pre-rotated

    // Animate the new page into view
    tl.to(nextPage, {
      rotationY: 0,
      duration: ANIMATION_CONFIG.pageFlip.duration,
      ease: ANIMATION_CONFIG.pageFlip.ease,
    });
  }

  return tl;
}

// Utility functions
export function setupPageCSS(element: HTMLElement) {
  gsap.set(element, {
    transformStyle: 'preserve-3d',
    backfaceVisibility: 'hidden',
    perspective: 1000,
  });
}

export function resetPagePosition(element: HTMLElement) {
  gsap.set(element, {
    rotationY: 0,
    transformOrigin: 'center center',
    display: '', // Reset display to be controlled by CSS classes
    zIndex: '' // Reset zIndex
  });
}