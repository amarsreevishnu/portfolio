import { useEffect, useRef, useState } from 'react';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Sleek custom desktop cursor with spring-lagged outer halo.
 * Disabled automatically on touch devices or when reduced motion is preferred.
 */
export default function CustomCursor() {
  const { isFinePointer } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();
  const enabled = isFinePointer && !reducedMotion;

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled || typeof document === 'undefined') {
      document.body.classList.remove('has-custom-cursor');
      return undefined;
    }

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHoveringInteractive = false;
    let rafId = 0;

    const updateFrame = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${isHoveringInteractive ? 0.6 : 1})`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${isHoveringInteractive ? 1.55 : 1})`;
        ringRef.current.style.borderColor = isHoveringInteractive
          ? 'rgba(245, 158, 11, 0.72)'
          : 'rgba(16, 185, 129, 0.45)';
      }

      rafId = window.requestAnimationFrame(updateFrame);
    };

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target;
      isHoveringInteractive = Boolean(
        target?.closest?.('a, button, input, textarea, [role="button"], [data-cursor="interactive"]')
      );
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(updateFrame);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-emerald-400/45 transition-[border-color,transform] duration-150 ease-out"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.85)]"
        style={{ willChange: 'transform' }}
      />
    </div>
  );
}
