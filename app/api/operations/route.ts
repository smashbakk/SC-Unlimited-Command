import {execFile} from "node:child_process";
import {readFile} from "node:fs/promises";
import path from "node:path";
import {promisify} from "node:util";
import type {OperationsSnapshot,QaReport,WorkOrder} from "@/lib/live-data";

export const dynamic="force-dynamic";
export const runtime="nodejs";
const execFileAsync=promisify(execFile);

async function git(args:string[]){const {stdout}=await execFileAsync("git",args,{cwd:process.cwd(),windowsHide:true});return stdout.trim()}
export async function GET(){
  try{
    const [branch,commit,statusRaw,workOrdersRaw,qaRaw]=await Promise.all([
      git(["rev-parse","--abbrev-ref","HEAD"]),
      git(["log","-1","--format=%h|%s|%cI"]),
      git(["status","--porcelain=v1"]),
      readFile(path.join(process.cwd(),"data","work-orders.json"),"utf8"),
      readFile(path.join(process.cwd(),"data","qa-report.json"),"utf8"),
    ]);
    const lines=statusRaw?statusRaw.split(/\r?\n/):[];
    const untrackedFiles=lines.filter(line=>line.startsWith("??")).length;
    const modifiedFiles=lines.length-untrackedFiles;
    const [hash,subject,lastCommitAt]=commit.split("|");
    const snapshot:OperationsSnapshot={
      repository:{branch,lastCommit:`${hash} ${subject}`,lastCommitAt,modifiedFiles,untrackedFiles,workingTree:lines.length?"Modified":"Clean"},
      workOrders:JSON.parse(workOrdersRaw) as WorkOrder[],
      qa:JSON.parse(qaRaw) as QaReport,
      capturedAt:new Date().toISOString(),
    };
    return Response.json(snapshot,{headers:{"Cache-Control":"no-store"}});
  }catch(error){
    return Response.json({error:error instanceof Error?error.message:"Operations snapshot failed"},{status:500});
  }
}
