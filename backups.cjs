const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),zlib=require('node:zlib');
const {atomicWrite,validateNote}=require('./core.cjs');
const {validDocument}=require('./document-tools.js');
const folders=new Set(['notes','archive','checkpoints','versions','history-baselines','drawing-drafts','citation-drafts','library-history','recovery-originals','migration-backups']);
const files=new Set(['notebooks.json','library.json','biology-tools-draft.json','personal-dictionary.json']);
const MAGIC=Buffer.from('GLASSBACKUP2\n'),MAX_FILE=35e6,MAX_TOTAL=750e6,MAX_ARCHIVE=2*1024**3,MAX_HEADER=65536,MAX_ENTRIES=100000;
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function allowed(name){return typeof name==='string'&&!name.includes('\\')&&!name.split('/').some(p=>!p||p==='.'||p==='..')&&(files.has(name)||folders.has(name.split('/')[0])&&name.endsWith('.json'));}
function validateEntry(entry,bytes,names,state){
 if(!allowed(entry.name)||names.has(entry.name)||typeof entry.sha256!=='string')throw Error('Unsafe or duplicate backup path.');names.add(entry.name);state.total+=bytes.length;
 if(bytes.length>MAX_FILE||state.total>MAX_TOTAL||hash(bytes)!==entry.sha256)throw Error('Backup checksum or size validation failed.');
 const json=JSON.parse(bytes);if(/^(notes|archive)\//.test(entry.name)){validateNote(json);if(json.id!==path.basename(entry.name,'.json')||json.doc&&!validDocument(json.doc))throw Error('Invalid note in backup.');}
}
function writeAll(fd,bytes){let offset=0;while(offset<bytes.length){const written=fs.writeSync(fd,bytes,offset,bytes.length-offset);if(!written)throw Error('Could not complete backup write.');offset+=written;}}
function writeHeader(fd,value){const bytes=Buffer.from(JSON.stringify(value));if(bytes.length>MAX_HEADER)throw Error('Backup metadata is too large.');const length=Buffer.alloc(4);length.writeUInt32LE(bytes.length);writeAll(fd,length);writeAll(fd,bytes);}
function readAt(fd,length,position){const bytes=Buffer.alloc(length);let offset=0;while(offset<length){const count=fs.readSync(fd,bytes,offset,length-offset,position+offset);if(!count)throw Error('This backup is incomplete or damaged.');offset+=count;}return bytes;}
function entryBytes(file,offset,entry){const fd=fs.openSync(file,'r');try{const bytes=zlib.gunzipSync(readAt(fd,entry.compressedSize,offset),{maxOutputLength:MAX_FILE});if(bytes.length!==entry.size||hash(bytes)!==entry.sha256)throw Error('Backup checksum or size validation failed.');return bytes;}finally{fs.closeSync(fd);}}
// Only one file is inflated at a time. Inspection retains metadata, not note bodies.
function scan(file,visit,{includeData=true}={}){
 const fd=fs.openSync(file,'r');try{
  const size=fs.fstatSync(fd).size;if(size>MAX_ARCHIVE)throw Error('Backup exceeds 2 GB.');
  if(size<MAGIC.length||!readAt(fd,MAGIC.length,0).equals(MAGIC)){
   if(size>512e6)throw Error('Legacy backup exceeds 512 MB.');let data;
   try{data=JSON.parse(zlib.gunzipSync(fs.readFileSync(fd),{maxOutputLength:require('node:buffer').constants.MAX_STRING_LENGTH}));}catch{throw Error('This backup is damaged or is not a Glass backup.');}
   if(data.format!=='glass-backup'||data.version!==1||!Array.isArray(data.entries)||data.entries.length>MAX_ENTRIES)throw Error('Unsupported backup format.');
   const names=new Set(),state={total:0};for(const entry of data.entries){if(typeof entry.data!=='string')throw Error('Invalid backup entry.');const bytes=Buffer.from(entry.data,'base64');validateEntry(entry,bytes,names,state);visit?.(entry,bytes);if(!includeData)delete entry.data;}return data;
  }
  let position=MAGIC.length;
  const next=()=>{const length=readAt(fd,4,position).readUInt32LE();position+=4;if(length===0)return null;if(length>MAX_HEADER||position+length>size)throw Error('Invalid backup metadata.');const value=JSON.parse(readAt(fd,length,position));position+=length;return value;};
  const data=next();if(!data||data.format!=='glass-backup'||data.version!==2||!Number.isSafeInteger(data.files)||data.files<0||data.files>MAX_ENTRIES)throw Error('Unsupported backup format.');
  data.entries=[];const names=new Set(),state={total:0};let entry;
  while((entry=next())!==null){
   if(data.entries.length>=data.files||!Number.isSafeInteger(entry.size)||entry.size<0||entry.size>MAX_FILE||!Number.isSafeInteger(entry.compressedSize)||entry.compressedSize<1||entry.compressedSize>MAX_FILE+1e6||position+entry.compressedSize>size)throw Error('Backup checksum or size validation failed.');
   const offset=position,bytes=zlib.gunzipSync(readAt(fd,entry.compressedSize,offset),{maxOutputLength:MAX_FILE});position+=entry.compressedSize;
   if(bytes.length!==entry.size)throw Error('Backup checksum or size validation failed.');validateEntry(entry,bytes,names,state);visit?.(entry,bytes);
   const summary={name:entry.name,sha256:entry.sha256,size:entry.size};
   if(includeData){const record={...entry};Object.defineProperty(summary,'data',{enumerable:true,get:()=>entryBytes(file,offset,record).toString('base64')});}
   data.entries.push(summary);
  }
  if(position!==size||data.entries.length!==data.files)throw Error('This backup is incomplete or damaged.');return data;
 }finally{fs.closeSync(fd);}
}
class Backups{
 constructor(root){this.root=root;this.lastFingerprint='';}
 collect(notebookId){const result=[];const visit=(folder,prefix='')=>{if(!fs.existsSync(folder))return;for(const item of fs.readdirSync(folder,{withFileTypes:true})){if(item.isSymbolicLink())continue;const name=prefix+item.name,full=path.join(folder,item.name);if(item.isDirectory()&&(!prefix?folders.has(item.name):true))visit(full,name+'/');else if(item.isFile()&&allowed(name)){if(fs.statSync(full).size>MAX_FILE)throw Error('A local file exceeds the backup size limit: '+name);result.push({name,file:full});if(result.length>MAX_ENTRIES)throw Error('Too many files in this backup.');}}};visit(this.root);
  if(!notebookId)return result;
  const ids=new Set(result.filter(e=>/^(notes|archive)\/[^/]+\.json$/.test(e.name)).filter(e=>(JSON.parse(fs.readFileSync(e.file)).notebookId||'personal')===notebookId).map(e=>path.basename(e.name,'.json')));
  const owned=result.filter(entry=>{const [folder,name,...rest]=entry.name.split('/');
   if(['notes','archive','history-baselines','citation-drafts','migration-backups'].includes(folder))return !rest.length&&ids.has(name.slice(0,-5));
   if(['versions','checkpoints'].includes(folder))return ids.has(name)&&rest.length===1;
   if(folder==='drawing-drafts'){const match=/^(.+)-(new|[a-f0-9]{64})\.json$/.exec(name);return !rest.length&&!!match&&ids.has(match[1]);}
   if(folder==='recovery-originals'){const match=/^(.+)-[a-f0-9]{16}\.json$/.exec(name);return !rest.length&&!!match&&ids.has(match[1]);}return false;
  });
  const metadata=result.find(e=>e.name==='notebooks.json');if(metadata){const data=JSON.parse(fs.readFileSync(metadata.file)),notebook=data.notebooks.find(n=>n.id===notebookId);if(!notebook)throw Error('Unknown notebook');owned.push({name:'notebooks.json',bytes:Buffer.from(JSON.stringify({notebooks:[{...notebook,noteOrder:(notebook.noteOrder||[]).filter(id=>ids.has(id)),lastNoteId:ids.has(notebook.lastNoteId)?notebook.lastNoteId:undefined}],activeId:notebookId}))});}return owned;
 }
 create(directory,{notebookId,reason='manual'}={}){
  if(!/^[a-z-]{1,40}$/.test(reason))throw Error('Invalid backup reason.');const entries=this.collect(notebookId);fs.mkdirSync(directory,{recursive:true});
  const file=path.join(directory,'Glass-'+reason+'-'+new Date().toISOString().replace(/[:.]/g,'-')+'-'+crypto.randomUUID().slice(0,6)+'.glassbackup'),temporary=file+'.pending';let fd;
  try{fd=fs.openSync(temporary,'wx',0o600);writeAll(fd,MAGIC);writeHeader(fd,{format:'glass-backup',version:2,created:new Date().toISOString(),reason,...(notebookId?{notebookId}:{}),files:entries.length});let total=0;const fingerprint=crypto.createHash('sha256');
   for(const entry of entries){const bytes=entry.bytes||fs.readFileSync(entry.file);total+=bytes.length;if(bytes.length>MAX_FILE||total>MAX_TOTAL)throw Error('Backup exceeds the supported size limit (750 MB of local files).');const sha256=hash(bytes),compressed=zlib.gzipSync(bytes);writeHeader(fd,{name:entry.name,sha256,size:bytes.length,compressedSize:compressed.length});writeAll(fd,compressed);fingerprint.update(JSON.stringify([entry.name,sha256]));if(fs.fstatSync(fd).size>MAX_ARCHIVE)throw Error('Backup exceeds 2 GB.');}
   writeAll(fd,Buffer.alloc(4));fs.fsyncSync(fd);fs.closeSync(fd);fd=undefined;fs.renameSync(temporary,file);this.lastFingerprint=fingerprint.digest('hex');return {file,files:entries.length};
  }finally{if(fd!==undefined)fs.closeSync(fd);if(fs.existsSync(temporary))fs.unlinkSync(temporary);}
 }
 inspect(file,options){return scan(file,null,options);}
 restore(file,safetyDirectory){
  // Validate and stage every incoming file before changing notes. Rollback copies
  // also live on disk so large histories never accumulate in memory.
  const stage=fs.mkdtempSync(path.join(os.tmpdir(),'glass-restore-')),written=[];let data,safety;
  try{data=scan(file,(entry,bytes)=>{const destination=path.join(stage,'incoming',...entry.name.split('/'));atomicWrite(destination,bytes);},{includeData:false});
   safety=this.create(safetyDirectory,{reason:'before-restore'});
   try{for(const entry of data.entries){const target=path.join(this.root,...entry.name.split('/'));let walk=this.root;for(const part of entry.name.split('/').slice(0,-1)){walk=path.join(walk,part);if(fs.existsSync(walk)&&fs.lstatSync(walk).isSymbolicLink())throw Error('Cannot restore through a linked folder.');}if(fs.existsSync(target)&&fs.lstatSync(target).isSymbolicLink())throw Error('Cannot restore a linked file.');
    let bytes=fs.readFileSync(path.join(stage,'incoming',...entry.name.split('/')));if(data.notebookId&&entry.name==='notebooks.json'&&fs.existsSync(target)){const incoming=JSON.parse(bytes),current=JSON.parse(fs.readFileSync(target,'utf8'));if(!Array.isArray(current.notebooks)||!Array.isArray(incoming.notebooks)||incoming.notebooks.length!==1||incoming.notebooks[0].id!==data.notebookId)throw Error('Invalid notebook metadata');bytes=Buffer.from(JSON.stringify({...current,notebooks:[...current.notebooks.filter(n=>n.id!==data.notebookId),...incoming.notebooks]}));}
    const previous=fs.existsSync(target)?path.join(stage,'previous',String(written.length)):null;if(previous){fs.mkdirSync(path.dirname(previous),{recursive:true});fs.copyFileSync(target,previous);}written.push({target,previous});atomicWrite(target,bytes);
   }}catch(error){for(const old of written.reverse()){if(old.previous)atomicWrite(old.target,fs.readFileSync(old.previous));else if(fs.existsSync(old.target))fs.unlinkSync(old.target);}throw error;}return {restored:data.entries.length,safety:safety.file};
  }finally{fs.rmSync(stage,{recursive:true,force:true});}
 }
 list(directory){if(!fs.existsSync(directory))return [];return fs.readdirSync(directory).filter(n=>n.endsWith('.glassbackup')).map(name=>({name,size:fs.statSync(path.join(directory,name)).size,modified:fs.statSync(path.join(directory,name)).mtimeMs})).sort((a,b)=>b.modified-a.modified);}
}
module.exports={Backups,allowed};
