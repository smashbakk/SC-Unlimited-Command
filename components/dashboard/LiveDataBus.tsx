"use client";
import {createContext,useCallback,useContext,useEffect,useMemo,useState} from "react";
import type {ExecutiveSnapshot,HealthSnapshot,LiveDataState,LiveNotification,OperationsSnapshot} from "@/lib/live-data";

const initialHealth:HealthSnapshot={status:"checking",responseTimeMs:null,lastChecked:null,service:"sc-unlimited-command"};
const LiveDataContext=createContext<LiveDataState|null>(null);

function notificationsFrom(operations:OperationsSnapshot|null,health:HealthSnapshot):LiveNotification[]{
  if(!operations)return[];
  const now=operations.capturedAt;
  const active=operations.workOrders.filter(order=>order.status==="Active");
  const notices:LiveNotification[]=[
    {id:"health",title:health.status==="healthy"?"Health Verified":"Health Alert",detail:health.status==="healthy"?`API responded in ${health.responseTimeMs} ms`:"API is not responding",timestamp:health.lastChecked??now,tone:health.status==="healthy"?"healthy":"offline"},
    {id:"repo",title:operations.repository.workingTree==="Clean"?"Repository Clean":"Repository Modified",detail:`${operations.repository.modifiedFiles} modified, ${operations.repository.untrackedFiles} untracked`,timestamp:now,tone:operations.repository.workingTree==="Clean"?"healthy":"warning"},
    {id:"build",title:operations.qa.build==="passed"?"Build Successful":"Build Requires Validation",detail:`Build status: ${operations.qa.build}`,timestamp:operations.qa.timestamp,tone:operations.qa.build==="passed"?"healthy":"warning"},
    {id:"orders",title:`${active.length} Active Work Order${active.length===1?"":"s"}`,detail:active.map(order=>`${order.id} ${order.title}`).join(", ")||"Queue clear",timestamp:now,tone:active.length?"warning":"healthy"},
  ];
  return notices.sort((a,b)=>Date.parse(b.timestamp)-Date.parse(a.timestamp));
}

export default function LiveDataBus({children}:{children:React.ReactNode}){
  const[operations,setOperations]=useState<OperationsSnapshot|null>(null);
  const[health,setHealth]=useState<HealthSnapshot>(initialHealth);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState<string|null>(null);
  const refresh=useCallback(async()=>{
    const started=performance.now();
    try{
      const [operationsResponse,healthResponse]=await Promise.all([fetch("/api/operations",{cache:"no-store"}),fetch("/api/health",{cache:"no-store"})]);
      const elapsed=Math.round(performance.now()-started);
      if(!operationsResponse.ok||!healthResponse.ok)throw new Error("Live data endpoint unavailable");
      const nextOperations=await operationsResponse.json() as OperationsSnapshot;
      const healthBody=await healthResponse.json() as {status:string;service:string};
      setOperations(nextOperations);
      setHealth({status:healthBody.status==="ok"?"healthy":"offline",responseTimeMs:elapsed,lastChecked:new Date().toISOString(),service:healthBody.service});
      setError(null);
    }catch(cause){
      setHealth(current=>({...current,status:"offline",lastChecked:new Date().toISOString()}));
      setError(cause instanceof Error?cause.message:"Live data refresh failed");
    }finally{setLoading(false)}
  },[]);
  useEffect(()=>{const initial=window.setTimeout(()=>void refresh(),0);const timer=window.setInterval(()=>void refresh(),10000);return()=>{window.clearTimeout(initial);window.clearInterval(timer)}},[refresh]);
  const executive=useMemo<ExecutiveSnapshot>(()=>{
    const active=operations?.workOrders.filter(order=>order.status==="Active").length??0;
    const buildSuccess=operations?.qa.build==="passed";
    const repositoryHealth=operations?.repository.workingTree==="Clean"?"Healthy":"Attention";
    const sprintHealth=health.status==="offline"?"Offline":buildSuccess?"Healthy":"Warning";
    return{sprintHealth,buildSuccess,repositoryHealth,activeWorkOrders:active};
  },[operations,health.status]);
  const notifications=useMemo(()=>notificationsFrom(operations,health),[operations,health]);
  const value=useMemo<LiveDataState>(()=>({operations,health,devServer:{running:health.status==="healthy",port:3000,url:"http://localhost:3000"},executive,notifications,loading,error,refresh}),[operations,health,executive,notifications,loading,error,refresh]);
  return <LiveDataContext.Provider value={value}>{children}</LiveDataContext.Provider>;
}
export function useLiveData(){const value=useContext(LiveDataContext);if(!value)throw new Error("useLiveData must be used inside LiveDataBus");return value}
