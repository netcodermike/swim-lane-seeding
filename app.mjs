import { readFileSync } from 'node:fs'

function analyze({lanes,swimmers}){
  if(!Number.isInteger(lanes)||lanes<2||lanes>10||!Array.isArray(swimmers)||swimmers.some(r=>!Array.isArray(r)||typeof r[0]!=='string'||!r[0].trim()||!Number.isFinite(r[1])||r[1]<=0)||
     new Set(swimmers.map(r=>r[0])).size!==swimmers.length)throw new Error('Invalid lanes or entrants')
  const order=Array.from({length:lanes},(_,i)=>i+1).sort((a,b)=>Math.abs(a-(lanes+1)/2)-Math.abs(b-(lanes+1)/2)||a-b)
  const sorted=[...swimmers].sort(([a,x],[b,y])=>x-y||a.localeCompare(b))
  const heats=[]
  for(let i=0;i<sorted.length;i+=lanes)
    heats.push(sorted.slice(i,i+lanes).map(([name,seconds],j)=>({lane:order[j],name,seconds})))
  const openLanes = heats.map(heat => order.slice(heat.length).sort((a,b) => a-b))
  return {openLanes, heats:heats.length,topLane:heats[0]?.[0].lane??null,topSwimmer:sorted[0]?.[0]??null,assignments:heats}
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
