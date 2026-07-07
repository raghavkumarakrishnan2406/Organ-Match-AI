export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#050816] px-6 text-center text-white">
      <div>
        <div className="mx-auto size-14 animate-pulse rounded-3xl border border-[#EAE0CF]/25 bg-[#EAE0CF]/10" />
        <p className="mt-5 text-sm font-bold uppercase tracking-[0.26em] text-[#EAE0CF]/70">
          Loading matching engine
        </p>
      </div>
    </div>
  );
}
