"use client";
import {useExecutiveWorkspace} from "./ExecutiveWorkspaceContext";
const events=[
  ["Sprint Started","Work Order #028 opened","Just now"],
  ["Dashboard Refactor Complete","Sprint 003 architecture retained","12 min"],
  ["Build Passed","Production bundle compiled","18 min"],
  ["Health Verified","API and localhost operational","22 min"],
  ["Validation Complete","Lint and route checks passed","28 min"],
  ["Awaiting Sprint 005","Executive system ready","Next"],
];
export default function ActivityTimeline(){const{open}=useExecutiveWorkspace();return <section className="rounded-2xl border border-white/[.07] bg-white/[.025] p-6 backdrop-blur-xl"><div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#C9A227]">Executive record</p><h2 className="mt-2 text-lg font-semibold">Operations timeline</h2></div><span className="text-[10px] uppercase tracking-[.14em] text-zinc-600">Newest first</span></div><ol className="mt-6">{events.map(([title,detail,time])=><li key={title} className="relative flex gap-4 border-l border-white/[.08] pb-5 pl-5 last:pb-0"><i className="absolute -left-1 top-1 h-2 w-2 rounded-full border border-[#22D3EE] bg-[#090a0c]"/><button type="button" onClick={()=>open({type:"activity",title,detail,time})} className="min-w-0 flex-1 rounded-lg text-left transition hover:bg-white/[.03]"><p className="text-sm text-zinc-300">{title}</p><p className="mt-1 text-xs text-zinc-600">{detail}</p></button><time className="text-[10px] text-zinc-700">{time}</time></li>)}</ol></section>}
