// Recover a downloaded R2 snapshot. Never connects to or modifies a live database.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
process.umask(0o077);
const [root,manifestKey,out]=process.argv.slice(2);
if(!root||!manifestKey||!out)throw Error('Usage: node restore-r2-backup.cjs <download-root> <manifest-key> <new-output-directory>');
const key=Buffer.from(execFileSync('/usr/bin/security',['find-generic-password','-s','MelbSync-Backup-Encryption','-a','melbsync','-w'],{encoding:'utf8'}).trim(),'hex');
if(key.length!==32)throw Error('Invalid recovery key');
function read(name){
 if(!/^[a-zA-Z0-9/_ .-]+$/.test(name)||name.includes('..')||name.startsWith('/'))throw Error('Invalid object path');
 return fs.readFileSync(path.join(root,name));
}
function open(name){
 const b=read(name);if(b.subarray(0,4).toString()!=='MSB1')throw Error('Invalid backup');
 const d=crypto.createDecipheriv('aes-256-gcm',key,b.subarray(4,16));
 d.setAAD(Buffer.from(name));d.setAuthTag(b.subarray(16,32));return Buffer.concat([d.update(b.subarray(32)),d.final()]);
}
const quote=v=>typeof v==='number'?String(v):"'"+String(v).replaceAll("'","''")+"'";
try{
 const manifest=JSON.parse(read(manifestKey));if(manifest.format!==1||!Array.isArray(manifest.parts))throw Error('Invalid manifest');
 const sql=['CREATE TABLE ms_version (id INTEGER PRIMARY KEY, rev INTEGER NOT NULL);',
 'CREATE TABLE ms_records (k TEXT NOT NULL, part INTEGER NOT NULL, v TEXT NOT NULL, PRIMARY KEY(k,part));',
 'CREATE TABLE ms_files (k TEXT NOT NULL, part INTEGER NOT NULL, v TEXT NOT NULL, PRIMARY KEY(k,part));',
 'CREATE TABLE ms_key_escrow (id INTEGER PRIMARY KEY, fingerprint TEXT NOT NULL, iv TEXT NOT NULL, tag TEXT NOT NULL, ciphertext TEXT NOT NULL, updated TEXT NOT NULL);',
 'INSERT INTO ms_version VALUES(1,'+Number(manifest.revision)+');'];
 let escrow=false;
 for(const name of manifest.parts){
  const rows=JSON.parse(open(name));
  if(name.endsWith('/escrow.enc')){
   const r=rows, d=crypto.createDecipheriv('aes-256-gcm',key,Buffer.from(r.iv,'base64'));
   d.setAAD(Buffer.from('melbsync-key-escrow-v1'));d.setAuthTag(Buffer.from(r.tag,'base64'));
   const secrets=JSON.parse(Buffer.concat([d.update(Buffer.from(r.ciphertext,'base64')),d.final()]));
   if(!secrets.MELBSYNC_MASTER_KEY||!secrets.RESEND_API_KEY)throw Error('Incomplete escrow');
   sql.push('INSERT INTO ms_key_escrow VALUES('+[r.id,r.fingerprint,r.iv,r.tag,r.ciphertext,r.updated].map(quote).join(',')+');');escrow=true;
  }else{
   const table=/\/(ms_records|ms_files)-\d+\.enc$/.exec(name)?.[1];if(!table||!Array.isArray(rows))throw Error('Invalid table');
   for(const r of rows)sql.push('INSERT INTO '+table+' VALUES('+[r.k,r.part,r.v].map(quote).join(',')+');');
  }
 }
 if(!escrow)throw Error('Escrow missing');
 const {DatabaseSync}=require('node:sqlite'),db=new DatabaseSync(':memory:');
 try{db.exec(sql.join('\n'));if(!db.prepare('SELECT count(*) n FROM ms_records').get().n)throw Error('Empty database')}finally{db.close()}
 fs.mkdirSync(out,{mode:0o700});fs.writeFileSync(path.join(out,'database.sql'),sql.join('\n')+'\n',{mode:0o600,flag:'wx'});
 console.log('Verified SQL written to '+out+'. Keep it private.');
}finally{key.fill(0)}
