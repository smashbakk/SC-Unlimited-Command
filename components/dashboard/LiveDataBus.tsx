"use client";
import {createContext,useCallback,useContext,useEffect,useMemo,useState} from "react";
import type {ExecutiveSnapshot,HealthSnapshot,LiveDataState,LiveNotification,OperationsSnapshot} from "@/lib/live-data";
import {assetVaultService} from "@/lib/asset-vault";
import {operationalNotificationService} from "@/lib/operational-notifications";

const initialHealth:HealthSnapshot={status:"checking",responseTimeMs:null,lastChecked:null,service:"sc-unlimited-command"};
const LiveDataContext=createContext<LiveDataState|null>(null);

function notificationsFrom(operations:OperationsSnapshot|null):LiveNotification[]{
  if(!operations)return[];
  const now=operations.capturedAt;
  const active=operations.workOrders.filter(order=>order.status==="Active");
  const notices:LiveNotification[]=[
    {id:"repo",title:operations.repository.workingTree==="Clean"?"Repository Clean":"Repository Modified",detail:`${operations.repository.modifiedFiles} modified, ${operations.repository.untrackedFiles} untracked`,timestamp:now,tone:operations.repository.workingTree==="Clean"?"healthy":"warning"},
    {id:"build",title:operations.qa.build==="passed"?"Build Successful":"Build Requires Validation",detail:`Build status: ${operations.qa.build}`,timestamp:operations.qa.timestamp,tone:operations.qa.build==="passed"?"healthy":"warning"},
    {id:"orders",title:`${active.length} Active Work Order${active.length===1?"":"s"}`,detail:active.map(order=>`${order.id} ${order.title}`).join(", ")||"Queue clear",timestamp:now,tone:active.length?"warning":"healthy"},
  ];
  const missing=assetVaultService.readiness(assetVaultService.load()).flatMap(item=>item.missing.map(label=>({id:"asset:"+item.company+":"+label,title:label,detail:item.company+" Ãƒâ€šÃ‚Â· Artwork Pending CEO Import",timestamp:now,tone:"warning" as const})));
  return [...missing,...notices].sort((a,b)=>Date.parse(b.timestamp)-Date.parse(a.timestamp));
}

export default function LiveDataBus({children}:{children:React.ReactNode}){
  const[operations,setOperations]=useState<OperationsSnapshot|null>(null);
  const[health,setHealth]=useState<HealthSnapshot>(initialHealth);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState<string|null>(null);
  const[assetRevision,setAssetRevision]=useState(0);
  const[workflowNotifications,setWorkflowNotifications]=useState(()=>operationalNotificationService.all());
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
  useEffect(()=>{const update=()=>setWorkflowNotifications(operationalNotificationService.all());window.addEventListener("sc:operational-notification",update);return()=>window.removeEventListener("sc:operational-notification",update)},[]);
  useEffect(()=>{assetVaultService.logMissingBrands(assetVaultService.load())},[]);
  useEffect(()=>{const update=()=>setAssetRevision(value=>value+1);window.addEventListener("sc:asset-vault-updated",update);return()=>window.removeEventListener("sc:asset-vault-updated",update)},[]);
  useEffect(()=>{const initial=window.setTimeout(()=>void refresh(),0);const timer=window.setInterval(()=>void refresh(),10000);return()=>{window.clearTimeout(initial);window.clearInterval(timer)}},[refresh]);
  const executive=useMemo<ExecutiveSnapshot>(()=>{
    const active=operations?.workOrders.filter(order=>order.status==="Active").length??0;
    const buildSuccess=operations?.qa.build==="passed";
    const repositoryHealth=operations?.repository.workingTree==="Clean"?"Healthy":"Attention";
    const sprintHealth=health.status==="offline"?"Offline":buildSuccess?"Healthy":"Warning";
    return{sprintHealth,buildSuccess,repositoryHealth,activeWorkOrders:active};
  },[operations,health.status]);
  const notifications=useMemo(()=>{void assetRevision;return [...workflowNotifications,...notificationsFrom(operations)].sort((a,b)=>Date.parse(b.timestamp)-Date.parse(a.timestamp))},[operations,assetRevision,workflowNotifications]);
  const value=useMemo<LiveDataState>(()=>({operations,health,devServer:{running:health.status==="healthy",port:3000,url:"http://localhost:3000"},executive,notifications,loading,error,refresh}),[operations,health,executive,notifications,loading,error,refresh]);
  return <LiveDataContext.Provider value={value}>{children}</LiveDataContext.Provider>;
}
export function useLiveData(){const value=useContext(LiveDataContext);if(!value)throw new Error("useLiveData must be used inside LiveDataBus");return value}
