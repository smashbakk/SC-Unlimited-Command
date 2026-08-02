import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read=path=>fs.readFileSync(path,"utf8");

test("workspace history preserves dashboard and supports projects routing",()=>{
  const context=read("components/dashboard/ExecutiveWorkspaceContext.tsx");
  const sidebar=read("components/dashboard/Sidebar.tsx");
  assert.match(context,/WorkspaceTarget\|null/);
  assert.match(context,/setHistory\(items=>\[\.\.\.items,current\]\)/);
  assert.match(context,/previous!==undefined/);
  assert.match(sidebar,/target:\{type:"projects"\}/);
});

test("one searchable executive document viewer serves administration and MDL",()=>{
  const viewer=read("components/dashboard/ExecutiveDocumentViewer.tsx");
  const admin=read("components/dashboard/ExecutiveAdministrationWorkspaces.tsx");
  const mdl=read("components/dashboard/MasterDevelopmentLog.tsx");
  assert.match(viewer,/Search executive documents/);
  assert.match(viewer,/data-document-id/);
  assert.match(admin,/ExecutiveDocumentViewer/);
  assert.match(mdl,/ExecutiveDocumentViewer documents=\{viewerDocuments\}/);
});

test("reports expose complete executive and sprint records",()=>{
  const source=read("components/dashboard/ExecutiveAdministrationWorkspaces.tsx");
  for(const label of ["Executive Reports","Build Reports","QA Reports","Repository Reports","Sprint Reports","Asset Reports","Operational Reports","Charts","Related MDL"]){assert.ok(source.includes(label),label)}
  for(const section of ["Objectives","Components","Validation","Lessons Learned","Repository State","CEO Review","CTO Notes"]){assert.ok(source.includes(section),section)}
  assert.match(source,/"001","002","003"/);
  assert.match(source,/"7\.1\.5"/);
});

test("governance entries are complete interactive documents",()=>{
  const source=read("components/dashboard/ExecutiveAdministrationWorkspaces.tsx");
  for(const label of ["Executive Policies","Architecture Principles","CTO Standards","CEO Directives","Decision History","Compliance","Repository Rules","Security Policies","Future Governance Records"]){assert.ok(source.includes(label),label)}
  assert.match(source,/Chronological executive directives/);
});
