"use client";
import {useState} from "react";
import {executiveKnowledgeBase,type KnowledgeDocument} from "@/lib/executive-knowledge-base";

export default function ExecutiveSearch({revision,onOpen}:{revision:number;onOpen:(document:KnowledgeDocument)=>void}){
  const[query,setQuery]=useState("");
  const groups=query.trim()?executiveKnowledgeBase.search(query):[];
  const total=groups.reduce((sum,group)=>sum+group.results.length,0);
  return <section className="border-b border-white/[.07] bg-black/10 px-5 py-4 sm:px-7" aria-label="Executive Search">
    <label className="relative block"><span className="sr-only">Search Executive Knowledge Base</span><input key={revision} value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search the Executive Knowledge Base..." className="w-full rounded-xl border border-white/[.08] bg-black/25 px-4 py-3 pr-28 text-xs text-zinc-200 outline-none transition focus:border-[#C9A227]/35"/><span className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] uppercase tracking-[.14em] text-zinc-700">{query?total+" results":"Executive Search"}</span></label>
    {query&&<div className="mt-3 max-h-64 overflow-y-auto rounded-xl border border-white/[.07] bg-[#0c0d0f] p-3">{groups.length===0?<p className="p-3 text-xs text-zinc-600">No indexed executive records match this search.</p>:groups.map(group=><section key={group.category} className="mb-3 last:mb-0"><p className="px-2 text-[8px] font-bold uppercase tracking-[.16em] text-[#C9A227]">{group.category}</p><div className="mt-1 space-y-1">{group.results.map(document=><button key={document.metadata.id} type="button" onClick={()=>onOpen(document)} className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-left transition hover:bg-white/[.04]"><span><b className="block text-[11px] font-medium text-zinc-300">{document.title}</b><small className="text-[9px] text-zinc-700">{document.metadata.workspace} - v{document.metadata.version}</small></span><span className="text-[8px] text-zinc-700">{new Date(document.metadata.modified).toLocaleDateString()}</span></button>)}</div></section>)}</div>}
  </section>;
}
