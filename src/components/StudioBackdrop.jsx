/**
 * Lightweight architectural studio backdrop with subtle dot matrix and soft radial depth.
 */
export default function StudioBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="animate-studio-breathe absolute -top-44 -left-36 h-[32rem] w-[32rem] rounded-full bg-emerald-500/8 blur-[130px]" />
      <div
        className="animate-studio-breathe absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full bg-amber-500/6 blur-[140px]"
        style={{ animationDelay: '-4s' }}
      />

      <div
        className="bg-atelier-dots absolute inset-0 opacity-75"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 30%, rgba(0,0,0,0.8) 15%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 30%, rgba(0,0,0,0.8) 15%, transparent 100%)',
        }}
      />
    </div>
  );
}
