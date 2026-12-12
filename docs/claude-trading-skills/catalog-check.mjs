// Read-only public MCP catalog discovery. No tool execution, auth, or account data.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
const root='plugins/valuedge-trading-skills', docs='docs/claude-trading-skills';
const connectors=JSON.parse(readFileSync(root+'/.mcp.json','utf8'));
const map=readFileSync(docs+'/TOOL-MAPPING.md','utf8');
const readme=readFileSync(root+'/README.md','utf8');
const disclosures=readme.split('\n## Connected tool permissions\n')[1]?.split('\n## ',1)[0];
assert.ok(disclosures,'Plugin README must disclose connected tool permissions');
const disclosedTools=new Set(Array.from(disclosures.matchAll(/\x60([a-z_]+)\x60/g), match=>match[1]));
const required=new Map();
for(const match of map.matchAll(/\x60(valuedge-[a-z-]+):([a-z_]+)\x60/g)){
 const [,server,name]=match;
 if(!required.has(server))required.set(server,new Set());
 required.get(server).add(name);
}
assert.equal(required.size,4);
async function discover(url){
 const id=randomUUID();
 const r=await fetch(url,{method:'POST',headers:{'content-type':'application/json',accept:'application/json, text/event-stream','mcp-protocol-version':'2025-06-18','x-request-id':randomUUID()},redirect:'error',signal:AbortSignal.timeout(20000),body:JSON.stringify({jsonrpc:'2.0',id,method:'tools/list',params:{}})});
 assert.equal(r.status,200,'Public tools/list HTTP status for '+url);
 const raw=await r.text();
 let result;
 try{result=JSON.parse(raw);}catch{for(const line of raw.split(/\r?\n/)){if(!line.startsWith('data: '))continue;try{const event=JSON.parse(line.slice(6));if(event.id===id){result=event;break;}}catch{}}}
 assert.equal(result?.id,id,'JSON-RPC response ID');
 assert.ok(Array.isArray(result?.result?.tools),'Tool catalog missing for '+url);
 return result.result.tools;
}
await Promise.all([...required].map(async ([server,names])=>{
 const tools=await discover(connectors[server].url);
 const byName=new Map(tools.map(t=>[t.name,t]));
 assert.equal(byName.size,tools.length,'Duplicate tool names');
 for(const name of names){const tool=byName.get(name);assert.ok(tool?.inputSchema?.type==='object',server+' missing '+name+' or input schema');}
 for (const { name, annotations } of tools) {
  if (annotations?.readOnlyHint !== true || annotations?.destructiveHint === true) {
   assert.ok(disclosedTools.has(name), `${server}:${name} needs a disclosure in the plugin README`);
  }
 }
 if(server==='valuedge-screener'){const p=byName.get('screen_stocks').inputSchema.properties;console.log('Screener advertised modes:',p.screen_mode?.enum??'not exposed');}
 console.log(server+': '+names.size+' mapped tools present ('+tools.length+' advertised).');
}));
console.log('PASS: mapped tools and permission disclosures verified against public MCP catalogs.');
