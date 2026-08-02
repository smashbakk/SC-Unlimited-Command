"use client";
import {useEffect,useState} from "react";
import ActivityTimeline from "./ActivityTimeline";
import AgentConsole from "./AgentConsole";
import ExecutiveOffice from "./ExecutiveOffice";
import ExecutiveOverview from "./ExecutiveOverview";
import Header from "./Header";
import NotificationCenter from "./NotificationCenter";
import ProjectGrid from "./ProjectGrid";
import RepositoryStatus from "./RepositoryStatus";
import Sidebar from "./Sidebar";
import SystemMonitor from "./SystemMonitor";

type Environment="dashboard"|"ceo-office";

export default function ExecutiveEnvironmentRouter(){
  const[environment,setEnvironment]=useState<Environment>("dashboard");
  useEffect(()=>{const openOffice=()=>setEnvironment("ceo-office");window.addEventListener("sc:executive-office",openOffice);return()=>window.removeEventListener("sc:executive-office",openOffice)},[]);
  if(environment==="ceo-office")return <main data-environment="ceo-office" className="min-h-screen bg-[#070809] text-zinc-100"><div className="mx-auto min-h-screen max-w-[1800px] p-4 sm:p-6 lg:p-8"><header className="mb-5 flex items-center justify-between rounded-2xl border border-white/[.07] bg-[#0b0c0e] px-5 py-4"><div><p className="text-[9px] font-bold uppercase tracking-[.22em] text-[#C9A227]">SC Unlimited secure environment</p><h1 className="mt-1 text-lg font-semibold">Executive Workspace</h1></div><button type="button" onClick={()=>setEnvironment("dashboard")} className="rounded-xl border border-white/[.1] bg-white/[.03] px-4 py-2.5 text-xs text-zinc-300 transition hover:border-[#C9A227]/30 hover:text-[#e0c45d] active:scale-95">Return to Dashboard</button></header><ExecutiveOffice/></div></main>;
  return <main data-environment="dashboard" className="min-h-screen bg-[#070809] text-zinc-100"><div className="mx-auto flex min-h-screen max-w-[1800px]"><Sidebar/><div className="min-w-0 flex-1"><Header/><div className="space-y-10 px-5 py-8 sm:px-8 lg:px-10"><ExecutiveOverview/><ProjectGrid/><AgentConsole/><div className="grid gap-5 xl:grid-cols-2"><RepositoryStatus/><SystemMonitor/></div><div className="grid gap-5 xl:grid-cols-[.95fr_1.05fr]"><NotificationCenter/><ActivityTimeline/></div></div></div></div></main>;
}
