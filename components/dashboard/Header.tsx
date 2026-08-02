"use client";
import {useEffect,useState} from "react";

export default function Header(){
  const[now,setNow]=useState<Date|null>(null);
  useEffect(()=>{const update=()=>setNow(new Date());const first=window.setTimeout(update,0);const timer=window.setInterval(update,1000);return()=>{window.clearTimeout(first);window.clearInterval(timer)}},[]);
  const time=now?new Intl.DateTimeFormat("en-US",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now):"--:--:--";
  const date=now?new Intl.DateTimeFormat("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"}).format(now):"Loading date";
  return <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-4 border-b border-white/[.06] bg-[#090a0c]/90 px-4 py-2 backdrop-blur-2xl sm:px-8 lg:px-10">
    <div className="flex min-w-0 items-center gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#C9A227]/30 bg-[#C9A227]/10 text-xs font-black text-[#d9b83e] lg:hidden">SC</span><div className="min-w-0"><p className="truncate text-sm font-semibold tracking-wide text-zinc-100">Executive Operations Center</p><p className="hidden text-[11px] text-zinc-600 sm:block">SC Unlimited - Unified command workspace</p></div></div>
    <aside className="ml-auto flex shrink-0 items-center gap-3 rounded-xl border border-white/[.07] bg-black/20 px-3 py-2 shadow-lg shadow-black/20" aria-label="Executive HUD">
      <div className="text-right"><time className="font-mono text-sm font-semibold tracking-[.08em] text-white">{time}</time><p className="max-w-28 truncate text-[8px] text-zinc-600 sm:max-w-48 sm:text-[9px]">{date}</p></div>
      <div className="h-7 w-px bg-white/[.08]"/>
      <div className="block"><p className="text-[7px] sm:text-[8px] uppercase tracking-[.16em] text-zinc-700">CEO</p><p className="text-[10px] font-medium text-zinc-300">Tyshawn Hankerson</p></div>
      <span className="flex items-center gap-2 rounded-full border border-[#22D3EE]/20 bg-[#22D3EE]/[.07] px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[.08em] text-[#22D3EE]"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22D3EE]"/>Operational</span>
    </aside>
  </header>;
}
