"use client";
import {useExecutiveWorkspace,type WorkspaceTarget} from "./ExecutiveWorkspaceContext";
import ExecutiveQuickCommand from "./ExecutiveQuickCommand";

const actions:{label:string;target:WorkspaceTarget}[]=[
  {label:"Operations Network",target:{type:"operations-network"}},
  {label:"Executive Inbox",target:{type:"intake"}},
  {label:"New Work Order",target:{type:"work-order",mode:"create"}},
  {label:"New Strategy",target:{type:"ceo-office",section:"strategy"}},
  {label:"New Journal Entry",target:{type:"ceo-office",section:"journal"}},
  {label:"New Task",target:{type:"ceo-office",section:"tasks"}},
  {label:"New Meeting",target:{type:"ceo-office",section:"calendar"}},
  {label:"Executive Search",target:{type:"ceo-office",section:"master-development-log"}},
];
export default function ExecutiveActionBar(){
  const{open,feedback}=useExecutiveWorkspace();
  return <div className="sticky top-16 z-20 border-b border-white/[.06] bg-[#08090b]/90 px-4 py-2 backdrop-blur-xl sm:px-8"><div className="flex items-center gap-2 overflow-x-auto">{actions.map(action=><div key={action.label} className="contents"><button type="button" onClick={()=>open(action.target)} className="shrink-0 rounded-lg border border-white/[.07] bg-white/[.025] px-3 py-2 text-[9px] font-medium text-zinc-500 transition hover:border-[#C9A227]/30 hover:text-[#e0c45d] active:scale-95">{action.label}</button>{action.label==="Executive Search"&&<ExecutiveQuickCommand/>}</div>)}<label className="ml-auto shrink-0"><span className="sr-only">Quick Jump</span><select defaultValue="" onChange={event=>{const value=event.target.value;if(value==="repository")open({type:"repository"});if(value)event.target.value=""}} className="rounded-lg border border-[#22D3EE]/15 bg-[#0d1013] px-3 py-2 text-[9px] text-[#22D3EE] outline-none"><option value="">Quick Jump</option><option value="repository">Repository</option></select></label>{feedback&&<span className="shrink-0 text-[9px] text-emerald-300">{feedback}</span>}</div></div>;
}
