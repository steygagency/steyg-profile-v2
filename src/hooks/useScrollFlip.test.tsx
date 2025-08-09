import { renderHook, act } from '@testing-library/react';
import { useScrollFlip } from './useScrollFlip';

describe('useScrollFlip', () => {
  it('should call onPageChange with direction 1 on scroll down', () => {
    const onPageChange = jest.fn();
    renderHook(() => useScrollFlip({ onPageChange }));

    act(() => {
      window.dispatchEvent(new WheelEvent('wheel', { deltaY: 100 }));
    });

    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it('should call onPageChange with direction -1 on scroll up', () => {
    const onPageChange = jest.fn();
    renderHook(() => useScrollFlip({ onPageChange }));

    act(() => {
      window.dispatchEvent(new WheelEvent('wheel', { deltaY: -100 }));
    });

    expect(onPageChange).toHaveBeenCalledWith(-1);
  });

  it('should call onPageChange with direction 1 on ArrowRight key down', () => {
    const onPageChange = jest.fn();
    renderHook(() => useScrollFlip({ onPageChange }));

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    });

    expect(onPageChange).toHaveBeenCalledWith(1);
  });

  it('should call onPageChange with direction -1 on ArrowLeft key down', () => {
    const onPageChange = jest.fn();
    renderHook(() => useScrollFlip({ onPageChange }));

    act(() => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    });

    expect(onPageChange).toHaveBeenCalledWith(-1);
  });

  it('should not call onPageChange if scroll is within cooldown period', () => {
    const onPageChange = jest.fn();
    renderHook(() => useScrollFlip({ onPageChange }));

    act(() => {
      window.dispatchEvent(new WheelEvent('wheel', { deltaY: 100 }));
    });
    act(() => {
      window.dispatchEvent(new WheelEvent('wheel', { deltaY: 100 }));
    });

    expect(onPageChange).toHaveBeenCalledTimes(1);
  });
});