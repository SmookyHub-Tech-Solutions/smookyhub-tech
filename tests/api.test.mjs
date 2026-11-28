import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {createClient} from '@libsql/client';
import {createApi,createNodeHandler} from '../server/api.mjs';
import {adaptRemoteClient,openDatabase} from '../server/database.mjs';
import {initializeDatabase} from '../server/enquiries.mjs';
import {Readable} from 'node:stream';

const request=(path,body,method='POST')=>new Request(`https://smooky.example${path}`,{
  method,headers:{'Content-Type':'application/json',Origin:'https://smooky.example'},
  body:method==='POST'?JSON.stringify(body):undefined,
});

for(const storage of ['sqlite','libsql']) {
  test(`${storage}: shared API saves both products and withdraws only the selected enquiry`,async t=>{
    const db=storage==='sqlite'?new DatabaseSync(':memory:'):adaptRemoteClient(createClient({url:':memory:'}));
    t.after(()=>db.close());await initializeDatabase(db);
    let sends=0;
    const api=createApi({database:db,env:{RESEND_API_KEY:'test-key',PUBLIC_BASE_URL:'https://www.smooky.site'},send:async (_url,options)=>{
      sends++;const email=JSON.parse(options.body);
      assert.match(email.text,/https:\/\/www.smooky.site\/unsubscribe\/\?token=[a-f0-9]{64}/);
      return Response.json({id:'test-email'});
    }});
    const enquiry={email:'both@example.com',consent:true};
    for(const product of ['farm-pilot','vedora']) {
      const result=await api(request('/api/enquiries',{...enquiry,product}));
      assert.equal(result.status,200);assert.equal((await result.json()).emailSent,true);
    }
    assert.equal(sends,2);
    const farm=await db.prepare('SELECT * FROM enquiries WHERE product=?').get('farm-pilot');
    const result=await api(request('/api/unsubscribe',{token:farm.unsubscribe_token}));assert.equal(result.status,200);
    assert.notEqual((await db.prepare('SELECT * FROM enquiries WHERE product=?').get('farm-pilot')).unsubscribed_at,null);
    assert.equal((await db.prepare('SELECT * FROM enquiries WHERE product=?').get('vedora')).unsubscribed_at,null);
    const repeated=await api(request('/api/enquiries',{...enquiry,product:'vedora'}));
    assert.equal((await repeated.json()).emailSent,true);assert.equal(sends,2);
  });
}

test('Vercel without durable storage rejects enquiries without claiming they were saved',async()=>{
  const api=createApi({env:{VERCEL:'1'}});
  const result=await api(request('/api/enquiries',{email:'user@example.com',product:'vedora',consent:true}));
  assert.equal(result.status,503);assert.equal((await result.json()).saved,false);
  await assert.rejects(openDatabase({VERCEL:'1',TURSO_DATABASE_URL:'file:/tmp/unsafe.sqlite'}),/hosted/);
  assert.equal((await api(request('/api/enquiries',undefined,'GET'))).status,405);
  assert.equal((await api(request('/api/missing',{}))).status,404);
});

test('Node function bridge accepts parsed Vercel bodies and rejects oversized requests',async t=>{
  const db=new DatabaseSync(':memory:');t.after(()=>db.close());await initializeDatabase(db);
  const handler=createNodeHandler({database:db,env:{VERCEL:'1'}});
  async function invoke(body){
    const req=Readable.from([]);
    Object.assign(req,{body,method:'POST',url:'/api/enquiries',headers:{host:'smooky.example',origin:'https://smooky.example','content-type':'application/json','x-vercel-forwarded-for':'192.0.2.1'},socket:{}});
    let status,payload;
    await handler(req,{writeHead(code){status=code;},end(data){payload=JSON.parse(data.toString());}});
    return {status,payload};
  }
  const valid=await invoke({email:'user@example.com',product:'vedora',consent:true});
  assert.equal(valid.status,202);assert.equal(valid.payload.saved,true);assert.equal(valid.payload.emailSent,false);
  assert.equal((await invoke('x'.repeat(8193))).status,413);
});
