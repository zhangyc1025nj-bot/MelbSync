// Enter the master key without echoing it to the terminal.
const crypto=require('node:crypto');
const readline=require('node:readline');
if(!process.stdin.isTTY){console.error('Run this in an interactive terminal.');process.exit(1)}
process.stdout.write('Master key (hidden): ');
readline.emitKeypressEvents(process.stdin);
process.stdin.setRawMode(true);process.stdin.resume();
let value='';
process.stdin.on('keypress',(_s,k)=>{
  if(k.ctrl&&k.name==='c')process.exit(1);
  if(k.name==='return'||k.name==='enter'){
    process.stdin.setRawMode(false);process.stdin.pause();process.stdout.write('\n');
    if(!/^[a-f0-9]{64}$/i.test(value)){console.error('Expected 64 hex characters.');process.exit(1)}
    console.log(crypto.createHmac('sha256',Buffer.from(value,'hex')).update('melbsync:admin').digest('hex'));return;
  }
  if(k.name==='backspace')value=value.slice(0,-1);
  else if(!k.ctrl&&!k.meta&&k.sequence&&/^[a-f0-9]+$/i.test(k.sequence))value+=k.sequence;
});
