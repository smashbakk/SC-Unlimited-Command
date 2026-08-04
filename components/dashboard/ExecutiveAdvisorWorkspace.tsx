"use client";
import ExecutiveCommandConsole from "./ExecutiveCommandConsole";
import ResidentIntelligenceWorkspace from "./ResidentIntelligenceWorkspace";
export const executiveAdvisorRecordKey="scicId";
export const executiveAdvisorCapabilities=["Context Sources","Operational Confidence","Executive Reasoning Context","Intelligence Diagnostics","Intelligence Timeline","SCIC Conversation ID"] as const;
export default function ExecutiveAdvisorWorkspace(){return <div className="space-y-5"><ResidentIntelligenceWorkspace/><ExecutiveCommandConsole/></div>}