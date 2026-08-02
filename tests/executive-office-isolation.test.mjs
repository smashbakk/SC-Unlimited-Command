import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

const page=await readFile(new URL("../app/dashboard/page.tsx",import.meta.url),"utf8");
const router=await readFile(new URL("../components/dashboard/ExecutiveEnvironmentRouter.tsx",import.meta.url),"utf8");

test("dashboard page never renders ExecutiveOffice directly",()=>{
  assert.doesNotMatch(page,/ExecutiveOffice/);
  assert.match(page,/ExecutiveEnvironmentRouter/);
});
test("environment router conditionally mounts CEO Office",()=>{
  assert.match(router,/if\(environment==="ceo-office"\)/);
  assert.match(router,/<ExecutiveOffice\/>/);
  assert.match(router,/data-environment="dashboard"/);
  assert.match(router,/data-environment="ceo-office"/);
});
test("return control switches back to dashboard and therefore unmounts Office",()=>{
  assert.match(router,/onClick=\{\(\)=>setEnvironment\("dashboard"\)\}/);
  assert.match(router,/Return to Dashboard/);
});
test("dashboard landing composition excludes CEO Office-only systems",()=>{
  const dashboardReturn=router.slice(router.indexOf('return <main data-environment="dashboard"'));
  assert.doesNotMatch(dashboardReturn,/ExecutiveOffice|ExecutiveSearch|MasterDevelopmentLog|AssetVault/);
  assert.match(dashboardReturn,/ExecutiveOverview/);
  assert.match(dashboardReturn,/RepositoryStatus/);
  assert.match(dashboardReturn,/ProjectGrid/);
  assert.match(dashboardReturn,/NotificationCenter/);
  assert.match(dashboardReturn,/ActivityTimeline/);
  assert.match(dashboardReturn,/SystemMonitor/);
  assert.match(dashboardReturn,/AgentConsole/);
});
