import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read=path=>fs.readFileSync(path,"utf8");

test("notification bell replaces the dashboard notification panel",()=>{
  const header=read("components/dashboard/Header.tsx");
  const router=read("components/dashboard/ExecutiveEnvironmentRouter.tsx");
  assert.match(header,/import NotificationCenter/);
  assert.match(header,/<NotificationCenter\/>/);
  assert.doesNotMatch(router,/NotificationCenter/);
  assert.match(router,/<ActivityTimeline\/>/);
});

test("HUD permanently exposes health and command status",()=>{
  const header=read("components/dashboard/Header.tsx");
  const bus=read("components/dashboard/LiveDataBus.tsx");
  assert.match(header,/Health \{healthy\?"Verified":health\.status\}/);
  assert.match(header,/Command Online/);
  assert.doesNotMatch(bus,/Health Verified/);
  assert.doesNotMatch(bus,/id:"health"/);
});

test("notification dropdown supports unread state categories and four types",()=>{
  const source=read("components/dashboard/NotificationCenter.tsx");
  for(const label of ["Unread Notifications","Recent Notifications","System Alerts","Executive Decisions","Work Order Updates","Asset Updates","Sprint Events","Repository Events","QA Events"]){assert.ok(source.includes(label),label)}
  for(const type of ["information","success","warning","critical"]){assert.ok(source.includes(type),type)}
  assert.match(source,/READ_KEY/);
  assert.match(source,/aria-expanded=\{isOpen\}/);
  assert.match(source,/notification-bell-pulse/);
});

test("notifications route to related executive workspaces",()=>{
  const source=read("components/dashboard/NotificationCenter.tsx");
  assert.match(source,/type:"work-order"/);
  assert.match(source,/type:"repository"/);
  assert.match(source,/type:"ceo-office",section:"asset-vault"/);
  assert.match(source,/type:"reports"/);
  assert.match(source,/type:"governance"/);
  assert.match(source,/open\(targetFor\(notice\)\)/);
});
