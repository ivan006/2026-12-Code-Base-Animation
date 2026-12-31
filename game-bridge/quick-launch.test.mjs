import test from 'node:test'
import assert from 'node:assert/strict'
import {restoreSlotOne} from './quick-launch.mjs'

for (const failure of ['none','before','after']) {
 test('Quick Launch pause failure: '+failure,async()=>{
   let running=true,loads=0
   async function request(path,body){
     if(path==='lua/probe')return {tick:1}
     if(path==='state/usage')return {slots:[false,true]}
     if(path==='execution-flow?function=pause'){
       assert.equal(body,'')
       running=failure===(loads?'after':'before')
       return
     }
     if(path==='execution-flow')return {running}
     assert.equal(path,'state/load?slot=1')
     assert.equal(running,false)
     loads++
     running=true
     return 'State slot index 1 load successful.'
   }
   const run=restoreSlotOne(request,async()=>{})
   if(failure==='none'){await run;assert.equal(running,false)}
   else await assert.rejects(run,/did not confirm pause/)
   assert.equal(loads,failure==='before'?0:1)
 })
}
