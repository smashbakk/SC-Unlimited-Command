"use client";
import Image from "next/image";
import {useEffect,useState} from "react";

type BrandTone="gold"|"silver"|"cyan";
type Company={
  id:string;name:string;mark:string;tagline:string;category:string;mission:string;status:string;products:string[];launchState:string;repository:string;logoSrc?:string;tone:BrandTone;
};

const companies:Company[]=[
  {id:"sc-unlimited",name:"SC Unlimited",mark:"SC",tagline:"Executive Holdings",category:"Holding Company",mission:"Build, govern, and scale a portfolio of category-defining companies.",status:"Operating",products:["SC Command","Executive Operating System"],launchState:"Active",repository:"SC-Unlimited-Command",tone:"gold"},
  {id:"fairones-live",name:"FairOnes Live",mark:"FO",tagline:"Where Things Get Settled",category:"Live Media Platform",mission:"Create a live destination where audiences engage, decide, and settle the conversation.",status:"Portfolio company",products:["Live programming","Audience participation"],launchState:"Development",repository:"Future integration",tone:"cyan"},
  {id:"quantumos",name:"QuantumOS",mark:"Q",tagline:"Decision Intelligence Platform",category:"Enterprise Intelligence",mission:"Transform complex operating signals into clear, timely executive decisions.",status:"Architecture",products:["Decision intelligence","Operational modeling"],launchState:"Foundation",repository:"Future integration",tone:"silver"},
  {id:"sc-media",name:"S.C. Media",mark:"SCM",tagline:"Stories With Executive Impact",category:"Media & Communications",mission:"Produce and distribute premium media across the SC Unlimited portfolio.",status:"Portfolio company",products:["Executive media","Brand communications"],launchState:"Operating",repository:"Future integration",tone:"silver"},
  {id:"build-by-pressure",name:"Build By Pressure",mark:"BP",tagline:"Podcast Network",category:"Original Content",mission:"Turn pressure, discipline, and lived experience into content that moves people.",status:"Portfolio company",products:["Podcast network","Original programming"],launchState:"Development",repository:"Future integration",tone:"gold"},
  {id:"safe-n-clean",name:"Safe N Clean",mark:"SNC",tagline:"Safe & Reliable Cleaning",category:"Professional Services",mission:"Deliver dependable cleaning services through disciplined, accountable operations.",status:"Portfolio company",products:["Commercial cleaning","Service assurance"],launchState:"Operating",repository:"Future integration",tone:"cyan"},
  {id:"iso-unlimited",name:"ISO Unlimited",mark:"ISO",tagline:"Sports Intelligence Platform",category:"Sports Technology",mission:"Convert sports data and context into actionable competitive intelligence.",status:"Concept development",products:["Sports intelligence","Performance insights"],launchState:"Discovery",repository:"Future integration",tone:"gold"},
];
const toneStyles={gold:"border-[#C9A227]/30 from-[#C9A227]/[.12] text-[#e1c45a]",silver:"border-white/[.16] from-white/[.09] text-zinc-100",cyan:"border-[#22D3EE]/25 from-[#22D3EE]/[.1] text-[#67e8f9]"};

function CompanyLogo({company,compact=false}:{company:Company;compact?:boolean}){
  if(company.logoSrc)return <div className={compact?"relative h-9 w-full":"relative h-20 w-full"}><Image src={company.logoSrc} alt={`${company.name} logo`} fill sizes={compact?"100px":"320px"} className="object-contain"/></div>;
  return <div className={`flex items-center rounded-xl border bg-gradient-to-br to-black/10 ${toneStyles[company.tone]} ${compact?"justify-center p-2":"gap-4 px-5 py-4"}`}><span className={`grid shrink-0 place-items-center rounded-lg border border-current/20 bg-black/25 font-black tracking-[-.07em] ${compact?"h-8 w-10 text-[8px]":"h-14 w-14 text-base"}`}>{company.mark}</span>{!compact&&<div><p className="text-xl font-semibold uppercase tracking-[.09em]">{company.name}</p><p className="mt-1 text-[8px] uppercase tracking-[.2em] opacity-60">SC Unlimited Company</p></div>}</div>;
}

export default function CorporatePortfolio({expanded}:{expanded:boolean}){
  const[index,setIndex]=useState(0);
  useEffect(()=>{const timer=window.setInterval(()=>setIndex(current=>(current+1)%companies.length),9000);return()=>window.clearInterval(timer)},[]);
  const company=companies[index];
  return <div className="flex min-h-[325px] flex-col pt-4">
    <div key={company.id} className="animate-[fadeIn_.45s_ease-out] rounded-2xl border border-white/[.06] bg-black/20 p-4">
      <CompanyLogo company={company}/>
      <div className="mt-4 flex items-start justify-between gap-4"><div><p className="text-lg font-semibold text-white">{company.name}</p><p className="mt-1 text-xs text-[#C9A227]">{company.tagline}</p></div><span className="rounded-full border border-white/[.08] px-2.5 py-1 text-[8px] uppercase tracking-[.12em] text-zinc-500">{company.category}</span></div>
      {expanded&&<div className="mt-5 grid gap-3 border-t border-white/[.06] pt-5 md:grid-cols-2 xl:grid-cols-4"><section><p className="text-[8px] uppercase tracking-[.16em] text-zinc-700">Mission</p><p className="mt-2 text-[11px] leading-5 text-zinc-400">{company.mission}</p></section><section><p className="text-[8px] uppercase tracking-[.16em] text-zinc-700">Company profile</p><dl className="mt-2 space-y-1 text-[10px]"><div className="flex justify-between"><dt className="text-zinc-600">Current status</dt><dd>{company.status}</dd></div><div className="flex justify-between"><dt className="text-zinc-600">Launch state</dt><dd>{company.launchState}</dd></div><div className="flex justify-between gap-3"><dt className="text-zinc-600">Repository</dt><dd className="truncate">{company.repository}</dd></div></dl></section><section><p className="text-[8px] uppercase tracking-[.16em] text-zinc-700">Products</p><ul className="mt-2 space-y-1 text-[10px] text-zinc-400">{company.products.map(product=><li key={product}>- {product}</li>)}</ul></section><section className="rounded-xl border border-dashed border-white/[.08] p-3"><p className="text-[8px] uppercase tracking-[.16em] text-zinc-700">Future analytics</p><p className="mt-3 text-[10px] text-zinc-600">Revenue, reach, launch velocity, and portfolio contribution.</p></section></div>}
    </div>
    <div className="mt-auto grid grid-cols-7 gap-1.5 pt-4">{companies.map((item,itemIndex)=><button key={item.id} type="button" onClick={()=>setIndex(itemIndex)} aria-label={`Show ${item.name}`} aria-pressed={itemIndex===index} className={`min-w-0 rounded-lg border p-1 transition hover:-translate-y-0.5 active:scale-95 ${itemIndex===index?"border-[#C9A227]/35 bg-[#C9A227]/[.05]":"border-white/[.05] bg-white/[.015] opacity-55 hover:opacity-100"}`}><CompanyLogo company={item} compact/></button>)}</div>
  </div>;
}
