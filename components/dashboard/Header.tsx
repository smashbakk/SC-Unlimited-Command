"use client";
import {useEffect,useState} from "react";
import {useLiveData} from "./LiveDataBus";
import NotificationCenter from "./NotificationCenter";

export default function Header(){
  const{operations,health}=useLiveData();
  const[now,setNow]=useState<Date|null>(null);
  useEffect(()=>{const update=()=>setNow(new Date());const first=window.setTimeout(update,0);const timer=window.setInterval(update,1000);return()=>{window.clearTimeout(first);window.clearInterval(timer)}},[]);
  const time=now?new Intl.DateTimeFormat("en-US",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(now):"--:--:--";
  const date=now?new Intl.DateTimeFormat("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"}).format(now):"Loading date";
  const repo=operations?.repository;
  const qa=operations?.qa;
  const items=[["Sprint","007"],["Milestone","M3"],["Branch",repo?.branch??"Waiting"],["Repository",repo?.workingTree??"Waiting"],["Build",qa?.build??"Waiting"],["Tests",qa?.health??"Waiting"],["API",health.status],["Last Commit",repo?.lastCommit??"Waiting for live connection"]];
  const healthy=health.status==="healthy";
  return <header className="sticky top-0 z-30 border-b border-white/[.06] bg-[#090a0c]/95 px-4 py-2 backdrop-blur-2xl sm:px-8"><div className="flex items-center gap-3"><div className="relative flex shrink-0 items-center gap-3"><NotificationCenter/><div className="min-w-0"><p className="text-xs font-semibold text-white">Executive HUD</p><p className="text-[8px] uppercase tracking-[.14em] text-[#C9A227]">CEO Tyshawn Hankerson</p><div className="mt-1 flex items-center gap-2 text-[7px] uppercase tracking-[.12em]"><span className={healthy?"text-emerald-400":"text-amber-300"}>Health {healthy?"Verified":health.status}</span><span className="text-zinc-700">/</span><span className="flex items-center gap-1.5 text-[#22D3EE]"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22D3EE]"/>Command Online</span></div></div></div><div className="hidden h-8 w-px bg-white/[.08] sm:block"/><div className="shrink-0 text-right"><time className="font-mono text-sm font-semibold text-white">{time}</time><p className="text-[8px] text-zinc-600">{date}</p></div><div className="flex min-w-0 flex-1 gap-2 overflow-x-auto">{items.map(([label,value])=><div key={label} className="min-w-24 rounded-lg border border-white/[.06] bg-black/20 px-2.5 py-1.5"><p className="text-[7px] uppercase tracking-[.12em] text-zinc-700">{label}</p><p className="mt-1 truncate text-[9px] text-zinc-300">{value}</p></div>)}</div><span className="hidden shrink-0 items-center gap-2 rounded-full border border-[#22D3EE]/20 px-2.5 py-1.5 text-[8px] uppercase text-[#22D3EE] xl:flex"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22D3EE]"/>Operational</span></div></header>;
}
