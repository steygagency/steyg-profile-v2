import { gsap } from 'gsap';

const ANIMATION_DURATION = 1.0; // Reduced duration
const EASE_TYPE = 'power2.inOut'; // Changed easing

class AnimationManager {
  private timeline: gsap.core.Timeline;
  private isAnimating: boolean = false;

  constructor() {
    this.timeline = gsap.timeline({
      paused: true,
      onComplete: () => {
        this.isAnimating = false;
      },
    });
  }

  public getIsAnimating(): boolean {
    return this.isAnimating;
  }

  public flipPage(
    currentPageEl: HTMLElement,
    nextPageEl: HTMLElement,
    direction: 'next' | 'prev'
  ): Promise<void> {
    return new Promise((resolve) => {
      if (this.isAnimating) {
        resolve();
        return;
      }
      this.isAnimating = true;

      this.timeline.clear();

      const bookContainer = currentPageEl.closest(`.${"styles.lookbook"}`);

      if (direction === 'next') {
        this.timeline
          .set(bookContainer, { perspective: 1000 })
          .set(currentPageEl, { zIndex: 2, willChange: 'transform' })
          .set(nextPageEl, { zIndex: 1, willChange: 'transform' })
          .to(currentPageEl, {
            rotationY: -180,
            transformOrigin: 'left center',
            duration: ANIMATION_DURATION,
            ease: EASE_TYPE,
          });
      } else {
        this.timeline
          .set(bookContainer, { perspective: 1000 })
          .set(currentPageEl, { zIndex: 1, willChange: 'transform' })
          .set(nextPageEl, { zIndex: 2, rotationY: -180, transformOrigin: 'left center', willChange: 'transform' })
          .to(nextPageEl, {
            rotationY: 0,
            transformOrigin: 'left center',
            duration: ANIMATION_DURATION,
            ease: EASE_TYPE,
          });
      }

      this.timeline.eventCallback('onComplete', () => {
        this.isAnimating = false;
        // Reset styles after animation
        gsap.set([currentPageEl, nextPageEl, bookContainer], { clearProps: 'all' });
        resolve();
      });

      this.timeline.play(0);
    });
  }
}

export const animationManager = new AnimationManager();