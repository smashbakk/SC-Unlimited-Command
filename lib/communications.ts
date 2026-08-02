export type CommunicationRoute="chatgpt"|"codex"|"qa"|"devops"|"azure"|"livekit"|"human";
export type CommunicationAvailability="Available"|"Monitoring"|"On assignment"|"Connection pending";
export type CommunicationAgent={
  id:string;
  name:string;
  title:string;
  route:CommunicationRoute;
  status:"ready"|"active"|"waiting";
  availability:CommunicationAvailability;
  currentTask:string;
  currentProject:string;
  lastActivity:string;
  relatedWorkOrder:string;
  endpoint?:string;
};
export type CommunicationMessage={
  id:string;
  agentId:string;
  sender:"executive"|"agent"|"system";
  body:string;
  createdAt:string;
  delivery:"sending"|"waiting"|"delivered"|"failed";
};
export type SendMessageInput={agent:CommunicationAgent;body:string};
export type SendMessageResult={delivery:CommunicationMessage["delivery"];notice:string};

export interface CommunicationTransport{
  supports(agent:CommunicationAgent):boolean;
  send(input:SendMessageInput):Promise<SendMessageResult>;
}

class ConfiguredEndpointTransport implements CommunicationTransport{
  supports(agent:CommunicationAgent){return Boolean(agent.endpoint)}
  async send({agent,body}:SendMessageInput):Promise<SendMessageResult>{
    if(!agent.endpoint)return{delivery:"waiting",notice:"Waiting for live connection."};
    try{
      const response=await fetch(agent.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({agentId:agent.id,route:agent.route,message:body})});
      if(!response.ok)throw new Error("Endpoint unavailable");
      return{delivery:"delivered",notice:"Delivered to live endpoint."};
    }catch{
      return{delivery:"failed",notice:"Waiting for live connection."};
    }
  }
}

class WaitingTransport implements CommunicationTransport{
  supports(){return true}
  async send():Promise<SendMessageResult>{return{delivery:"waiting",notice:"Waiting for live connection."}}
}

export class ExecutiveCommunicationService{
  constructor(private readonly agents:CommunicationAgent[],private readonly transports:CommunicationTransport[]=[new ConfiguredEndpointTransport(),new WaitingTransport()]){}
  listAgents(){return this.agents}
  getAgent(agentId:string){return this.agents.find(agent=>agent.id===agentId)}
  async send(input:SendMessageInput){
    const transport=this.transports.find(candidate=>candidate.supports(input.agent))??new WaitingTransport();
    return transport.send(input);
  }
}

export const communicationAgents:CommunicationAgent[]=[
  {id:"ceo",name:"CEO",title:"Chief Executive Officer",route:"human",status:"active",availability:"Available",currentTask:"Executive direction and approvals",currentProject:"SC Unlimited Command",lastActivity:"Active now",relatedWorkOrder:"#036"},
  {id:"cto",name:"CTO",title:"Chief Technology Officer",route:"chatgpt",status:"waiting",availability:"Connection pending",currentTask:"Architecture oversight",currentProject:"SC Unlimited Command",lastActivity:"Waiting for live connection",relatedWorkOrder:"#036"},
  {id:"executive-advisor",name:"Executive Advisor",title:"Executive Intelligence",route:"chatgpt",status:"ready",availability:"Available",currentTask:"Level One context and conversation preparation",currentProject:"SC Unlimited Command",lastActivity:"Ready for connection",relatedWorkOrder:"#036"},
  {id:"codex",name:"Codex",title:"Senior Systems Engineer",route:"codex",status:"active",availability:"On assignment",currentTask:"Sprint 7.1.1 stabilization",currentProject:"SC Unlimited Command",lastActivity:"Active now",relatedWorkOrder:"#036"},
  {id:"qa",name:"QA",title:"Quality Assurance",route:"qa",status:"ready",availability:"Monitoring",currentTask:"Validation",currentProject:"SC Unlimited Command",lastActivity:"Monitoring",relatedWorkOrder:"#036"},
  {id:"devops",name:"DevOps",title:"Infrastructure Operations",route:"devops",status:"ready",availability:"Monitoring",currentTask:"Runtime readiness",currentProject:"SC Unlimited Command",lastActivity:"Monitoring",relatedWorkOrder:"#036"},
  {id:"human-staff",name:"Future Human Staff",title:"Human Operator Channel",route:"human",status:"waiting",availability:"Connection pending",currentTask:"Awaiting provisioning",currentProject:"Unassigned",lastActivity:"Waiting for live connection",relatedWorkOrder:"Unassigned"},
];
export const executiveCommunicationService=new ExecutiveCommunicationService(communicationAgents);
