import { useEffect, useRef } from 'react';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Subtle studio mouse-following radial lighting layer.
 */
export default function MouseSpotlight() {
  const { isFinePointer } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();
  const overlayRef = useRef(null);

  useEffect(() => {
    if (!isFinePointer || reducedMotion || typeof window === 'undefined') return undefined;

    let rafId = 0;
    let nextX = window.innerWidth * 0.5;
    let nextY = window.innerHeight * 0.35;

    const paint = () => {
      rafId = 0;
      if (overlayRef.current) {
        overlayRef.current.style.background = `radial-gradient(640px circle at ${nextX}px ${nextY}px, rgba(16, 185, 129, 0.065), rgba(245, 158, 11, 0.025) 38%, transparent 72%)`;
      }
    };

    const handleMove = (e) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(paint);
      }
    };

    paint();
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-500"
    />
  );
}
