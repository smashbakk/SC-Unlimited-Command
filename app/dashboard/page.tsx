import ExecutiveEnvironmentRouter from "@/components/dashboard/ExecutiveEnvironmentRouter";
import {ExecutiveWorkspaceProvider} from "@/components/dashboard/ExecutiveWorkspaceContext";
import LiveDataBus from "@/components/dashboard/LiveDataBus";

export default function DashboardPage(){return <LiveDataBus><ExecutiveWorkspaceProvider><ExecutiveEnvironmentRouter/></ExecutiveWorkspaceProvider></LiveDataBus>}
