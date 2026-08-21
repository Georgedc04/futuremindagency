export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      {/* Ambient Brand Aura */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#1262af]/10 blur-3xl transform-gpu" />

      <div className="relative flex flex-col items-center gap-4">
        {/* Animated Brand Ring Spinner */}
        <div className="relative flex h-12 w-12 items-center justify-center">
          <div className="absolute h-full w-full animate-ping rounded-full bg-[#1262af]/20 duration-1000" />
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-100 border-t-[#1262af]" />
        </div>

        {/* Minimal Clinical Label */}
        <div className="flex flex-col items-center leading-none">
          <span className="text-xs font-extrabold tracking-tight text-slate-900">
            FUTURE MIND
          </span>
          <span className="mt-1 text-[8.5px] font-bold uppercase tracking-[0.25em] text-[#1262af]">
            LOADING
          </span>
        </div>
      </div>
    </div>
  );
}