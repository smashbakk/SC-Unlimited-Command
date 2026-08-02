"use client";
import {useEffect,useState} from "react";
import AssetVault from "./AssetVault";
import {assetVaultService,type MasterAsset} from "@/lib/asset-vault";
import ExecutiveSearch from "./ExecutiveSearch";
import MasterDevelopmentLog from "./MasterDevelopmentLog";
import {executiveKnowledgeBase,type KnowledgeDocument} from "@/lib/executive-knowledge-base";
import {useLiveData} from "./LiveDataBus";
import {defaultExecutiveOfficeState,loadExecutiveOfficeState,saveExecutiveOfficeState,type ExecutiveOfficeState,type WorkspaceId} from "@/lib/executive-office";

const workspaceNav=[
  {id:"strategy" as WorkspaceId,label:"Strategy",description:"Enterprise direction"},
  {id:"journal" as WorkspaceId,label:"Journal",description:"Leadership record"},
  {id:"tasks" as WorkspaceId,label:"Tasks",description:"CEO critical path"},
  {id:"calendar" as WorkspaceId,label:"Calendar",description:"Leadership time"},
  {id:"vault" as WorkspaceId,label:"Vault",description:"Protected information"},
  {id:"asset-vault" as WorkspaceId,label:"Asset Vault",description:"Digital asset system"},
  {id:"master-development-log" as WorkspaceId,label:"Master Development Log",description:"Institutional memory"},
];

export default function ExecutiveOffice({initialWorkspace}:{initialWorkspace?:WorkspaceId}){
  const{operations}=useLiveData();
  const[knowledgeDocuments,setKnowledgeDocuments]=useState<KnowledgeDocument[]>([]);
  const[knowledgeRevision,setKnowledgeRevision]=useState(0);
  const[openKnowledgeDocument,setOpenKnowledgeDocument]=useState<KnowledgeDocument|null>(null);

  const[state,setState]=useState<ExecutiveOfficeState>(defaultExecutiveOfficeState);
  const[strategyDraft,setStrategyDraft]=useState(defaultExecutiveOfficeState.strategy);
  const[journalDraft,setJournalDraft]=useState(defaultExecutiveOfficeState.journal);
  const[assets,setAssets]=useState<MasterAsset[]>([]);
  const[taskDraft,setTaskDraft]=useState("");
  const[eventTitle,setEventTitle]=useState("");
  const[eventDate,setEventDate]=useState("");
  const[eventTime,setEventTime]=useState("");
  const[saved,setSaved]=useState<string|null>(null);

  useEffect(()=>{const hydrate=window.setTimeout(()=>{
    const stored=loadExecutiveOfficeState();
    const restored=initialWorkspace?{...stored,selected:initialWorkspace}:stored;
    const restoredAssets=assetVaultService.logMissingBrands(assetVaultService.load());
    setState(restored);setStrategyDraft(restored.strategy);setJournalDraft(restored.journal);setAssets(restoredAssets);
    executiveKnowledgeBase.indexExecutiveOffice(restored,restoredAssets);
    executiveKnowledgeBase.createSprintDraft({sprint:"6.9",workOrder:"#032",date:new Date().toISOString().slice(0,10),componentsCreated:["Executive Knowledge Base","Master Development Log","Executive Search"],componentsUpdated:["Executive Office","Executive persistence"],validationResults:["Draft - validation runs at sprint completion"],gitStatus:"Feature branch - uncommitted working tree",checkpoint:"Awaiting CEO Review"});
    executiveKnowledgeBase.createSprintDraft({sprint:"7.1",workOrder:"#035",date:new Date().toISOString().slice(0,10),componentsCreated:["Asset Thumbnail Engine"],componentsUpdated:["Asset Vault","Corporate Portfolio","Notification Center"],validationResults:["Draft - validation runs at sprint completion"],gitStatus:"Feature branch - uncommitted working tree",checkpoint:"Awaiting CEO Review"});
    executiveKnowledgeBase.createSprintDraft({sprint:"007",workOrder:"#034",date:new Date().toISOString().slice(0,10),componentsCreated:["Executive Workspace Context","Executive Action Bar","Operational Workspace","PortfolioImage"],componentsUpdated:["Executive Router","Executive HUD","Project Command Centers","Repository Workspace","Notification Workspace","Agent Workspace","Corporate Portfolio","Asset Vault master references"],validationResults:["Draft - validation runs at sprint completion"],gitStatus:"Feature branch - uncommitted working tree",checkpoint:"Awaiting CEO Review"});
    setKnowledgeDocuments(executiveKnowledgeBase.all());setKnowledgeRevision(value=>value+1);
  },0);return()=>window.clearTimeout(hydrate)},[initialWorkspace]);
  useEffect(()=>{if(!operations)return;const timer=window.setTimeout(()=>{executiveKnowledgeBase.indexOperations(operations);setKnowledgeDocuments(executiveKnowledgeBase.all());setKnowledgeRevision(value=>value+1)},0);return()=>window.clearTimeout(timer)},[operations]);

  const refreshKnowledge=()=>{setKnowledgeDocuments(executiveKnowledgeBase.all());setKnowledgeRevision(value=>value+1)};
  const persist=(next:ExecutiveOfficeState)=>{setState(next);saveExecutiveOfficeState(next);executiveKnowledgeBase.indexExecutiveOffice(next,assets);refreshKnowledge()};
  const updateAssets=(next:MasterAsset[])=>{setAssets(next);executiveKnowledgeBase.indexExecutiveOffice(state,next);refreshKnowledge()};
  const openSearchResult=(document:KnowledgeDocument)=>{setOpenKnowledgeDocument(document);persist({...state,selected:"master-development-log"})};
  const choose=(selected:WorkspaceId)=>persist({...state,selected});
  const confirmSave=(label:string)=>{setSaved(label);window.setTimeout(()=>setSaved(current=>current===label?null:current),1600)};
  const saveDocument=(type:"strategy"|"journal")=>{const next={...state,[type]:type==="strategy"?strategyDraft:journalDraft};persist(next);confirmSave(type)};
  const addTask=()=>{const text=taskDraft.trim();if(!text)return;persist({...state,tasks:[...state.tasks,{id:crypto.randomUUID(),text,complete:false}]});setTaskDraft("")};
  const addEvent=()=>{if(!eventTitle.trim()||!eventDate)return;persist({...state,calendar:[...state.calendar,{id:crypto.randomUUID(),title:eventTitle.trim(),date:eventDate,time:eventTime}]});setEventTitle("");setEventDate("");setEventTime("")};

  return <section id="ceo-office" className="scroll-mt-28 overflow-hidden rounded-3xl border border-[#C9A227]/20 bg-gradient-to-br from-[#121316] to-[#090a0c] shadow-2xl shadow-black/30">
    <header className="flex flex-col justify-between gap-4 border-b border-white/[.07] px-5 py-5 sm:flex-row sm:items-end sm:px-7"><div><p className="text-[9px] font-bold uppercase tracking-[.26em] text-[#C9A227]">SC Unlimited executive desk</p><h2 className="mt-2 text-2xl font-semibold tracking-[-.035em]">CEO Office</h2><p className="mt-1 text-xs text-zinc-600">Private working environment for Tyshawn Hankerson</p></div><p className="flex items-center gap-2 text-[9px] uppercase tracking-[.14em] text-[#22D3EE]"><i className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]"/>Workspace state retained locally</p></header><ExecutiveSearch revision={knowledgeRevision} onOpen={openSearchResult}/>
    <div className="grid min-h-[620px] lg:grid-cols-[220px_1fr]">
      <nav className="border-b border-white/[.07] bg-black/20 p-3 lg:border-b-0 lg:border-r" aria-label="Executive workspaces"><p className="hidden px-3 pb-3 pt-2 text-[9px] uppercase tracking-[.18em] text-zinc-700 lg:block">Executive workspace</p><div className="flex gap-2 overflow-x-auto lg:flex-col">{workspaceNav.map((item,index)=><button key={item.id} type="button" onClick={()=>choose(item.id)} aria-pressed={state.selected===item.id} className={`min-w-fit rounded-xl border px-4 py-3 text-left transition duration-200 active:scale-[.98] lg:w-full ${state.selected===item.id?"translate-x-1 border-[#C9A227]/30 bg-[#C9A227]/[.08] text-[#e0c45d]":"border-white/[.05] bg-white/[.015] text-zinc-500 hover:border-white/[.12] hover:text-white"}`}><span className="mr-3 text-[9px] opacity-50">0{index+1}</span><span><b className="text-xs font-medium">{item.label}</b><small className="mt-1 hidden text-[8px] text-zinc-700 lg:block">{item.description}</small></span></button>)}</div></nav>
      <main className="relative min-h-0 overflow-hidden">
        <div key={state.selected} className="executive-workspace-slide h-full overflow-y-auto p-5 sm:p-7">
          {state.selected==="strategy"&&<DocumentDesk eyebrow="Enterprise direction" title="Strategic Command" description="Shape the operating horizon and align the company around the highest-value outcomes." value={strategyDraft} onChange={setStrategyDraft} onSave={()=>saveDocument("strategy")} saved={saved==="strategy"}/>}
          {state.selected==="journal"&&<DocumentDesk eyebrow="Private leadership record" title="Executive Journal" description="Write, edit, and preserve decisions, observations, risks, and emerging opportunities." value={journalDraft} onChange={setJournalDraft} onSave={()=>saveDocument("journal")} saved={saved==="journal"}/>}
          {state.selected==="tasks"&&<div><WorkspaceHeading eyebrow="CEO critical path" title="Priority Tasks" description="Add, edit, complete, and remove executive commitments without leaving the desk."/><div className="mt-6 flex gap-2"><input value={taskDraft} onChange={event=>setTaskDraft(event.target.value)} onKeyDown={event=>{if(event.key==="Enter")addTask()}} placeholder="Add an executive task..." className="min-w-0 flex-1 rounded-xl border border-white/[.08] bg-black/20 px-4 py-3 text-sm outline-none focus:border-[#C9A227]/30"/><button type="button" onClick={addTask} className="rounded-xl bg-[#C9A227] px-5 text-xs font-bold text-black">Add</button></div><div className="mt-4 space-y-2">{state.tasks.map(task=><article key={task.id} className="flex items-center gap-3 rounded-xl border border-white/[.07] bg-white/[.02] p-3"><input type="checkbox" checked={task.complete} onChange={event=>persist({...state,tasks:state.tasks.map(item=>item.id===task.id?{...item,complete:event.target.checked}:item)})} className="accent-[#C9A227]"/><input value={task.text} onChange={event=>persist({...state,tasks:state.tasks.map(item=>item.id===task.id?{...item,text:event.target.value}:item)})} className={`min-w-0 flex-1 bg-transparent text-sm outline-none ${task.complete?"text-zinc-700 line-through":"text-zinc-300"}`}/><button type="button" onClick={()=>persist({...state,tasks:state.tasks.filter(item=>item.id!==task.id)})} className="rounded-lg border border-red-400/10 px-3 py-2 text-[9px] text-red-300/60 hover:border-red-400/30 hover:text-red-300">Delete</button></article>)}</div></div>}
          {state.selected==="calendar"&&<div><WorkspaceHeading eyebrow="Leadership time" title="Executive Calendar" description="Plan, edit, and remove decision windows and leadership commitments."/><div className="mt-6 grid gap-2 rounded-2xl border border-white/[.07] bg-white/[.02] p-4 sm:grid-cols-[1fr_160px_120px_auto]"><input value={eventTitle} onChange={event=>setEventTitle(event.target.value)} placeholder="Event title" className="rounded-lg border border-white/[.07] bg-black/20 px-3 py-2 text-xs outline-none"/><input type="date" value={eventDate} onChange={event=>setEventDate(event.target.value)} className="rounded-lg border border-white/[.07] bg-[#101215] px-3 py-2 text-xs"/><input type="time" value={eventTime} onChange={event=>setEventTime(event.target.value)} className="rounded-lg border border-white/[.07] bg-[#101215] px-3 py-2 text-xs"/><button type="button" onClick={addEvent} className="rounded-lg bg-[#C9A227] px-4 text-xs font-bold text-black">Add event</button></div><div className="mt-4 space-y-2">{state.calendar.map(item=><article key={item.id} className="grid items-center gap-2 rounded-xl border border-white/[.07] bg-white/[.02] p-3 sm:grid-cols-[1fr_160px_120px_auto]"><input value={item.title} onChange={event=>persist({...state,calendar:state.calendar.map(entry=>entry.id===item.id?{...entry,title:event.target.value}:entry)})} className="bg-transparent text-sm outline-none"/><input type="date" value={item.date} onChange={event=>persist({...state,calendar:state.calendar.map(entry=>entry.id===item.id?{...entry,date:event.target.value}:entry)})} className="rounded-lg bg-black/20 px-2 py-1 text-xs"/><input type="time" value={item.time} onChange={event=>persist({...state,calendar:state.calendar.map(entry=>entry.id===item.id?{...entry,time:event.target.value}:entry)})} className="rounded-lg bg-black/20 px-2 py-1 text-xs"/><button type="button" onClick={()=>persist({...state,calendar:state.calendar.filter(entry=>entry.id!==item.id)})} className="text-[9px] text-red-300/60 hover:text-red-300">Remove</button></article>)}</div></div>}
          {state.selected==="vault"&&<div><WorkspaceHeading eyebrow="Restricted executive information" title="Private Vault" description="Protected executive records remain view-only inside the CEO Office."/><div className="mt-7 grid gap-3 md:grid-cols-3">{["Corporate governance archive","Confidential operating decisions","Protected partnership materials"].map((item,index)=><article key={item} className="rounded-2xl border border-white/[.07] bg-black/20 p-5"><span className="text-[9px] text-[#C9A227]">LOCKED 0{index+1}</span><h4 className="mt-4 text-sm font-medium">{item}</h4><p className="mt-2 text-[10px] leading-5 text-zinc-600">Authorized CEO access. External transmission disabled.</p></article>)}</div></div>}
          {state.selected==="asset-vault"&&<div><WorkspaceHeading eyebrow="SC Unlimited Digital Asset Management" title="Asset Vault" description="The single source of truth for every company asset and every downstream dependency."/><div className="mt-6"><AssetVault assets={assets} onChange={updateAssets}/></div></div>}
          {state.selected==="master-development-log"&&<div><WorkspaceHeading eyebrow="Executive Knowledge Base" title="Master Development Log" description="The permanent engineering history and institutional memory of SC Unlimited."/><div className="mt-6"><MasterDevelopmentLog documents={knowledgeDocuments} openDocument={openKnowledgeDocument} onRefresh={refreshKnowledge}/></div></div>}
        </div>
      </main>
    </div>
  </section>;
}

function WorkspaceHeading({eyebrow,title,description}:{eyebrow:string;title:string;description:string}){return <div><p className="text-[9px] font-bold uppercase tracking-[.22em] text-[#22D3EE]">{eyebrow}</p><h3 className="mt-3 text-3xl font-semibold tracking-[-.04em] text-white">{title}</h3><p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">{description}</p></div>}
function DocumentDesk({eyebrow,title,description,value,onChange,onSave,saved}:{eyebrow:string;title:string;description:string;value:string;onChange:(value:string)=>void;onSave:()=>void;saved:boolean}){return <div><WorkspaceHeading eyebrow={eyebrow} title={title} description={description}/><div className="mt-6 overflow-hidden rounded-2xl border border-white/[.08] bg-[#f3efe5] shadow-xl shadow-black/20"><div className="flex items-center justify-between border-b border-black/10 px-4 py-3"><span className="text-[9px] uppercase tracking-[.16em] text-black/40">Executive working document</span><button type="button" onClick={onSave} className="rounded-lg bg-[#171717] px-4 py-2 text-[10px] font-bold text-[#e1c45a] transition hover:bg-black active:scale-95">{saved?"Saved":"Save document"}</button></div><textarea value={value} onChange={event=>onChange(event.target.value)} className="min-h-[360px] w-full resize-y bg-transparent p-6 font-serif text-sm leading-7 text-[#25231f] outline-none" aria-label={title}/></div></div>}
