"use client";
import {useExecutiveWorkspace} from "./ExecutiveWorkspaceContext";
const workspaces=[
  {id:"fairones-live",name:"FairOnes Live",category:"Live Media Platform"},
  {id:"sc-media",name:"S.C. Media",category:"Media & Communications"},
  {id:"quantumos",name:"QuantumOS",category:"Enterprise Intelligence"},
  {id:"iso-unlimited",name:"ISO Unlimited",category:"Sports Technology"},
  {id:"safe-n-clean",name:"Safe N Clean",category:"Professional Services"},
  {id:"build-by-pressure",name:"Build By Pressure",category:"Original Content"},
];
export default function ProjectGrid(){const{open}=useExecutiveWorkspace();return <section id="projects" className="scroll-mt-28"><div className="flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#C9A227]">Portfolio command</p><h2 className="mt-2 text-xl font-semibold">Project Command Centers</h2></div><span className="text-xs text-zinc-600">6 companies</span></div><div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{workspaces.map((workspace,index)=><button key={workspace.id} type="button" onClick={()=>open({type:"project",projectId:workspace.id})} className="group rounded-2xl border border-white/[.07] bg-gradient-to-br from-white/[.05] to-white/[.015] p-5 text-left shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-[#C9A227]/30 active:scale-[.99]"><div className="flex items-center justify-between"><span className="grid h-9 w-9 place-items-center rounded-lg border border-[#C9A227]/20 bg-[#C9A227]/[.08] text-xs font-bold text-[#d9b83e]">0{index+1}</span><span className="text-[9px] text-amber-300">Waiting for live connection</span></div><h3 className="mt-5 font-semibold">{workspace.name}</h3><p className="mt-2 text-xs text-zinc-600">{workspace.category}</p><p className="mt-5 border-t border-white/[.06] pt-4 text-[10px] text-[#22D3EE]">Open Command Center</p></button>)}</div></section>}
