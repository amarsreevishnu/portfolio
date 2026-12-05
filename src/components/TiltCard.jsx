import { useRef, useState } from 'react';
import { cn } from '../utils/cn';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

/**
 * Interactive perspective card with cursor-tracked studio spotlight glow.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  glowColor = 'rgba(16, 185, 129, 0.14)',
  ...props
}) {
  const cardRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { isFinePointer } = useDeviceCapabilities();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const canTilt = isFinePointer && !reducedMotion;

  const handlePointerMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * maxTilt * 2;
    const rx = -(py - 0.5) * maxTilt * 2;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        canTilt
          ? {
              transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(0)`,
              transition: tilt.active
                ? 'transform 0.12s ease-out'
                : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={cn(
        'relative rounded-2xl atelier-card glow-border-card overflow-hidden',
        className
      )}
      {...props}
    >
      {canTilt && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, ${glowColor}, transparent 60%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
