// Encrypted Cloudflare D1 export. Run from the deployment directory on macOS.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const {DatabaseSync}=require('node:sqlite');
process.umask(0o077);
const key=Buffer.from(execFileSync('/usr/bin/security',['find-generic-password','-s','MelbSync-Backup-Encryption','-a','melbsync','-w'],{encoding:'utf8'}).trim(),'hex');
if(key.length!==32)throw Error('Invalid backup key in Keychain');
const dir=path.resolve(process.env.MELBSYNC_BACKUP_DIR||path.join(process.cwd(),'..','..','work','backups'));
fs.mkdirSync(dir,{recursive:true,mode:0o700});
const magic=Buffer.from('MELBSYNC-BACKUP-1\n');
function verify(sql){
 const db=new DatabaseSync(':memory:');
 try{
  db.exec(sql);
  const row=db.prepare('SELECT iv,tag,ciphertext FROM ms_key_escrow WHERE id=1').get();
  if(!row)throw Error('Key escrow missing from export');
  const decipher=crypto.createDecipheriv('aes-256-gcm',key,Buffer.from(row.iv,'base64'));
  decipher.setAAD(Buffer.from('melbsync-key-escrow-v1'));decipher.setAuthTag(Buffer.from(row.tag,'base64'));
  const secrets=JSON.parse(Buffer.concat([decipher.update(Buffer.from(row.ciphertext,'base64')),decipher.final()]).toString());
  if(!/^[a-f0-9]{64}$/i.test(secrets.MELBSYNC_MASTER_KEY||'')||!secrets.RESEND_API_KEY)throw Error('Required secrets missing from escrow');
  const tables=db.prepare("SELECT count(*) AS n FROM sqlite_master WHERE type='table' AND name IN ('ms_records','ms_files','ms_version')").get();
  if(tables.n!==3)throw Error('Application tables missing');
 }finally{db.close()}
}
function decrypt(blob){
 if(!blob.subarray(0,magic.length).equals(magic))throw Error('Invalid backup format');
 const iv=blob.subarray(magic.length,magic.length+12),tag=blob.subarray(magic.length+12,magic.length+28);
 const d=crypto.createDecipheriv('aes-256-gcm',key,iv);d.setAAD(magic);d.setAuthTag(tag);
 return Buffer.concat([d.update(blob.subarray(magic.length+28)),d.final()]);
}
try{
 if(process.argv[2]==='--verify'){
  verify(decrypt(fs.readFileSync(process.argv[3])).toString('utf8'));console.log('Backup and key escrow verified.');
 }else{
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'melbsync-export-')),sqlFile=path.join(tmp,'database.sql');
  try{
   const bin=process.env.WRANGLER_BIN;
   const args=['d1','export','melbsync-db','--remote','--output',sqlFile];
   const opts={cwd:process.cwd(),stdio:['ignore','pipe','pipe'],env:{...process.env,WRANGLER_LOG_PATH:tmp,WRANGLER_SEND_METRICS:'false'}};
   if(bin)execFileSync(process.execPath,[bin,...args],opts);
   else execFileSync('npx',['wrangler',...args],opts);
   const sql=fs.readFileSync(sqlFile);verify(sql.toString('utf8'));
   const iv=crypto.randomBytes(12),c=crypto.createCipheriv('aes-256-gcm',key,iv);c.setAAD(magic);
   const ciphertext=Buffer.concat([c.update(sql),c.final()]);
   const blob=Buffer.concat([magic,iv,c.getAuthTag(),ciphertext]);
   verify(decrypt(blob).toString('utf8'));
   const out=path.join(dir,'melbsync-'+new Date().toISOString().replace(/[:.]/g,'-')+'.mssafe');
   fs.writeFileSync(out,blob,{mode:0o600,flag:'wx'});console.log('Encrypted, verified backup saved: '+out);
  }finally{fs.rmSync(tmp,{recursive:true,force:true})}
 }
}catch(e){console.error('Backup failed. No secret values were printed. '+(e.message?.startsWith('Key escrow')||e.message?.startsWith('Required secrets')?e.message:''));process.exitCode=1}
finally{key.fill(0)}
