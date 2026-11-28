import {randomBytes} from 'node:crypto';
import {openDatabase} from './database.mjs';
import {handleEnquiry,handleUnsubscribe} from './enquiries.mjs';

const localSalt=randomBytes(32).toString('hex');
const json=(data,status)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});

export function createApi({env=process.env,database,send=fetch}={}) {
  let connection;
  const getDatabase=()=>database|| (connection??=openDatabase(env).catch(error=>{connection=undefined;throw error;}));
  return async function handle(request,{ip='local'}={}) {
    const path=new URL(request.url).pathname.replace(/\/$/,'');
    if (!['/api/enquiries','/api/unsubscribe'].includes(path)) return json({message:'Not found.'},404);
    if (request.method!=='POST') return new Response(null,{status:405,headers:{Allow:'POST','Cache-Control':'no-store'}});
    try {
      const db=await getDatabase();
      if (path==='/api/unsubscribe') return await handleUnsubscribe(request,db);
      return await handleEnquiry(request,{
        db,send,ip,apiKey:env.RESEND_API_KEY,from:env.RESEND_FROM_EMAIL,
        contactEmail:env.CONTACT_EMAIL,publicBaseUrl:env.PUBLIC_BASE_URL,
        rateSalt:env.RATE_LIMIT_SALT||env.TURSO_AUTH_TOKEN||localSalt,
      });
    } catch {
      return json({saved:false,message:'Enquiries are temporarily unavailable. Please contact Smookyhub directly or try again later.'},503);
    }
  };
}

export function createNodeHandler(options={}) {
  const handle=createApi(options);
  const env=options.env||process.env;
  return async function nodeHandler(req,res) {
    try {
      const headers=new Headers();
      for (const [key,value] of Object.entries(req.headers)) {
        if (Array.isArray(value)) value.forEach(item=>headers.append(key,item));
        else if (value!==undefined) headers.set(key,value);
      }
      let body;
      if (!['GET','HEAD'].includes(req.method)) {
        if (req.body!==undefined) body=typeof req.body==='string'||Buffer.isBuffer(req.body)?req.body:JSON.stringify(req.body);
        else {
          const chunks=[];let size=0;
          for await (const chunk of req) {
            size+=Buffer.byteLength(chunk);
            if (size>8192) {res.writeHead(413,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({message:'Request too large.'}));return;}
            chunks.push(Buffer.from(chunk));
          }
          body=Buffer.concat(chunks);
        }
        if (Buffer.byteLength(body)>8192) {res.writeHead(413,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({message:'Request too large.'}));return;}
      }
      const protocol=env.VERCEL||req.socket.encrypted?'https':'http';
      const request=new Request(new URL(req.url,`${protocol}://${req.headers.host||'localhost'}`),{method:req.method,headers,body});
      const ip=env.VERCEL?(headers.get('x-vercel-forwarded-for')||'unknown').split(',')[0].trim():req.socket.remoteAddress;
      const response=await handle(request,{ip});
      res.writeHead(response.status,Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch {
      if (!res.headersSent) res.writeHead(400,{'Content-Type':'application/json','Cache-Control':'no-store'});
      res.end(JSON.stringify({message:'Could not process this request.'}));
    }
  };
}
