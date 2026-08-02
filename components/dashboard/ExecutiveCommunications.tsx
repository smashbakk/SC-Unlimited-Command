"use client";
import {FormEvent,useMemo,useState} from "react";
import {executiveCommunicationService,type CommunicationMessage} from "@/lib/communications";
import {useExecutiveWorkspace} from "./ExecutiveWorkspaceContext";

export default function ExecutiveCommunications({expanded}:{expanded:boolean}){
  const{open}=useExecutiveWorkspace();
  const agents=useMemo(()=>executiveCommunicationService.listAgents(),[]);
  const[selectedId,setSelectedId]=useState(agents[0].id);
  const[conversations,setConversations]=useState<Record<string,CommunicationMessage[]>>({});
  const[draft,setDraft]=useState("");
  const[sending,setSending]=useState(false);
  const agent=executiveCommunicationService.getAgent(selectedId)??agents[0];
  const messages=conversations[agent.id]??[];

  const send=async(event:FormEvent)=>{
    event.preventDefault();
    const body=draft.trim();
    if(!body||sending)return;
    const id=crypto.randomUUID();
    const outgoing:CommunicationMessage={id,agentId:agent.id,sender:"executive",body,createdAt:new Date().toISOString(),delivery:"sending"};
    setConversations(current=>({...current,[agent.id]:[...(current[agent.id]??[]),outgoing]}));
    setDraft("");
    setSending(true);
    const result=await executiveCommunicationService.send({agent,body});
    setConversations(current=>({...current,[agent.id]:(current[agent.id]??[]).map(message=>message.id===id?{...message,delivery:result.delivery}:message)}));
    setSending(false);
  };

  return <div className={`mt-3 grid min-h-[500px] flex-1 lg:min-h-[540px] 2xl:min-h-[620px] gap-3 ${expanded?"md:grid-cols-[240px_1fr]":"grid-cols-1"}`}>
    <div className="space-y-1 overflow-y-auto">{agents.map(item=><button key={item.id} type="button" onClick={()=>setSelectedId(item.id)} aria-pressed={selectedId===item.id} className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition active:scale-[.99] ${selectedId===item.id?"border-[#C9A227]/20 bg-[#C9A227]/[.06]":"border-transparent hover:border-white/[.06] hover:bg-white/[.02]"}`}><span className={`h-1.5 w-1.5 shrink-0 rounded-full ${item.status==="active"?"bg-[#22D3EE]":item.status==="ready"?"bg-emerald-400":"bg-amber-400"}`}/><span className="min-w-0"><b className="block truncate text-[11px] font-medium text-zinc-300">{item.name}</b><small className="block truncate text-[9px] text-zinc-700">{item.availability}</small></span></button>)}</div>
    <section className="flex min-h-[280px] flex-col rounded-xl border border-white/[.06] bg-black/20 p-4">
      <header className="border-b border-white/[.06] pb-3"><div className="flex items-start justify-between gap-3"><div><p className="text-xs font-medium text-white">{agent.name}</p><p className="mt-1 text-[9px] text-zinc-600">{agent.title}</p></div><span className="rounded-full border border-amber-400/15 px-2 py-1 text-[8px] text-amber-300">{agent.availability}</span></div><div className="mt-3 grid gap-1 text-[9px] text-zinc-500 sm:grid-cols-2"><p><span className="text-zinc-700">Assignment:</span> {agent.currentTask}</p><p><span className="text-zinc-700">Project:</span> {agent.currentProject}</p><p><span className="text-zinc-700">Last activity:</span> {agent.lastActivity}</p><p><span className="text-zinc-700">Work order:</span> {agent.relatedWorkOrder}</p></div><div className="mt-2 flex items-center justify-between"><p className="text-[8px] uppercase tracking-[.12em] text-zinc-700">Route: {agent.route}</p>{agent.id==="executive-advisor"&&<button type="button" onClick={()=>open({type:"advisor"})} className="rounded-lg border border-[#C9A227]/20 px-3 py-1.5 text-[8px] text-[#e0c45d]">Open Advisor Workspace</button>}</div></header>
      <div className="flex-1 space-y-3 overflow-y-auto py-4">{messages.length===0?<div className="grid h-full min-h-24 place-items-center rounded-lg border border-dashed border-white/[.06] text-center"><div><p className="text-[10px] text-zinc-500">No conversation history.</p><p className="mt-1 text-[9px] text-amber-300">Waiting for live connection.</p></div></div>:messages.map(message=><div key={message.id} className="ml-auto max-w-[90%] rounded-lg bg-[#C9A227]/10 px-3 py-2 text-[10px] leading-5 text-[#dec35f]"><div>{message.body}</div><p className="mt-1 text-right text-[8px] uppercase tracking-[.1em] opacity-50">{message.delivery==="waiting"?"Waiting for live connection.":message.delivery}</p></div>)}</div>
      <form onSubmit={send} className="flex gap-2"><input value={draft} onChange={event=>setDraft(event.target.value)} placeholder={`Message ${agent.name}...`} className="min-w-0 flex-1 rounded-lg border border-white/[.07] bg-black/30 px-3 py-2 text-[10px] outline-none transition focus:border-[#C9A227]/30"/><button type="submit" disabled={!draft.trim()||sending} className="rounded-lg bg-[#C9A227] px-3 py-2 text-[10px] font-bold text-black transition hover:bg-[#d8b537] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40">{sending?"Routing...":"Send"}</button></form>
    </section>
  </div>;
}
