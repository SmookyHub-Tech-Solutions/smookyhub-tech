import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {initializeDatabase,handleEnquiry,handleUnsubscribe} from '../server/enquiries.mjs';
async function environment(){const db=new DatabaseSync(':memory:');await initializeDatabase(db);return {db,apiKey:'test-key',publicBaseUrl:'https://smooky.example',send:async()=>Response.json({id:'test-email'})};}
const request=(overrides={})=>new Request('https://smooky.example/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://smooky.example'},body:JSON.stringify({email:'user@example.com',product:'farm-pilot',consent:true,...overrides})});
const withdraw=token=>new Request('https://smooky.example/api/unsubscribe',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://smooky.example'},body:JSON.stringify({token})});
test('rejects invalid email, products, honeypot, missing consent and foreign origins',async()=>{
 const env=await environment();for(const fields of [{email:'bad'},{product:'other'},{product:'__proto__'},{consent:false},{website:'spam'}])assert.equal((await handleEnquiry(request(fields),env)).status,400);
 const foreign=new Request(request(),{headers:{'Content-Type':'application/json',Origin:'https://other.example'}});assert.equal((await handleEnquiry(foreign,env)).status,403);assert.equal(env.db.prepare('SELECT count(*) AS n FROM enquiries').get().n,0);
});
test('persists an enquiry and sends a branded product confirmation with unsubscribe',async()=>{
 const env=await environment();let payload;env.send=async(url,options)=>{assert.equal(url,'https://api.resend.com/emails');payload=JSON.parse(options.body);assert.ok(options.headers['Idempotency-Key']);return Response.json({id:'ok'});};
 const result=await handleEnquiry(request({email:' USER@EXAMPLE.COM '}),env);assert.equal(result.status,200);assert.equal((await result.json()).emailSent,true);assert.deepEqual(payload.to,['user@example.com']);assert.match(payload.subject,/Farm Pilot/);assert.match(payload.text,/will reach out/);assert.match(payload.html,/Unsubscribe/);assert.match(payload.html,/https:\/\/smooky.example\/unsubscribe\/\?token=[a-f0-9]{64}/);assert.equal(env.db.prepare('SELECT email_status FROM enquiries').get().email_status,'sent');
});
test('deduplicates repeated enquiries but treats each product separately',async()=>{
 const env=await environment();let sends=0;env.send=async()=>{sends++;return Response.json({id:'ok'});};
 await handleEnquiry(request(),env);await handleEnquiry(request(),env);await handleEnquiry(request({product:'vedora'}),env);assert.equal(sends,2);assert.equal(env.db.prepare('SELECT count(*) AS n FROM enquiries').get().n,2);
});
test('keeps leads on provider rejection, reports test-mode limits, and permits retry',async()=>{
 const env=await environment();env.send=async()=>Response.json({message:'You can only send testing emails to your own email address'},{status:403});
 const result=await handleEnquiry(request(),env);assert.equal(result.status,202);const body=await result.json();assert.equal(body.saved,true);assert.equal(body.emailSent,false);assert.match(body.message,/test mode/);
 assert.equal((await handleEnquiry(request(),env)).status,429);env.db.prepare('UPDATE enquiries SET last_attempt=0').run();env.send=async()=>Response.json({id:'ok'});assert.equal((await handleEnquiry(request(),env)).status,200);
});
test('saves enquiries even when delivery is unconfigured',async()=>{
 const env=await environment();env.apiKey=undefined;const body=await(await handleEnquiry(request(),env)).json();assert.equal(body.saved,true);assert.equal(body.emailSent,false);assert.equal(env.db.prepare('SELECT count(*) AS n FROM enquiries').get().n,1);
});
test('withdrawal is idempotent, scoped to the product, and prevents future confirmation sends',async()=>{
 const env=await environment();await handleEnquiry(request(),env);await handleEnquiry(request({product:'vedora'}),env);const lead=env.db.prepare("SELECT * FROM enquiries WHERE product='farm-pilot'").get();
 for(let i=0;i<2;i++)assert.equal((await handleUnsubscribe(withdraw(lead.unsubscribe_token),env.db)).status,200);
 let sends=0;env.send=async()=>{sends++;return Response.json({id:'wrong'});};const result=await(await handleEnquiry(request(),env)).json();assert.equal(result.saved,false);assert.equal(sends,0);assert.equal(env.db.prepare("SELECT unsubscribed_at FROM enquiries WHERE product='vedora'").get().unsubscribed_at,null);
});
test('rejects unknown unsubscribe tokens without changing leads',async()=>{
 const env=await environment();await handleEnquiry(request(),env);assert.equal((await handleUnsubscribe(withdraw('bad'),env.db)).status,400);assert.equal((await handleUnsubscribe(withdraw('f'.repeat(64)),env.db)).status,404);assert.equal(env.db.prepare('SELECT unsubscribed_at FROM enquiries').get().unsubscribed_at,null);
});
test('rate limits submissions across both products',async()=>{
 const env=await environment();for(let i=0;i<12;i++)assert.equal((await handleEnquiry(request({email:`user${i}@example.com`}),env)).status,200);assert.equal((await handleEnquiry(request({email:'extra@example.com'}),env)).status,429);
});

test('independent endpoint rejects the other product',async()=>{const env=await environment();env.productOnly='farm-pilot';const other='vedora';assert.equal((await handleEnquiry(request({product:other}),env)).status,400);assert.equal(env.db.prepare('SELECT count(*) AS n FROM enquiries').get().n,0);});
