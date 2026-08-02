"use client";
import {useMemo,useState} from "react";
import {useLiveData} from "./LiveDataBus";
import CorporatePortfolio from "./CorporatePortfolio";
import ExecutiveCommunications from "./ExecutiveCommunications";

type Monitor="portfolio"|"intelligence"|"communications";

function MonitorFrame({id,title,expanded,onExpand,children}:{id:Monitor;title:string;expanded:Monitor|null;onExpand:(id:Monitor)=>void;children:React.ReactNode}){
  const selected=expanded===id;
  const retracted=expanded!==null&&!selected;
  return <article className={`command-display min-w-0 rounded-[18px] border border-white/[.1] bg-gradient-to-b from-[#24272b] to-[#0b0d10] shadow-2xl shadow-black/30 transition-all duration-500 ${selected?"xl:col-span-3":""} ${retracted?"pointer-events-none max-h-0 overflow-hidden border-transparent p-0 opacity-0 xl:hidden":"p-4 opacity-100"}`}><header className="flex items-start justify-between gap-4 border-b border-white/[.06] pb-4"><div><p className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-[.18em] text-[#22D3EE]"><i className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]"/>Monitor online</p><h3 className="mt-2 text-base font-semibold text-white">{title}</h3></div><button type="button" onClick={()=>onExpand(id)} className="rounded-lg border border-white/[.08] bg-white/[.025] px-3 py-2 text-[9px] uppercase tracking-[.12em] text-zinc-500 transition hover:border-[#C9A227]/30 hover:text-[#d9b83e] active:scale-95">{selected?"Collapse":"Expand"}</button></header>{children}</article>;
}

export default function ExecutiveCommandDeck(){
  const{notifications,operations,health}=useLiveData();
  const[expanded,setExpanded]=useState<Monitor|null>(null);
  const intelligence=useMemo(()=>{
    const qa=operations?.qa;
    const local=[
      {id:"qa",title:"QA Passed",detail:qa?.lint==="passed"&&qa?.build==="passed"?"Lint and build validated":"Validation in progress",time:qa?.timestamp},
      {id:"push",title:"Git Push Complete",detail:"Milestone M2 checkpoint secured",time:operations?.repository.lastCommitAt},
      {id:"sprint",title:"Sprint Active",detail:"Sprint 6.8 Executive Communications & Corporate Portfolio",time:operations?.capturedAt},
      {id:"health-ok",title:"Health OK",detail:`API ${health.status} at ${health.responseTimeMs??"--"} ms`,time:health.lastChecked},
    ];
    return [...notifications.map(note=>({id:note.id,title:note.title,detail:note.detail,time:note.timestamp})),...local].sort((a,b)=>Date.parse(b.time??"")-Date.parse(a.time??""));
  },[notifications,operations,health]);
  const toggle=(id:Monitor)=>setExpanded(current=>current===id?null:id);

  return <section aria-labelledby="command-deck-title">
    <div className="mb-3 flex items-end justify-between"><h2 id="command-deck-title" className="text-sm font-semibold text-zinc-300">Executive Command Deck</h2><span className="hidden text-[9px] uppercase tracking-[.14em] text-[#22D3EE] sm:block">Three monitors / one command surface</span></div>
    <div className="grid items-stretch gap-4 xl:grid-cols-3">
      <MonitorFrame id="portfolio" title="SC Unlimited Corporate Portfolio" expanded={expanded} onExpand={toggle}><CorporatePortfolio expanded={expanded==="portfolio"}/></MonitorFrame>
      <MonitorFrame id="intelligence" title="Executive Intelligence" expanded={expanded} onExpand={toggle}><ol className="mt-5 max-h-[325px] space-y-1 overflow-y-auto pr-1">{intelligence.map((event,index)=><li key={event.id} className="group flex gap-3 rounded-xl border border-transparent p-3 transition hover:border-white/[.06] hover:bg-white/[.02]"><span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${index<2?"bg-[#22D3EE]":"bg-zinc-700"}`}/><div className="min-w-0 flex-1"><div className="flex justify-between gap-3"><p className="text-xs font-medium text-zinc-300">{event.title}</p><time className="whitespace-nowrap text-[9px] text-zinc-700">{event.time?new Date(event.time).toLocaleTimeString():"Live"}</time></div><p className="mt-1 truncate text-[10px] text-zinc-600">{event.detail}</p></div></li>)}</ol></MonitorFrame>
      <MonitorFrame id="communications" title="Executive Communications" expanded={expanded} onExpand={toggle}><ExecutiveCommunications expanded={expanded==="communications"}/></MonitorFrame>
    </div>
  </section>;
}
