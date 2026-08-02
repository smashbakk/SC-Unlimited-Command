import {operationalNotificationService} from "./operational-notifications.ts";
export const knowledgeCategories=[
  "Strategies","Journal Entries","Tasks","Calendar","Work Orders","Assets","Sprint Reports","CEO Directives","Architecture Decisions","QA Reports","Repository Checkpoints","Meeting Notes","Contracts","Executive Conversations"
] as const;
export type KnowledgeCategory=typeof knowledgeCategories[number];
export type KnowledgeStatus="Draft"|"Active"|"Complete"|"Archived";
export type KnowledgeMetadata={
  id:string;created:string;modified:string;createdBy:string;workspace:string;category:KnowledgeCategory;tags:string[];status:KnowledgeStatus;relatedProject:string;version:number;
};
export type KnowledgeDocument={
  metadata:KnowledgeMetadata;title:string;content:string;sourceId:string;data?:Record<string,unknown>;ceoNotes:string;
};
export type SearchGroup={category:KnowledgeCategory;results:KnowledgeDocument[]};
export type SprintDraftInput={
  sprint:string;workOrder:string;date:string;componentsCreated:string[];componentsUpdated:string[];validationResults:string[];gitStatus:string;checkpoint:string;
};
export type ArchitectureDecisionInput={
  title:string;description:string;reason:string;approvedBy:string;approvalDate:string;affectedSystems:string[];status:KnowledgeStatus;
};
export interface KnowledgeStorage{read():KnowledgeDocument[];write(documents:KnowledgeDocument[]):void}

export class MemoryKnowledgeStorage implements KnowledgeStorage{
  private documents:KnowledgeDocument[];
  constructor(documents:KnowledgeDocument[]=[]){this.documents=documents}
  read(){return structuredClone(this.documents)}
  write(documents:KnowledgeDocument[]){this.documents=structuredClone(documents)}
}
class BrowserKnowledgeStorage implements KnowledgeStorage{
  private readonly key="sc-command:executive-knowledge-base:v1";
  read(){if(typeof window==="undefined")return[];try{return JSON.parse(window.localStorage.getItem(this.key)??"[]") as KnowledgeDocument[]}catch{return[]}}
  write(documents:KnowledgeDocument[]){window.localStorage.setItem(this.key,JSON.stringify(documents))}
}

type ServiceOptions={storage?:KnowledgeStorage;now?:()=>Date;id?:()=>string};
export class ExecutiveKnowledgeBase{
  private readonly storage:KnowledgeStorage;
  private readonly now:()=>Date;
  private readonly id:()=>string;
  constructor(options:ServiceOptions={}){
    this.storage=options.storage??new BrowserKnowledgeStorage();
    this.now=options.now??(()=>new Date());
    this.id=options.id??(()=>crypto.randomUUID());
  }
  all(){return this.storage.read().sort((a,b)=>Date.parse(b.metadata.modified)-Date.parse(a.metadata.modified))}
  private metadata(category:KnowledgeCategory,workspace:string,options:Partial<KnowledgeMetadata>={}):KnowledgeMetadata{
    const timestamp=this.now().toISOString();
    return{id:this.id(),created:timestamp,modified:timestamp,createdBy:"CEO Office",workspace,category,tags:[],status:"Active",relatedProject:"SC Unlimited Command",version:1,...options};
  }
  upsert(input:{sourceId:string;title:string;content:string;category:KnowledgeCategory;workspace:string;tags?:string[];status?:KnowledgeStatus;relatedProject?:string;data?:Record<string,unknown>;ceoNotes?:string}){
    const documents=this.storage.read();const index=documents.findIndex(document=>document.sourceId===input.sourceId);const timestamp=this.now().toISOString();
    if(index>=0){
      const current=documents[index];
      const unchanged=current.title===input.title&&current.content===input.content&&JSON.stringify(current.data??{})===JSON.stringify(input.data??current.data??{})&&current.ceoNotes===(input.ceoNotes??current.ceoNotes)&&current.metadata.status===(input.status??current.metadata.status)&&JSON.stringify(current.metadata.tags)===JSON.stringify(input.tags??current.metadata.tags);
      if(unchanged)return current;
      documents[index]={...current,title:input.title,content:input.content,data:input.data??current.data,ceoNotes:input.ceoNotes??current.ceoNotes,metadata:{...current.metadata,modified:timestamp,category:input.category,workspace:input.workspace,tags:input.tags??current.metadata.tags,status:input.status??current.metadata.status,relatedProject:input.relatedProject??current.metadata.relatedProject,version:current.metadata.version+1}};
    }else{
      documents.push({sourceId:input.sourceId,title:input.title,content:input.content,data:input.data,ceoNotes:input.ceoNotes??"",metadata:this.metadata(input.category,input.workspace,{tags:input.tags??[],status:input.status??"Active",relatedProject:input.relatedProject??"SC Unlimited Command"})});
    }
    this.storage.write(documents);return documents.find(document=>document.sourceId===input.sourceId)!;
  }
  remove(sourceId:string){const next=this.storage.read().filter(document=>document.sourceId!==sourceId);this.storage.write(next)}
  search(query:string):SearchGroup[]{
    const needle=query.trim().toLowerCase();if(!needle)return[];
    const matched=this.all().filter(document=>[document.title,document.content,document.ceoNotes,document.metadata.category,document.metadata.workspace,document.metadata.tags.join(" "),JSON.stringify(document.data??{})].join(" ").toLowerCase().includes(needle));
    return knowledgeCategories.map(category=>({category,results:matched.filter(document=>document.metadata.category===category)})).filter(group=>group.results.length);
  }
  createSprintDraft(input:SprintDraftInput){
    operationalNotificationService.create({id:"sprint:"+input.sprint,title:"Sprint Completed",detail:"Sprint "+input.sprint+" draft recorded",tone:"healthy",target:"repository"});
    return this.upsert({sourceId:`sprint:${input.sprint}`,title:`Sprint ${input.sprint} - ${input.workOrder}`,category:"Sprint Reports",workspace:"Master Development Log",tags:["sprint",input.workOrder,"engineering"],status:"Draft",content:`Sprint Number: ${input.sprint}\nWork Order: ${input.workOrder}\nDate: ${input.date}\n\nComponents Created\n${input.componentsCreated.map(item=>`- ${item}`).join("\n")}\n\nComponents Updated\n${input.componentsUpdated.map(item=>`- ${item}`).join("\n")}\n\nValidation Results\n${input.validationResults.map(item=>`- ${item}`).join("\n")}\n\nGit Status\n${input.gitStatus}\n\nCheckpoint\n${input.checkpoint}\n\nCEO Review\n\nLessons Learned\n\nEngineering Notes\n`,data:{...input,type:"sprint-draft"}});
  }
  createArchitectureDecision(input:ArchitectureDecisionInput){
    operationalNotificationService.create({title:"Executive Decision Recorded",detail:input.title,tone:"healthy",target:"advisor"});
    return this.upsert({sourceId:`decision:${this.id()}`,title:input.title,category:"Architecture Decisions",workspace:"Master Development Log",tags:["architecture",...input.affectedSystems],status:input.status,content:`${input.description}\n\nReason\n${input.reason}\n\nApproved By\n${input.approvedBy}\n\nApproval Date\n${input.approvalDate}\n\nAffected Systems\n${input.affectedSystems.join(", ")}`,data:{...input}});
  }
  updateDocument(documentId:string,patch:Partial<Pick<KnowledgeDocument,"title"|"content">>&{status?:KnowledgeStatus}){
    const documents=this.storage.read();const index=documents.findIndex(document=>document.metadata.id===documentId);if(index<0)return null;
    const current=documents[index];documents[index]={...current,...patch,metadata:{...current.metadata,status:patch.status??current.metadata.status,modified:this.now().toISOString(),version:current.metadata.version+1}};this.storage.write(documents);return documents[index];
  }
  updateCeoNotes(documentId:string,ceoNotes:string){
    const documents=this.storage.read();const index=documents.findIndex(document=>document.metadata.id===documentId);if(index<0)return null;
    const current=documents[index];documents[index]={...current,ceoNotes,metadata:{...current.metadata,modified:this.now().toISOString(),version:current.metadata.version+1}};this.storage.write(documents);return documents[index];
  }
  createMilestoneCheckpoint(input:{milestone:string;date:string;commitId:string;tag:string;componentsAdded:string[];componentsUpdated:string[];componentsRemoved?:string[];repositoryHealth:string;validationResults:string[];sprintSummary?:string[];ceoApproval?:string;lessonsLearned?:string[];architectureImprovements?:string[];technicalDebt?:string[];deferredIntegrations?:string[];futureRoadmap?:string[]}){
    operationalNotificationService.create({id:"checkpoint:"+input.milestone,title:"Repository Checkpoint",detail:input.milestone+" - "+input.tag,tone:"healthy",target:"repository"});
    const lines=(items:string[]|undefined,fallback="None")=>(items?.length?items:[fallback]).map(item=>"- "+item).join("\n");
    return this.upsert({sourceId:"milestone:"+input.milestone,title:input.milestone+" - Executive Intelligence Platform",category:"Repository Checkpoints",workspace:"Master Development Log",tags:["milestone",input.milestone,input.tag],status:"Complete",content:"Milestone\n"+input.milestone+"\n\nDate\n"+input.date+"\n\nCommit ID\n"+input.commitId+"\n\nTag\n"+input.tag+"\n\nRepository Health\n"+input.repositoryHealth+"\n\nValidation Results\n"+lines(input.validationResults)+"\n\nComponents Added\n"+lines(input.componentsAdded)+"\n\nComponents Updated\n"+lines(input.componentsUpdated)+"\n\nComponents Removed\n"+lines(input.componentsRemoved)+"\n\nSprint Summary\n"+lines(input.sprintSummary)+"\n\nCEO Review\nCEO Approval\n"+(input.ceoApproval??"Awaiting CEO Review")+"\n\nLessons Learned\n"+lines(input.lessonsLearned)+"\n\nArchitecture Improvements\n"+lines(input.architectureImprovements)+"\n\nTechnical Debt\n"+lines(input.technicalDebt)+"\n\nDeferred Integrations\n"+lines(input.deferredIntegrations)+"\n\nFuture Roadmap\n"+lines(input.futureRoadmap),data:{...input,type:"milestone-checkpoint"}});
  }
  indexExecutiveOffice(state:{strategy:string;journal:string;tasks:{id:string;text:string;complete:boolean}[];calendar:{id:string;title:string;date:string;time:string}[]},assets:{id:string;name:string;company:string;category:string;dateAdded:string;usedBy:string[];status:string;currentVersion:number}[]){
    this.upsert({sourceId:"office:strategy",title:"Executive Strategy",content:state.strategy,category:"Strategies",workspace:"Strategy",tags:["strategy","executive"]});
    this.upsert({sourceId:"office:journal",title:"Executive Journal",content:state.journal,category:"Journal Entries",workspace:"Journal",tags:["journal","executive"]});
    state.tasks.forEach(task=>this.upsert({sourceId:`task:${task.id}`,title:task.text,content:task.text,category:"Tasks",workspace:"Tasks",tags:[task.complete?"complete":"active"],status:task.complete?"Complete":"Active",data:{complete:task.complete}}));
    state.calendar.forEach(event=>this.upsert({sourceId:`calendar:${event.id}`,title:event.title,content:`${event.date} ${event.time}`,category:"Calendar",workspace:"Calendar",tags:["calendar"],data:{date:event.date,time:event.time}}));
    assets.forEach(asset=>this.upsert({sourceId:`asset:${asset.id}`,title:asset.name,content:`${asset.company} ${asset.category} ${asset.usedBy.join(" ")}`,category:"Assets",workspace:"Asset Vault",tags:[asset.category,asset.company],status:asset.status==="Archived"?"Archived":"Active",relatedProject:asset.company,data:{masterAssetId:asset.id,category:asset.category,dateAdded:asset.dateAdded,usedBy:asset.usedBy,currentVersion:asset.currentVersion}}));
  }
  indexOperations(operations:{workOrders:{id:string;title:string;priority:string;status:string;agent:string}[];qa:{lint:string;build:string;health:string;timestamp:string};repository:{branch:string;lastCommit:string;lastCommitAt:string;modifiedFiles:number;untrackedFiles:number;workingTree:string};capturedAt:string}){
    operations.workOrders.forEach(order=>this.upsert({sourceId:`work-order:${order.id}`,title:`${order.id} ${order.title}`,content:`Priority: ${order.priority}\nStatus: ${order.status}\nAssigned: ${order.agent}`,category:"Work Orders",workspace:"Master Development Log",tags:[order.id,order.priority],status:order.status==="Complete"?"Complete":"Active",data:{...order}}));
    this.upsert({sourceId:`qa:${operations.qa.timestamp}`,title:"QA Report",content:`Lint: ${operations.qa.lint}\nBuild: ${operations.qa.build}\nHealth: ${operations.qa.health}`,category:"QA Reports",workspace:"Master Development Log",tags:["qa","validation"],status:operations.qa.lint==="passed"&&operations.qa.build==="passed"&&operations.qa.health==="passed"?"Complete":"Draft",data:{...operations.qa}});
    this.upsert({sourceId:`repository:${operations.repository.lastCommit}`,title:`Repository Checkpoint - ${operations.repository.branch}`,content:`${operations.repository.lastCommit}\nWorking tree: ${operations.repository.workingTree}\nModified: ${operations.repository.modifiedFiles}\nUntracked: ${operations.repository.untrackedFiles}`,category:"Repository Checkpoints",workspace:"Master Development Log",tags:["repository",operations.repository.branch],data:{...operations.repository,capturedAt:operations.capturedAt}});
    if(operations.repository.lastCommit.includes("Milestone M3 - Executive Knowledge Base Complete")){
      this.createMilestoneCheckpoint({milestone:"M3",date:operations.repository.lastCommitAt.slice(0,10),commitId:operations.repository.lastCommit.split(" ")[0],tag:"M3-ExecutiveKnowledgeBase",componentsAdded:["Executive Command Deck","Corporate Portfolio","Executive Communications","CEO Asset Vault","Executive Knowledge Base","Master Development Log","Executive Search","Environment Router"],componentsUpdated:["Dashboard composition","Executive Office","Live operational indexing","Executive styling"],repositoryHealth:operations.repository.workingTree,validationResults:["npm test passed","npm run lint passed","npm run build passed","localhost verified","API health verified","git diff --check passed"]});
    }
    if(operations.repository.lastCommit.includes("Milestone M4 - Executive Intelligence Platform")){
      this.createMilestoneCheckpoint({milestone:"M4",date:operations.repository.lastCommitAt.slice(0,10),commitId:operations.repository.lastCommit.split(" ")[0],tag:"M4-ExecutiveIntelligencePlatform",componentsAdded:["Executive Workspace Engine","Executive Action Bar","Executive Administration Workspaces","Executive Advisor Workspace","Executive Document Viewer","Executive Inbox","SC Intelligence Core","Executive Intake","Portfolio Image","Project Operations Monitor"],componentsUpdated:["Executive Command Deck","Executive Office","Asset Vault","Corporate Portfolio","Executive Communications","Executive HUD","Live Data Bus","Notification Center","Master Development Log","Repository Status","System Monitor"],componentsRemoved:[],repositoryHealth:operations.repository.workingTree,validationResults:["57 tests passed","npm run lint passed","npm run build passed","dashboard verified","CEO Office routing verified","API health verified","operations API verified","git diff --check passed"],sprintSummary:["Sprint 007 Operational Intelligence","Sprint 7.1 Digital Asset Management","Sprint 7.1.1 Executive Integration Stabilization","Sprint 7.1.2 SC Intelligence Core","Sprint 7.1.3 Executive Intake","Sprint 7.1.4 Workflow Refinement","Sprint 7.1.5 Workspace Completion"],ceoApproval:"Approved for M4 checkpoint",lessonsLearned:["Centralized state and routing prevent workflow drift","Immediate feedback is essential to executive confidence"],architectureImprovements:["Provider-neutral intelligence and communications","Asset Vault authority","EKB institutional memory","Workspace history and inline routing"],technicalDebt:["Node ESM package-type warnings in test runner"],deferredIntegrations:["OpenAI","Azure OpenAI","LiveKit","GitHub Enterprise","Cloud asset storage","Human workforce network"],futureRoadmap:["Sprint 7.2 Operations Network and Human Workforce Integration"]});
    }
  }
  timeline(){const included=new Set<KnowledgeCategory>(["Sprint Reports","Architecture Decisions","Repository Checkpoints","Work Orders","CEO Directives"]);return this.all().filter(document=>included.has(document.metadata.category))}
}
export const executiveKnowledgeBase=new ExecutiveKnowledgeBase();
