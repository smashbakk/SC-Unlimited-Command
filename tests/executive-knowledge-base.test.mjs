import test from "node:test";
import assert from "node:assert/strict";
import {ExecutiveKnowledgeBase,MemoryKnowledgeStorage} from "../lib/executive-knowledge-base.ts";

function createService(){let sequence=0;return new ExecutiveKnowledgeBase({storage:new MemoryKnowledgeStorage(),now:()=>new Date("2026-08-02T12:00:00.000Z"),id:()=>"id-"+(++sequence)})}

test("generates required metadata automatically",()=>{
  const service=createService();
  const document=service.upsert({sourceId:"strategy:one",title:"Growth Strategy",content:"Expand the portfolio",category:"Strategies",workspace:"Strategy",tags:["growth"]});
  assert.equal(document.metadata.id,"id-1");assert.equal(document.metadata.created,"2026-08-02T12:00:00.000Z");assert.equal(document.metadata.modified,"2026-08-02T12:00:00.000Z");assert.equal(document.metadata.createdBy,"CEO Office");assert.equal(document.metadata.workspace,"Strategy");assert.equal(document.metadata.category,"Strategies");assert.deepEqual(document.metadata.tags,["growth"]);assert.equal(document.metadata.status,"Active");assert.equal(document.metadata.relatedProject,"SC Unlimited Command");assert.equal(document.metadata.version,1);
});
test("indexes executive office records and master assets without duplicate source records",()=>{
  const service=createService();const office={strategy:"Strategy text",journal:"Journal text",tasks:[{id:"t1",text:"Validate EKB",complete:false}],calendar:[{id:"e1",title:"CEO Review",date:"2026-08-03",time:"09:00"}]};const assets=[{id:"a1",name:"Corporate Logo",company:"SC Unlimited",category:"Company Logos",dateAdded:"2026-08-02",usedBy:["Portfolio"],status:"Active",currentVersion:1}];
  service.indexExecutiveOffice(office,assets);service.indexExecutiveOffice(office,assets);assert.equal(service.all().length,5);assert.equal(service.all().find(item=>item.sourceId==="asset:a1")?.data?.masterAssetId,"a1");
});
test("groups global search results by executive category",()=>{
  const service=createService();service.upsert({sourceId:"journal:1",title:"Market observation",content:"QuantumOS opportunity",category:"Journal Entries",workspace:"Journal"});service.upsert({sourceId:"decision:1",title:"QuantumOS architecture",content:"Adopt shared data plane",category:"Architecture Decisions",workspace:"Master Development Log"});
  const groups=service.search("QuantumOS");assert.deepEqual(groups.map(group=>group.category),["Journal Entries","Architecture Decisions"]);assert.equal(groups.reduce((sum,group)=>sum+group.results.length,0),2);
});
test("automatic sprint logging creates one editable MDL draft with completion fields",()=>{
  const service=createService();const input={sprint:"6.9",workOrder:"#032",date:"2026-08-02",componentsCreated:["EKB"],componentsUpdated:["CEO Office"],validationResults:["Lint passed"],gitStatus:"Modified",checkpoint:"Awaiting review"};const first=service.createSprintDraft(input);const second=service.createSprintDraft(input);
  assert.equal(service.all().length,1);assert.equal(first.metadata.category,"Sprint Reports");assert.equal(second.metadata.status,"Draft");assert.match(second.content,/CEO Review/);assert.match(second.content,/Lessons Learned/);assert.match(second.content,/Engineering Notes/);
});
test("MDL decision records, CEO notes, and chronological timeline remain searchable",()=>{
  const service=createService();const decision=service.createArchitectureDecision({title:"Centralize executive knowledge",description:"Use one EKB index",reason:"Prevent duplicate storage",approvedBy:"CEO",approvalDate:"2026-08-02",affectedSystems:["CEO Office","Asset Vault"],status:"Active"});service.updateCeoNotes(decision.metadata.id,"Preserve institutional memory.");
  assert.equal(service.search("institutional memory")[0].results[0].metadata.id,decision.metadata.id);assert.equal(service.timeline()[0].metadata.category,"Architecture Decisions");
});

test("creates a searchable M3 repository checkpoint with CEO review placeholder",()=>{
  const service=createService();
  const entry=service.createMilestoneCheckpoint({milestone:"M3",date:"2026-08-02",commitId:"abc1234",tag:"M3-ExecutiveKnowledgeBase",componentsAdded:["Executive Knowledge Base"],componentsUpdated:["Executive Office"],repositoryHealth:"Clean",validationResults:["Tests passed"]});
  assert.equal(entry.metadata.category,"Repository Checkpoints");
  assert.equal(entry.metadata.status,"Complete");
  assert.match(entry.content,/abc1234/);
  assert.match(entry.content,/M3-ExecutiveKnowledgeBase/);
  assert.match(entry.content,/CEO Review/);
  assert.equal(service.search("M3-ExecutiveKnowledgeBase")[0].results[0].metadata.id,entry.metadata.id);
});
test("creates the complete M4 checkpoint from live repository data",()=>{const storage=new MemoryKnowledgeStorage();const ekb=new ExecutiveKnowledgeBase({storage,now:()=>new Date("2026-08-02T12:00:00Z"),id:()=>"m4-id"});ekb.indexOperations({workOrders:[],qa:{lint:"passed",build:"passed",health:"passed",timestamp:"2026-08-02T12:00:00Z"},repository:{branch:"feature/executive-workspace-completion",lastCommit:"abc123 Milestone M4 - Executive Intelligence Platform",lastCommitAt:"2026-08-02T12:00:00Z",modifiedFiles:0,untrackedFiles:0,workingTree:"Clean"},capturedAt:"2026-08-02T12:00:00Z"});const record=ekb.search("M4-ExecutiveIntelligencePlatform").flatMap(group=>group.results).find(item=>item.sourceId==="milestone:M4");assert.ok(record);for(const section of ["Components Removed","Sprint Summary","CEO Approval","Lessons Learned","Architecture Improvements","Technical Debt","Deferred Integrations","Future Roadmap"]){assert.match(record.content,new RegExp(section))}assert.equal(record.data.commitId,"abc123")});
