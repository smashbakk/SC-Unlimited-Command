"use client";
import {useExecutiveWorkspace} from "./ExecutiveWorkspaceContext";
const agents=[
{name:"Executive Advisor",assignment:"Executive risk synthesis",status:"Waiting for live connection"},
{name:"Chief Technology Officer",assignment:"Platform architecture review",status:"Waiting for live connection"},
{name:"Director of Build Management",assignment:"Release queue orchestration",status:"Waiting for live connection"},
{name:"Senior Systems Engineer (Codex)",assignment:"Sprint 007 Operational Intelligence",status:"Active"},
{name:"QA Director",assignment:"Operational validation",status:"Waiting for live connection"},
{name:"DevOps",assignment:"Local runtime assurance",status:"Waiting for live connection"}];
export default function AgentConsole(){const{open}=useExecutiveWorkspace();return <section id="agents" className="scroll-mt-28"><div className="flex items-end justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#C9A227]">Agent operations</p><h2 className="mt-2 text-xl font-semibold">Agent Workspaces</h2></div><span className="text-xs text-[#22D3EE]">6 configured channels</span></div><div className="mt-5 grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{agents.map((agent,index)=><button key={agent.name} type="button" onClick={()=>open({type:"agent",agentName:agent.name})} className="rounded-2xl border border-white/[.07] bg-white/[.025] p-5 text-left transition hover:-translate-y-0.5 hover:border-[#C9A227]/25 active:scale-[.99]"><div className="flex items-start justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#C9A227]/10 text-xs font-bold text-[#d9b83e]">A{index+1}</span><span className="text-[8px] text-amber-300">{agent.status}</span></div><h3 className="mt-4 font-semibold">{agent.name}</h3><p className="mt-2 text-xs text-zinc-500">{agent.assignment}</p><p className="mt-5 border-t border-white/[.06] pt-4 text-[10px] text-[#22D3EE]">Open Agent Workspace</p></button>)}</div></section>}
