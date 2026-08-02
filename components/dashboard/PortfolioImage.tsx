"use client";
import {useEffect,useState} from "react";
import {assetVaultService} from "@/lib/asset-vault";

type Tone="gold"|"silver"|"cyan";
const tones={gold:"border-[#C9A227]/30 from-[#C9A227]/[.12] text-[#e1c45a]",silver:"border-white/[.16] from-white/[.09] text-zinc-100",cyan:"border-[#22D3EE]/25 from-[#22D3EE]/[.1] text-[#67e8f9]"};

export default function PortfolioImage({masterAssetId,name,mark,tone,compact=false}:{masterAssetId?:string;name:string;mark:string;tone:Tone;compact?:boolean}){
  const[url,setUrl]=useState<string|null>(null);
  const[loading,setLoading]=useState(Boolean(masterAssetId));
  const[pending,setPending]=useState(Boolean(masterAssetId));
  useEffect(()=>{let active=true;const resolve=async()=>{if(!masterAssetId){setLoading(false);setPending(false);return}setLoading(true);const asset=assetVaultService.getById(masterAssetId);const next=asset?await assetVaultService.preview(asset):null;if(!active){if(next)URL.revokeObjectURL(next);return}setUrl(current=>{if(current)URL.revokeObjectURL(current);return next});setPending(!next);setLoading(false)};const timer=window.setTimeout(()=>void resolve(),0);const refresh=()=>void resolve();window.addEventListener("sc:asset-vault-updated",refresh);return()=>{active=false;window.clearTimeout(timer);window.removeEventListener("sc:asset-vault-updated",refresh)}},[masterAssetId]);
  useEffect(()=>()=>{if(url)URL.revokeObjectURL(url)},[url]);
  if(url)return <div role="img" aria-label={name+" official artwork"} className={(compact?"h-10":"h-24")+" w-full rounded-xl bg-contain bg-center bg-no-repeat"} style={{backgroundImage:"url("+JSON.stringify(url)+")"}}/>;
  return <div className={"flex items-center rounded-xl border bg-gradient-to-br to-black/10 "+tones[tone]+" "+(compact?"justify-center p-1.5":"gap-4 px-5 py-4")} aria-busy={loading}><span className={"grid shrink-0 place-items-center rounded-lg border border-current/20 bg-black/25 font-black tracking-[-.07em] "+(compact?"h-8 w-full text-[8px]":"h-14 w-14 text-base")}>{loading?<i className="h-3 w-3 animate-spin rounded-full border border-current border-t-transparent"/>:mark}</span>{!compact&&<div><p className="text-xl font-semibold uppercase tracking-[.09em]">{name}</p><p className="mt-1 text-[8px] uppercase tracking-[.18em] opacity-60">{pending?"Artwork Pending CEO Import":"SC Unlimited Company"}</p></div>}</div>;
}
