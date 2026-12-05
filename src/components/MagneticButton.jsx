import { useRef, useState } from 'react';
import { cn } from '../utils/cn';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

/**
 * Interactive magnetic button / anchor that gently pulls toward the cursor on hover.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  as = 'button',
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const { isFinePointer } = useDeviceCapabilities();

  const magneticActive = isFinePointer && !reducedMotion;

  const handlePointerMove = (e) => {
    if (!magneticActive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - centerX) * strength,
      y: (e.clientY - centerY) * strength,
    });
  };

  const handlePointerLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        magneticActive
          ? {
              transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
              transition:
                offset.x === 0 && offset.y === 0
                  ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 0.12s ease-out',
            }
          : undefined
      }
      className={cn(
        'inline-flex items-center justify-center gap-2 select-none',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
