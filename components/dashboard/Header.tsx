export default function Header() {
  return <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-white/[.06] bg-[#090a0c]/80 px-5 backdrop-blur-2xl sm:px-8 lg:px-10">
    <div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg border border-[#C9A227]/30 bg-[#C9A227]/10 text-xs font-black text-[#d9b83e] lg:hidden">SC</span><div><p className="text-sm font-semibold tracking-wide text-zinc-100">Executive Operations Center</p><p className="hidden text-[11px] text-zinc-600 sm:block">SC Unlimited · Unified command workspace</p></div></div>
    <div className="flex items-center gap-3"><span className="hidden text-[10px] uppercase tracking-[.16em] text-zinc-600 sm:block">System status</span><span className="flex items-center gap-2 rounded-full border border-[#22D3EE]/20 bg-[#22D3EE]/[.07] px-3 py-1.5 text-[11px] font-semibold text-[#22D3EE]"><i className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />Operational</span></div>
  </header>;
}
