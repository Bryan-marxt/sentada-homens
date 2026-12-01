import fs from 'node:fs';
const raw=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
let d=raw; if(typeof d==='string') d=JSON.parse(d);
// o resultado do MCP vem embrulhado
const txt=typeof d==='object'&&d.result?d.result:JSON.stringify(d);
const m=String(txt).match(/\[\{.*\}\]/s);
const etapas=JSON.parse(m[0])[0].e;
const novo=await import('/home/user/tgtracker-esteira/supabase/functions/_shared/esteira-etapas.ts');
const velho=await import('/home/user/tgtracker-esteira/supabase/functions/_shared/esteira-etapas-orig.ts');
const prop=etapas.estrategia?.resultado?.propostas?.[0]??{};
const ctx={ficha:{produto:'x'},etapas,propostaEscolhida:prop,material:''};
for(const [n,mod] of [['antes',velho],['depois',novo]]){
  const p=mod.promptDaEtapa('criativos',ctx);
  console.log(n,'contexto',p.contexto.length,'user',p.user.length,'total',p.contexto.length+p.user.length);
  fs.writeFileSync('/tmp/criativos_'+n+'.txt',p.contexto+'\n----\n'+p.user);
}
for(const e of ['copy','micro_leads','nicho']){
  try{ const a=velho.promptDaEtapa(e,ctx).user.length, b=novo.promptDaEtapa(e,ctx).user.length; console.log(e,a,b);}catch(x){console.log(e,'erro',x.message)}
}
