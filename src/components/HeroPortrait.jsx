import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PERSONAL_INFO } from '../data/personal';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SPRING_PHYSICS = { stiffness: 170, damping: 20, mass: 0.9 };
const GLOW_SPRING = { stiffness: 150, damping: 24 };

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function check3DSupport() {
  if (typeof window === 'undefined' || typeof CSS === 'undefined') return true;
  return CSS.supports('transform-style', 'preserve-3d');
}

/**
 * Interactive Hero portrait layered cleanly in front of a glowing circular gradient backdrop
 * and animated orbital ring, preserving original portrait brightness, proportions, and sharpness.
 */
export default function HeroPortrait() {
  const stageRef = useRef(null);
  const pointerStateRef = useRef({
    dragging: false,
    pointerType: 'mouse',
    startX: 0,
    startY: 0,
  });

  const reducedMotion = useReducedMotion();
  const [supports3D] = useState(check3DSupport);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const canAnimate3D = !reducedMotion && supports3D;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glowAlpha = useMotionValue(0.34);

  const smoothX = useSpring(rawX, SPRING_PHYSICS);
  const smoothY = useSpring(rawY, SPRING_PHYSICS);
  const smoothGlowAlpha = useSpring(glowAlpha, GLOW_SPRING);

  // Foreground portrait tilt (clamped gently, zero zoom/scale)
  const rotateY = useTransform(smoothX, [-1, 1], [-14, 14]);
  const rotateX = useTransform(smoothY, [-1, 1], [9, -9]);

  // Multi-plane counter-parallax so the portrait feels suspended in front of the circle
  const backGlowX = useTransform(smoothX, [-1, 1], [24, -24]);
  const backGlowY = useTransform(smoothY, [-1, 1], [16, -16]);
  const discX = useTransform(smoothX, [-1, 1], [14, -14]);
  const discY = useTransform(smoothY, [-1, 1], [10, -10]);
  const ringX = useTransform(smoothX, [-1, 1], [18, -18]);
  const ringY = useTransform(smoothY, [-1, 1], [13, -13]);

  // Subtle floor shadow under stage
  const shadowX = useTransform(smoothX, [-1, 1], [18, -18]);
  const shadowScaleX = useTransform(smoothY, [-1, 1], [0.94, 1.05]);

  const resetToCenter = () => {
    rawX.set(0);
    rawY.set(0);
    glowAlpha.set(0.34);
    setIsInteracting(false);
    setIsDragging(false);
  };

  const handlePointerEnter = (e) => {
    if (!canAnimate3D || e.pointerType !== 'mouse') return;
    setIsInteracting(true);
    glowAlpha.set(0.48);
  };

  const handlePointerDown = (e) => {
    if (!canAnimate3D) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    if (e.pointerType === 'mouse') {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    pointerStateRef.current = {
      dragging: true,
      pointerType: e.pointerType,
      startX: e.clientX,
      startY: e.clientY,
    };

    if (e.pointerType === 'mouse') {
      setIsDragging(true);
      setIsInteracting(true);
      glowAlpha.set(0.55);
    }
  };

  const handlePointerMove = (e) => {
    if (!canAnimate3D || !stageRef.current) return;

    const p = pointerStateRef.current;

    if (p.dragging) {
      const dx = e.clientX - p.startX;
      const dy = e.clientY - p.startY;

      if (p.pointerType !== 'mouse') {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        setIsInteracting(true);
        rawX.set(clamp(dx / 115, -1, 1));
        rawY.set(clamp(dy / 160, -0.55, 0.55));
        glowAlpha.set(0.48);
        return;
      }

      rawX.set(clamp(dx / 135, -1, 1));
      rawY.set(clamp(dy / 155, -1, 1));
      return;
    }

    if (e.pointerType === 'mouse') {
      const rect = stageRef.current.getBoundingClientRect();
      const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);

      rawX.set((px * 2 - 1) * 0.7);
      rawY.set((py * 2 - 1) * 0.7);
      glowAlpha.set(0.48);
    }
  };

  const handlePointerRelease = (e) => {
    if (!pointerStateRef.current.dragging) return;

    if (
      pointerStateRef.current.pointerType === 'mouse' &&
      e.currentTarget.hasPointerCapture?.(e.pointerId)
    ) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const wasTouch = pointerStateRef.current.pointerType !== 'mouse';
    pointerStateRef.current.dragging = false;
    setIsDragging(false);

    if (wasTouch || e.type === 'pointercancel') {
      resetToCenter();
      return;
    }

    rawX.set(0);
    rawY.set(0);
    glowAlpha.set(0.4);
  };

  const handlePointerLeave = () => {
    if (!canAnimate3D || pointerStateRef.current.dragging) return;
    resetToCenter();
  };

  const bottomEdgeBlendMask = {
    maskImage:
      'linear-gradient(to bottom, #000 0%, #000 88%, rgba(0, 0, 0, 0.6) 95%, transparent 100%)',
    WebkitMaskImage:
      'linear-gradient(to bottom, #000 0%, #000 88%, rgba(0, 0, 0, 0.6) 95%, transparent 100%)',
  };

  // Static accessible fallback (reduced-motion or unsupported 3D)
  if (!canAnimate3D) {
    return (
      <div className="relative mx-auto flex w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[430px] xl:max-w-[470px] flex-col items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[5%] left-1/2 -translate-x-1/2 w-[94%] aspect-square rounded-full bg-gradient-to-tr from-emerald-500/25 via-emerald-400/12 to-amber-500/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 36% 28%, rgba(52, 211, 153, 0.28) 0%, rgba(16, 185, 129, 0.14) 44%, rgba(245, 158, 11, 0.08) 74%, rgba(17, 22, 29, 0.85) 100%)',
          }}
          className="pointer-events-none absolute top-[6%] left-1/2 -translate-x-1/2 w-[88%] aspect-square rounded-full border border-emerald-400/25 shadow-[0_0_75px_-12px_rgba(16,185,129,0.4)]"
        />

        <div className="relative z-10 w-full" style={bottomEdgeBlendMask}>
          <img
            src={PERSONAL_INFO.profileImage}
            alt={`${PERSONAL_INFO.fullName} — ${PERSONAL_INFO.role}`}
            width={1122}
            height={1402}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="block w-full h-auto select-none object-contain"
          />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex w-full max-w-[300px] sm:max-w-[380px] md:max-w-[410px] lg:max-w-[440px] xl:max-w-[480px] 2xl:max-w-[520px] flex-col items-center"
    >
      {/* Interactive 2.5D Stage (pan-y keeps mobile vertical scroll unblocked) */}
      <div
        ref={stageRef}
        data-cursor="interactive"
        onPointerEnter={handlePointerEnter}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerRelease}
        onPointerCancel={handlePointerRelease}
        onPointerLeave={handlePointerLeave}
        style={{
          perspective: '1200px',
          touchAction: 'pan-y',
        }}
        className={`relative w-full select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        aria-label={`Interactive 3D portrait of ${PERSONAL_INFO.fullName}`}
      >
        {/* 3D Tilted Container (gentle idle vertical float without any zoom/scale) */}
        <motion.div
          animate={isInteracting ? { y: 0 } : { y: [-5, 5, -5] }}
          transition={
            isInteracting
              ? { duration: 0.45, ease: 'easeOut' }
              : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
          className="relative w-full"
        >
          {/* Layer 1 (-48px Z): Ambient Emerald & Amber atmospheric glow */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-48px)', transformStyle: 'preserve-3d' }}
            className="pointer-events-none absolute top-[3%] left-1/2 -translate-x-1/2 w-[98%] aspect-square"
          >
            <motion.div
              style={{
                x: backGlowX,
                y: backGlowY,
                opacity: smoothGlowAlpha,
              }}
              className="h-full w-full rounded-full bg-gradient-to-tr from-emerald-500/45 via-emerald-400/20 to-amber-500/35 blur-3xl"
            />
          </div>

          {/* Layer 2 (-28px Z): Large circular gradient backdrop behind portrait */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-28px)', transformStyle: 'preserve-3d' }}
            className="pointer-events-none absolute top-[6%] left-1/2 -translate-x-1/2 w-[88%] aspect-square"
          >
            <motion.div
              style={{
                x: discX,
                y: discY,
                background:
                  'radial-gradient(circle at 36% 28%, rgba(52, 211, 153, 0.3) 0%, rgba(16, 185, 129, 0.15) 44%, rgba(245, 158, 11, 0.09) 74%, rgba(17, 22, 29, 0.85) 100%)',
                boxShadow:
                  'inset 0 0 42px rgba(52, 211, 153, 0.14), 0 0 85px -12px rgba(16, 185, 129, 0.42)',
              }}
              className="h-full w-full rounded-full border border-emerald-400/25"
            />
          </div>

          {/* Layer 3 (-16px Z): Subtle animated circular orbital ring */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-16px)', transformStyle: 'preserve-3d' }}
            className="pointer-events-none absolute top-[2%] left-1/2 -translate-x-1/2 w-[96%] aspect-square"
          >
            <motion.div
              style={{ x: ringX, y: ringY }}
              className="h-full w-full"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="relative h-full w-full rounded-full border border-dashed border-emerald-400/22"
              >
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-emerald-400/80 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                <span className="absolute bottom-[14%] right-[13%] h-1.5 w-1.5 rounded-full bg-amber-400/80 shadow-[0_0_10px_rgba(245,158,11,0.85)]" />
              </motion.div>
            </motion.div>
          </div>

          {/* Layer 4 (+26px Z): Original bright, sharp portrait positioned cleanly in front */}
          <div
            style={{
              transform: 'translateZ(26px)',
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full"
          >
            <div style={bottomEdgeBlendMask}>
              <img
                src={PERSONAL_INFO.profileImage}
                alt={`${PERSONAL_INFO.fullName} — ${PERSONAL_INFO.role}`}
                width={1122}
                height={1402}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                draggable={false}
                className="pointer-events-none block w-full h-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.55)]"
              />
            </div>
          </div>
        </motion.div>

        {/* Ground depth shadow */}
        <motion.div
          aria-hidden="true"
          style={{
            x: shadowX,
            scaleX: shadowScaleX,
          }}
          className="pointer-events-none mx-auto -mt-3 h-6 w-3/5 rounded-full bg-black/70 blur-xl"
        />
      </div>

      <p className="mt-2 font-mono text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-zinc-500/80 select-none">
        {/* Move or Drag to Tilt */}
        VISHNU RAJ R
      </p>
    </motion.div>
  );
}
