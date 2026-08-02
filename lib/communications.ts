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
  {id:"cto",name:"CTO",title:"Chief Technology Officer",route:"chatgpt",status:"waiting",availability:"Connection pending",currentTask:"Architecture oversight and technical direction"},
  {id:"codex",name:"Codex",title:"Senior Systems Engineer",route:"codex",status:"active",availability:"On assignment",currentTask:"Sprint 6.8 engineering execution"},
  {id:"qa",name:"QA",title:"Quality Assurance",route:"qa",status:"ready",availability:"Monitoring",currentTask:"Lint, build, and runtime validation"},
  {id:"devops",name:"DevOps",title:"Infrastructure Operations",route:"devops",status:"ready",availability:"Monitoring",currentTask:"Local runtime and deployment readiness"},
  {id:"executive-advisor",name:"Executive Advisor",title:"Executive Intelligence",route:"chatgpt",status:"waiting",availability:"Connection pending",currentTask:"Strategic synthesis and CEO support"},
  {id:"human-staff",name:"Future Human Staff",title:"Human Operator Channel",route:"human",status:"waiting",availability:"Connection pending",currentTask:"Awaiting operator provisioning"},
];

export const executiveCommunicationService=new ExecutiveCommunicationService(communicationAgents);
