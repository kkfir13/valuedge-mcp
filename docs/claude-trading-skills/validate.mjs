import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const root='plugins/valuedge-trading-skills', docs='docs/claude-trading-skills';
const read=p=>fs.readFileSync(p,'utf8'), j=p=>JSON.parse(read(p));
const m=j(root+'/.claude-plugin/plugin.json'), mp=j('.claude-plugin/marketplace.json'), c=j(root+'/.mcp.json');
assert.equal(m.name,'valuedge-trading-skills');assert.equal(m.version,'1.0.2');assert.equal(m.displayName,'Trading Skills by ValuEdge');assert.equal(m.keywords[0],'trading');assert.equal(new Set(m.keywords.map(x=>x.toLowerCase())).size,m.keywords.length);
assert.equal(mp.plugins.filter(p=>p.name===m.name).length,1);assert.deepEqual(mp.plugins.find(p=>p.name===m.name),{name:m.name,source:'./'+root,description:m.description,category:'finance'});
assert.deepEqual(c,{"valuedge-screener":{"type":"http","url":"https://valuedge.app/mcp/screener"},"valuedge-technical-analysis":{"type":"http","url":"https://valuedge.app/mcp/technical-analysis"},"valuedge-market-data":{"type":"http","url":"https://valuedge.app/mcp/market-data"},"valuedge-trading":{"type":"http","url":"https://valuedge.app/mcp/trading"}});
const icon=fs.readFileSync(path.join(root,m.icon));const previous=fs.readFileSync('plugins/valuedge-day-trading/.claude-plugin/icon.jpg');assert.ok(icon.length>1000);assert.equal(icon[0],255);assert.equal(icon[1],216);assert.equal(crypto.createHash('sha256').update(icon).digest('hex'),crypto.createHash('sha256').update(previous).digest('hex'));
const dirs=fs.readdirSync(root+'/skills',{withFileTypes:true});assert.equal(dirs.length,20);assert.ok(dirs.every(d=>d.isDirectory()));const ids=new Set(dirs.map(d=>d.name));
const allowedTools=new Set(["valuedge-market-data:get_market_briefing","valuedge-market-data:get_stock_market_data","valuedge-market-data:get_stock_market_news","valuedge-screener:screen_stocks","valuedge-technical-analysis:get_stock_technicals","valuedge-market-data:get_stock_news","valuedge-technical-analysis:search_securities","valuedge-trading:preview_backtest","valuedge-trading:run_backtest","valuedge-trading:get_backtest_result","valuedge-trading:discover_trading_strategies","valuedge-trading:list_saved_backtests","valuedge-trading:analyze_trading_performance","valuedge-trading:get_closed_trades","valuedge-trading:edit_my_portfolio_transaction"]);
for(const id of ids){const dir=root+'/skills/'+id;const s=read(dir+'/SKILL.md');const fm=s.match(/^---\nname: ([a-z0-9-]+)\ndescription: (.+)\n---\n/);assert.ok(fm,id);assert.equal(fm[1],id);assert.ok(id.length<=64);const d=JSON.parse(fm[2]);assert.ok(d.length>30&&d.length<=1024);assert.ok(s.split('\n').length<500);assert.ok(s.includes('## Workflow')&&s.includes('## Access, evidence and safety'));for(const match of s.matchAll(/\]\((METHODS\.md)\)/g))assert.ok(fs.existsSync(dir+'/'+match[1]),id);for(const match of s.matchAll(/\x60(valuedge-[a-z-]+:[a-z_]+)\x60/g))assert.ok(allowedTools.has(match[1]),match[1]);for(const f of fs.readdirSync(dir))assert.ok(['SKILL.md','METHODS.md'].includes(f),f);}
// Public reference links belong in the plugin README. Keep packaged skill text local.
const externalAddress = /\b(?:https?:\/\/|ftp:\/\/|mailto:|www\.|(?:[\w-]+\.)+(?:app|com|edu|gov|io|net|org)\b)/i;
for (const id of ids) {
  const skillDirectory = path.join(root, 'skills', id);
  for (const file of fs.readdirSync(skillDirectory)) {
    const skillFile = path.join(skillDirectory, file);
    assert.doesNotMatch(read(skillFile), externalAddress, 'External address in ' + skillFile);
  }
}
assert.deepEqual(fs.readdirSync(root).sort(),['.claude-plugin','.mcp.json','README.md','skills'].sort());assert.deepEqual(fs.readdirSync(root+'/.claude-plugin').sort(),['icon.jpg','plugin.json']);
const kw=j(docs+'/KEYWORDS.json');assert.equal(kw.inventory_count,kw.terms.length);assert.equal(new Set(kw.terms.map(t=>t.keyword.toLowerCase())).size,kw.terms.length);assert.deepEqual(kw.terms.filter(t=>t.status==='manifest').map(t=>t.keyword),m.keywords);assert.equal(kw.manifest_count,m.keywords.length);assert.ok(kw.terms.every(t=>ids.has(t.skill)));
const ev=j(docs+'/EVALUATIONS.json');assert.equal(ev.length,60);assert.equal(new Set(ev.map(e=>e.id)).size,60);for(const id of ids)assert.equal(ev.filter(e=>e.skill===id&&e.prompt&&e.expected).length,3);
// Independent integer-cent arithmetic checks of synthetic examples in docs.
assert.equal(Math.floor(25000/82),304);assert.equal(304*82,24928);assert.equal(Math.min(Math.floor((10000-500)/100),Math.floor(100000/2000)),50);assert.equal(50*100+500,5500);assert.equal(12*120-(10*100+2*110),220);assert.ok(Math.abs(.45*2-.55-.05-.30)<1e-10);assert.ok(Math.abs(.9/.55-1.63636363636)<1e-10);assert.ok(Math.abs(100000/80000-1-.25)<1e-10);
console.log('PASS: manifest, marketplace, icon identity, 4 connector URLs, 20 skills, reference files, '+kw.manifest_count+' active / '+kw.inventory_count+' mapped keywords, 60 evaluation definitions, arithmetic fixtures; no model or live MCP tests.');
