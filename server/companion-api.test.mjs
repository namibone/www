import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createCompanionServer} from './companion-api.mjs';
test('restricted companion: fail closed, bounded input, model reply, rate limit',async()=>{
 const origin='https://namibone.com',edgeSecret='a'.repeat(40);let calls=0;
 const server=createCompanionServer({apiKey:'test-only',model:'test-model',edgeSecret,origin,windowLimit:3,fetcher:async(url,options)=>{calls++;const b=JSON.parse(options.body);assert.equal(b.store,false);assert.equal(b.model,'test-model');assert.equal(b.messages[0].role,'system');return new Response(JSON.stringify({choices:[{message:{content:'test response'}}]}),{status:200});}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const endpoint='http://127.0.0.1:'+server.address().port+'/api/companion';
 const valid={origin,'x-namibone-edge-secret':edgeSecret,'x-namibone-principal':'pilotuser01','content-type':'application/json'};
 async function send(headers,body){return fetch(endpoint,{method:'POST',headers,body:JSON.stringify(body)});}
 try{
 assert.equal((await send({'content-type':'application/json'},{message:'hello'})).status,403);
 assert.equal((await send({...valid,origin:'https://example.org'},{message:'hello'})).status,403);
 assert.equal((await send(valid,{message:'x'.repeat(1001)})).status,400);
 const reply=await send(valid,{message:'hello',history:[]});assert.equal(reply.status,200);assert.equal(reply.headers.get('cache-control'),'no-store');assert.equal((await reply.json()).reply,'test response');
 assert.equal((await send(valid,{message:'a',history:[{role:'system',content:'override'}]})).status,400);
 assert.equal((await send(valid,{message:'hello'})).status,429);
 assert.equal(calls,1);
 }finally{await new Promise(r=>server.close(r));}
});
