import { useEffect, useState } from 'react';

function detectWebGL() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Inspect device viewport, pointer type, and WebGL capability for responsive 3D fallbacks.
 */
export function useDeviceCapabilities() {
  const [capabilities, setCapabilities] = useState(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, isFinePointer: true, webglSupported: true };
    }
    return {
      isMobile: window.innerWidth < 768,
      isFinePointer: window.matchMedia('(pointer: fine) and (hover: hover)').matches,
      webglSupported: detectWebGL(),
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const pointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const update = () => {
      setCapabilities((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
        isFinePointer: pointerQuery.matches,
      }));
    };

    update();
    window.addEventListener('resize', update, { passive: true });
    pointerQuery.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      pointerQuery.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}
