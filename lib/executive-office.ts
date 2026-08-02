export type WorkspaceId="strategy"|"journal"|"tasks"|"calendar"|"vault"|"asset-vault"|"master-development-log";
export type ExecutiveTask={id:string;text:string;complete:boolean};
export type ExecutiveEvent={id:string;title:string;date:string;time:string};
export type ExecutiveOfficeState={
  selected:WorkspaceId;
  strategy:string;
  journal:string;
  tasks:ExecutiveTask[];
  calendar:ExecutiveEvent[];
};

export const executiveOfficeStorageKey="sc-command:executive-office:v1";
export const defaultExecutiveOfficeState:ExecutiveOfficeState={
  selected:"strategy",
  strategy:"Milestone M2 Executive Strategy\n\nObjective\nEstablish SC Command as the living operating layer for the SC Unlimited portfolio.\n\nCurrent priorities\n- Complete the Executive Operating System foundation\n- Connect portfolio companies to one shared asset and data plane\n- Preserve disciplined sprint governance",
  journal:"Executive Journal\n\nCapture decisions, observations, risks, and emerging opportunities here.",
  tasks:[
    {id:"task-1",text:"Complete Sprint 6.85 CEO review",complete:false},
    {id:"task-2",text:"Confirm Digital Asset Management governance",complete:false},
    {id:"task-3",text:"Prepare the next authorized work order",complete:false},
  ],
  calendar:[
    {id:"event-1",title:"Daily operating review",date:"2026-08-02",time:"09:00"},
    {id:"event-2",title:"Portfolio strategy block",date:"2026-08-02",time:"13:00"},
  ],
};

export function loadExecutiveOfficeState(){
  if(typeof window==="undefined")return defaultExecutiveOfficeState;
  try{
    const raw=window.localStorage.getItem(executiveOfficeStorageKey);
    return raw?{...defaultExecutiveOfficeState,...JSON.parse(raw) as ExecutiveOfficeState}:defaultExecutiveOfficeState;
  }catch{return defaultExecutiveOfficeState}
}
export function saveExecutiveOfficeState(state:ExecutiveOfficeState){
  window.localStorage.setItem(executiveOfficeStorageKey,JSON.stringify(state));
}
