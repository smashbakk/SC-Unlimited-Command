"use client";
import ActivityTimeline from "./ActivityTimeline";
import AgentConsole from "./AgentConsole";
import ExecutiveActionBar from "./ExecutiveActionBar";
import ExecutiveOffice from "./ExecutiveOffice";
import ExecutiveOverview from "./ExecutiveOverview";
import Header from "./Header";
import OperationalWorkspace from "./OperationalWorkspace";
import ProjectGrid from "./ProjectGrid";
import RepositoryStatus from "./RepositoryStatus";
import Sidebar from "./Sidebar";
import SystemMonitor from "./SystemMonitor";
import {useExecutiveWorkspace} from "./ExecutiveWorkspaceContext";

export default function ExecutiveEnvironmentRouter(){
  const{active,dashboard,returnToPrevious,canReturn}=useExecutiveWorkspace();
  if(active)return <main data-environment={active.type} className="min-h-screen bg-[#070809] text-zinc-100"><Header/><ExecutiveActionBar/>{active.type==="ceo-office"?<div className="mx-auto max-w-[1800px] p-4 sm:p-6 lg:p-8"><div className="mb-4 flex justify-between"><button onClick={returnToPrevious} disabled={!canReturn} className="rounded-xl border border-white/[.1] px-4 py-2 text-xs text-zinc-400 disabled:opacity-30">Return</button><button onClick={dashboard} className="rounded-xl border border-white/[.1] px-4 py-2 text-xs text-zinc-400 hover:border-[#C9A227]/30 hover:text-[#e0c45d]">Dashboard</button></div><ExecutiveOffice initialWorkspace={active.section}/></div>:<OperationalWorkspace key={JSON.stringify(active)} target={active}/>}</main>;
  return <main data-environment="dashboard" className="min-h-screen bg-[#070809] text-zinc-100"><div className="mx-auto flex min-h-screen max-w-[1800px]"><Sidebar/><div className="min-w-0 flex-1"><Header/><ExecutiveActionBar/><div className="space-y-10 px-5 py-8 sm:px-8 lg:px-10"><ExecutiveOverview/><ProjectGrid/><AgentConsole/><div className="grid gap-5 xl:grid-cols-2"><RepositoryStatus/><SystemMonitor/></div><ActivityTimeline/></div></div></div></main>;
}
