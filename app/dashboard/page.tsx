import ActivityTimeline from "@/components/dashboard/ActivityTimeline";
import AgentConsole from "@/components/dashboard/AgentConsole";
import ExecutiveOffice from "@/components/dashboard/ExecutiveOffice";
import ExecutiveOverview from "@/components/dashboard/ExecutiveOverview";
import ExecutiveRibbon from "@/components/dashboard/ExecutiveRibbon";
import Footer from "@/components/dashboard/Footer";
import Header from "@/components/dashboard/Header";
import LiveDataBus from "@/components/dashboard/LiveDataBus";
import NotificationCenter from "@/components/dashboard/NotificationCenter";
import ProjectGrid from "@/components/dashboard/ProjectGrid";
import QAReport from "@/components/dashboard/QAReport";
import RepositoryStatus from "@/components/dashboard/RepositoryStatus";
import Sidebar from "@/components/dashboard/Sidebar";
import StatusTicker from "@/components/dashboard/StatusTicker";
import SystemMonitor from "@/components/dashboard/SystemMonitor";
import WorkOrderQueue from "@/components/dashboard/WorkOrderQueue";

export default function DashboardPage(){return <LiveDataBus><main className="min-h-screen bg-[#070809] text-zinc-100"><div className="mx-auto flex min-h-screen max-w-[1800px]"><Sidebar/><div className="min-w-0 flex-1"><Header/><ExecutiveRibbon/><StatusTicker/><div className="space-y-10 px-5 py-8 sm:px-8 lg:px-10"><ExecutiveOverview/><ProjectGrid/><AgentConsole/><div className="grid gap-5 xl:grid-cols-2"><RepositoryStatus/><SystemMonitor/></div><QAReport/><div className="grid gap-5 xl:grid-cols-[1.05fr_.95fr]"><WorkOrderQueue/><ActivityTimeline/></div><NotificationCenter/></div><Footer/></div></div><ExecutiveOffice/></main></LiveDataBus>}
