"use client";
import {ChangeEvent,useEffect,useRef,useState} from "react";
import {assetCategories,assetVaultService,type AssetCategory,type MasterAsset} from "@/lib/asset-vault";

export default function AssetVault({assets,onChange}:{assets:MasterAsset[];onChange:(assets:MasterAsset[])=>void}){
  const[selectedId,setSelectedId]=useState<string|null>(assets[0]?.id??null);
  const[category,setCategory]=useState<AssetCategory|"All">("All");
  const[company,setCompany]=useState("SC Unlimited");
  const[uploadCategory,setUploadCategory]=useState<AssetCategory>("Company Logos");
  const[busy,setBusy]=useState(false);
  const[previewUrl,setPreviewUrl]=useState<string|null>(null);
  const uploadRef=useRef<HTMLInputElement>(null);
  const replaceRef=useRef<HTMLInputElement>(null);
  const selected=assets.find(asset=>asset.id===selectedId)??assets[0]??null;
  const filtered=category==="All"?assets:assets.filter(asset=>asset.category===category);

  useEffect(()=>{let active=true;const timer=window.setTimeout(()=>{if(!selected){setPreviewUrl(null);return}void assetVaultService.preview(selected).then(url=>{if(active)setPreviewUrl(current=>{if(current)URL.revokeObjectURL(current);return url})})},0);return()=>{active=false;window.clearTimeout(timer)}},[selected]);
  useEffect(()=>()=>{if(previewUrl)URL.revokeObjectURL(previewUrl)},[previewUrl]);

  const upload=async(event:ChangeEvent<HTMLInputElement>)=>{
    const file=event.target.files?.[0];if(!file)return;setBusy(true);
    try{const next=await assetVaultService.upload(file,{name:file.name.replace(/\.[^.]+$/,""),company,category:uploadCategory},assets);onChange(next);setSelectedId(next[0].id)}
    finally{setBusy(false);event.target.value=""}
  };
  const replace=async(event:ChangeEvent<HTMLInputElement>)=>{
    const file=event.target.files?.[0];if(!file||!selected)return;setBusy(true);
    try{onChange(await assetVaultService.replace(selected.id,file,assets))}
    finally{setBusy(false);event.target.value=""}
  };
  const updateUsage=(value:string)=>{if(selected)onChange(assetVaultService.update(selected.id,{usedBy:value.split(",").map(item=>item.trim()).filter(Boolean)},assets))};
  const updateDependencies=(value:string)=>{if(selected)onChange(assetVaultService.update(selected.id,{dependencies:value.split(",").map(item=>item.trim()).filter(Boolean)},assets))};

  return <div className="space-y-5">
    <section className="rounded-2xl border border-dashed border-[#C9A227]/25 bg-[#C9A227]/[.035] p-5">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center"><div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#C9A227]">Master asset intake</p><h4 className="mt-2 text-lg font-semibold">Upload once. Reference everywhere.</h4><p className="mt-1 text-xs text-zinc-600">Files remain local in the Asset Vault adapter today and can move to cloud storage without changing consumers.</p></div><button type="button" onClick={()=>uploadRef.current?.click()} disabled={busy} className="rounded-xl bg-[#C9A227] px-5 py-3 text-xs font-bold text-black transition hover:bg-[#d8b537] active:scale-95 disabled:opacity-50">{busy?"Processing...":"Upload master asset"}</button></div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2"><label className="text-[9px] uppercase tracking-[.12em] text-zinc-600">Company<input value={company} onChange={event=>setCompany(event.target.value)} className="mt-2 w-full rounded-lg border border-white/[.07] bg-black/20 px-3 py-2 text-xs normal-case text-zinc-300 outline-none focus:border-[#C9A227]/30"/></label><label className="text-[9px] uppercase tracking-[.12em] text-zinc-600">Category<select value={uploadCategory} onChange={event=>setUploadCategory(event.target.value as AssetCategory)} className="mt-2 w-full rounded-lg border border-white/[.07] bg-[#101215] px-3 py-2 text-xs normal-case text-zinc-300 outline-none">{assetCategories.map(item=><option key={item}>{item}</option>)}</select></label></div>
      <input ref={uploadRef} type="file" onChange={upload} className="hidden"/>
    </section>

    <div className="flex gap-2 overflow-x-auto pb-1"><button type="button" onClick={()=>setCategory("All")} className={`rounded-full border px-3 py-1.5 text-[9px] whitespace-nowrap ${category==="All"?"border-[#C9A227]/30 text-[#e0c45d]":"border-white/[.07] text-zinc-600"}`}>All assets</button>{assetCategories.map(item=><button key={item} type="button" onClick={()=>setCategory(item)} className={`rounded-full border px-3 py-1.5 text-[9px] whitespace-nowrap ${category===item?"border-[#C9A227]/30 text-[#e0c45d]":"border-white/[.07] text-zinc-600 hover:text-zinc-300"}`}>{item}</button>)}</div>

    {filtered.length===0?<div className="grid min-h-44 place-items-center rounded-2xl border border-dashed border-white/[.07] text-center"><div><p className="text-sm text-zinc-400">No master assets in this category.</p><p className="mt-2 text-[10px] text-zinc-700">Use the upload area to establish the first source-of-truth asset.</p></div></div>:<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{filtered.map(asset=><button key={asset.id} type="button" onClick={()=>setSelectedId(asset.id)} className={`overflow-hidden rounded-2xl border text-left transition hover:-translate-y-0.5 ${selected?.id===asset.id?"border-[#C9A227]/30 bg-[#C9A227]/[.04]":"border-white/[.07] bg-white/[.02] hover:border-white/[.14]"}`}><div className="grid h-24 place-items-center bg-gradient-to-br from-white/[.05] to-transparent"><span className="text-2xl font-black tracking-[-.06em] text-zinc-600">{asset.versions[asset.currentVersion-1]?.mimeType.startsWith("image/")?"IMG":asset.category.slice(0,3).toUpperCase()}</span></div><div className="p-4"><div className="flex justify-between gap-3"><p className="truncate text-sm font-medium text-zinc-200">{asset.name}</p><span className="text-[8px] text-emerald-300">{asset.status}</span></div><p className="mt-1 text-[10px] text-zinc-600">{asset.company} - {asset.category}</p><p className="mt-3 text-[9px] text-zinc-700">Added {new Date(asset.dateAdded).toLocaleDateString()} - Used by {asset.usedBy.length}</p></div></button>)}</div>}

    {selected&&<section className="grid gap-4 rounded-2xl border border-white/[.07] bg-black/20 p-5 lg:grid-cols-[220px_1fr]"><div><div className="grid h-40 place-items-center overflow-hidden rounded-xl border border-white/[.06] bg-white/[.02]" style={previewUrl?{backgroundImage:`url("${previewUrl}")`,backgroundPosition:"center",backgroundRepeat:"no-repeat",backgroundSize:"contain"}:undefined}>{!previewUrl&&<span className="text-xs text-zinc-700">Asset preview</span>}</div><button type="button" onClick={()=>replaceRef.current?.click()} className="mt-3 w-full rounded-lg border border-white/[.08] px-3 py-2 text-[10px] text-zinc-400 transition hover:border-[#C9A227]/30 hover:text-[#e0c45d]">Replace asset</button><input ref={replaceRef} type="file" onChange={replace} className="hidden"/></div><div><div className="flex items-start justify-between gap-4"><div><p className="text-[9px] uppercase tracking-[.16em] text-[#22D3EE]">Master asset {selected.id.slice(0,8)}</p><h4 className="mt-2 text-xl font-semibold">{selected.name}</h4><p className="mt-1 text-xs text-zinc-600">{selected.company} - {selected.category}</p></div><span className="rounded-full border border-white/[.08] px-2 py-1 text-[9px] text-zinc-500">Version {selected.currentVersion}</span></div><div className="mt-5 grid gap-3 sm:grid-cols-2"><label className="text-[9px] uppercase text-zinc-700">Asset usage<input defaultValue={selected.usedBy.join(", ")} onBlur={event=>updateUsage(event.target.value)} className="mt-2 w-full rounded-lg border border-white/[.07] bg-black/20 px-3 py-2 text-xs normal-case text-zinc-300 outline-none"/></label><label className="text-[9px] uppercase text-zinc-700">Dependencies<input defaultValue={selected.dependencies.join(", ")} onBlur={event=>updateDependencies(event.target.value)} placeholder="Portfolio, presentations..." className="mt-2 w-full rounded-lg border border-white/[.07] bg-black/20 px-3 py-2 text-xs normal-case text-zinc-300 outline-none"/></label></div><div className="mt-5"><p className="text-[9px] uppercase tracking-[.16em] text-zinc-700">Version history</p><div className="mt-2 space-y-1">{[...selected.versions].reverse().map(version=><div key={version.version} className="flex justify-between rounded-lg bg-white/[.025] px-3 py-2 text-[10px]"><span>v{version.version} - {version.fileName}</span><time className="text-zinc-700">{new Date(version.createdAt).toLocaleString()}</time></div>)}</div></div></div></section>}
  </div>;
}
