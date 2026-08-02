export const assetCategories=["Company Logos","Brand Kits","Photography","Videos","Contracts","Marketing","Documents","Presentations","Press","Future Uploads"] as const;
export type AssetCategory=typeof assetCategories[number];
export type AssetStatus="Active"|"Review"|"Archived";
export type AssetVersion={version:number;storageKey:string;fileName:string;mimeType:string;size:number;createdAt:string};
export type MasterAsset={
  id:string;
  name:string;
  company:string;
  category:AssetCategory;
  dateAdded:string;
  usedBy:string[];
  dependencies:string[];
  status:AssetStatus;
  currentVersion:number;
  versions:AssetVersion[];
};
export const assetMetadataStorageKey="sc-command:asset-vault:metadata:v1";

interface AssetStorageAdapter{
  put(storageKey:string,file:File):Promise<void>;
  get(storageKey:string):Promise<Blob|null>;
}
class IndexedDbAssetStorage implements AssetStorageAdapter{
  private open(){
    return new Promise<IDBDatabase>((resolve,reject)=>{
      const request=indexedDB.open("sc-command-asset-vault",1);
      request.onupgradeneeded=()=>request.result.createObjectStore("master-assets");
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error);
    });
  }
  async put(storageKey:string,file:File){
    const db=await this.open();
    await new Promise<void>((resolve,reject)=>{const transaction=db.transaction("master-assets","readwrite");transaction.objectStore("master-assets").put(file,storageKey);transaction.oncomplete=()=>resolve();transaction.onerror=()=>reject(transaction.error)});
    db.close();
  }
  async get(storageKey:string){
    const db=await this.open();
    const blob=await new Promise<Blob|null>((resolve,reject)=>{const request=db.transaction("master-assets","readonly").objectStore("master-assets").get(storageKey);request.onsuccess=()=>resolve(request.result as Blob|null??null);request.onerror=()=>reject(request.error)});
    db.close();
    return blob;
  }
}

class AssetVaultService{
  constructor(private readonly storage:AssetStorageAdapter=new IndexedDbAssetStorage()){}
  load(){
    if(typeof window==="undefined")return[] as MasterAsset[];
    try{return JSON.parse(window.localStorage.getItem(assetMetadataStorageKey)??"[]") as MasterAsset[]}catch{return[]}
  }
  private persist(assets:MasterAsset[]){window.localStorage.setItem(assetMetadataStorageKey,JSON.stringify(assets))}
  async upload(file:File,details:{name:string;company:string;category:AssetCategory},assets:MasterAsset[]){
    const id=crypto.randomUUID();
    const createdAt=new Date().toISOString();
    const storageKey=`${id}:v1`;
    await this.storage.put(storageKey,file);
    const asset:MasterAsset={id,name:details.name||file.name,company:details.company||"SC Unlimited",category:details.category,dateAdded:createdAt,usedBy:["Asset Vault"],dependencies:[],status:"Active",currentVersion:1,versions:[{version:1,storageKey,fileName:file.name,mimeType:file.type,size:file.size,createdAt}]};
    const next=[asset,...assets];this.persist(next);return next;
  }
  async replace(assetId:string,file:File,assets:MasterAsset[]){
    const target=assets.find(asset=>asset.id===assetId);if(!target)return assets;
    const version=target.currentVersion+1;const createdAt=new Date().toISOString();const storageKey=`${assetId}:v${version}`;
    await this.storage.put(storageKey,file);
    const next=assets.map(asset=>asset.id===assetId?{...asset,currentVersion:version,versions:[...asset.versions,{version,storageKey,fileName:file.name,mimeType:file.type,size:file.size,createdAt}]}:asset);
    this.persist(next);return next;
  }
  update(assetId:string,patch:Partial<Pick<MasterAsset,"name"|"company"|"category"|"status"|"usedBy"|"dependencies">>,assets:MasterAsset[]){
    const next=assets.map(asset=>asset.id===assetId?{...asset,...patch}:asset);this.persist(next);return next;
  }
  async preview(asset:MasterAsset){
    const version=asset.versions.find(item=>item.version===asset.currentVersion);if(!version)return null;
    const blob=await this.storage.get(version.storageKey);return blob?URL.createObjectURL(blob):null;
  }
}
export const assetVaultService=new AssetVaultService();
