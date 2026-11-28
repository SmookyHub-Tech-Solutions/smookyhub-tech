import { randomBytes, createHash } from 'node:crypto';

export const products = {
  'farm-pilot': {name:'Farm Pilot', color:'#173f31'},
  vedora: {name:'Vedora', color:'#202636'},
};
export async function initializeDatabase(db) {
  await db.exec(`CREATE TABLE IF NOT EXISTS enquiries (
    id TEXT PRIMARY KEY, email TEXT NOT NULL, product TEXT NOT NULL,
    created_at INTEGER NOT NULL, last_attempt INTEGER NOT NULL DEFAULT 0,
    email_status TEXT NOT NULL DEFAULT 'pending', unsubscribe_token TEXT NOT NULL UNIQUE,
    unsubscribed_at INTEGER, UNIQUE(email, product)
  );
  CREATE TABLE IF NOT EXISTS request_limits (id TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL);`);
}
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const validEmail=email=>email.length<=254&&/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(email);
const escape=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function confirmationEmail(product, unsubscribeUrl) {
  const {name,color}=products[product];
  return {
    subject:`Congratulations — we’ve received your ${name} enquiry!`,
    text:`Congratulations! Your ${name} enquiry is in. Thank you for your interest in a system like ${name} for your business. Someone from Smookyhub Tech Solutions will reach out to you through this email address to discuss your needs and next steps. This confirms your enquiry; it does not create an account or grant access to a client’s software.\n\nSmookyhub Tech Solutions\nhttps://www.smooky.site\n\nUnsubscribe / withdraw this enquiry: ${unsubscribeUrl}`,
    html:`<div style="background:#f5f7f1;padding:36px 16px;font-family:Arial,sans-serif;color:#243428"><div style="background:#fff;border:1px solid #e0e5d9;border-radius:16px;padding:36px;max-width:520px;margin:auto"><p style="font-size:21px;font-weight:bold;margin:0">smookyhub.</p><p style="font-size:11px;letter-spacing:2px;color:#6d7965">TECH SOLUTIONS</p><span style="display:inline-block;background:${color};color:white;border-radius:20px;padding:7px 14px;margin-top:20px;font-size:13px">${name} · Enquiry received</span><h1 style="font-size:30px;line-height:1.2;margin-top:25px">Congratulations.<br>Your enquiry is in!</h1><p style="line-height:1.8;color:#65705f">Thank you for your interest in a system like <strong>${name}</strong> for your business.</p><p style="line-height:1.8;color:#65705f"><strong>Someone from Smookyhub Tech Solutions will reach out to you through this email address</strong> to discuss what you need and the next steps.</p><p style="line-height:1.8;color:#65705f">We’re looking forward to hearing about your business.</p><p style="margin-top:26px">Talk soon,<br><strong>The Smookyhub Tech Solutions team</strong></p><p><a style="color:#3d5736" href="https://www.smooky.site">www.smooky.site</a></p><hr style="border:0;border-top:1px solid #e0e5d9;margin:26px 0"><p style="font-size:12px;line-height:1.7;color:#6d7965">This confirms your enquiry. It does not create an account or grant access to a client’s software.</p><a href="${escape(unsubscribeUrl)}" style="display:inline-block;padding:10px 16px;border:1px solid #ccd5c4;border-radius:6px;color:#3d5736;text-decoration:none;font-size:13px">Unsubscribe / withdraw enquiry</a></div></div>`,
  };
}
export async function handleEnquiry(request,{db,apiKey,from='Smookyhub Tech Solutions <onboarding@resend.dev>',contactEmail='devkhaleell@gmail.com',publicBaseUrl,productOnly,send=fetch,ip='local',rateSalt='local-preview'}) {
  const origin=request.headers.get('origin');
  if(origin&&origin!==new URL(request.url).origin) return json({message:'Please submit the form from this website.'},403);
  if(!request.headers.get('content-type')?.includes('application/json')) return json({message:'Expected a JSON request.'},415);
  let data;
  try { const raw=await request.text(); if(raw.length>4096) return json({message:'Request too large.'},413);data=JSON.parse(raw); } catch {return json({message:'Please enter a valid email address.'},400);}
  if(!data||typeof data.email!=='string'||!Object.hasOwn(products,data.product||'')) return json({message:'Choose a product and enter a valid email address.'},400);
  if(productOnly&&data.product!==productOnly) return json({message:'This enquiry form is for a different product.'},400);
  const email=data.email.trim().toLowerCase();
  if(!validEmail(email)) return json({message:'Please enter a valid email address.'},400);
  if(data.website) return json({message:'We couldn’t accept this enquiry. Please try again.'},400);
  if(data.consent!==true) return json({message:'Please agree to being contacted about your enquiry.'},400);
  const now=Date.now();
  try {
    const limitId=createHash('sha256').update(`${rateSalt}:${ip}:${Math.floor(now/3600000)}`).digest('hex');
    const limit=await db.prepare('INSERT INTO request_limits(id,count,expires_at) VALUES(?,1,?) ON CONFLICT(id) DO UPDATE SET count=count+1 RETURNING count').get(limitId,now+3600000);
    if(limit.count>12) return json({message:'Too many attempts. Please try again in an hour.'},429);
    await db.prepare('DELETE FROM request_limits WHERE expires_at < ?').run(now);
    await db.prepare('INSERT INTO enquiries(id,email,product,created_at,unsubscribe_token) VALUES(?,?,?,?,?) ON CONFLICT(email,product) DO NOTHING').run(crypto.randomUUID(),email,data.product,now,randomBytes(32).toString('hex'));
    const lead=await db.prepare('SELECT * FROM enquiries WHERE email=? AND product=?').get(email,data.product);
    if(lead.unsubscribed_at!==null) return json({saved:false,message:'This enquiry has been withdrawn. Contact us through www.smooky.site if you’d like to start a new conversation.'});
    if(lead.email_status==='sent') return json({saved:true,emailSent:true,message:'Your enquiry is already with us. We’ll reach out through your email.'});
    if(!apiKey) return json({saved:true,emailSent:false,message:'Your enquiry is saved. Confirmation emails are temporarily unavailable; our team can still follow up.'},202);
    const claim=await db.prepare('UPDATE enquiries SET last_attempt=? WHERE id=? AND email_status != ? AND last_attempt < ? RETURNING id').get(now,lead.id,'sent',now-60000);
    if(!claim) return json({saved:true,emailSent:false,message:'Your enquiry is saved. Wait a minute before retrying the confirmation email.'},429);
    const unsubscribeUrl=new URL('/unsubscribe/',publicBaseUrl||request.url);unsubscribeUrl.searchParams.set('token',lead.unsubscribe_token);
    let response;
    try {
      response=await send('https://api.resend.com/emails',{
        method:'POST',headers:{Authorization:`Bearer ${apiKey}`,'Content-Type':'application/json','Idempotency-Key':`smooky-enquiry/${lead.id}`},
        body:JSON.stringify({from,to:[email],reply_to:contactEmail,...confirmationEmail(data.product,unsubscribeUrl.href)}),signal:AbortSignal.timeout(15000),
      });
    } catch {await db.prepare("UPDATE enquiries SET email_status='failed' WHERE id=?").run(lead.id);return json({saved:true,emailSent:false,message:'Your enquiry is saved, but we couldn’t confirm the email. You can retry in a minute.'},202);}
    if(!response.ok) {
      await db.prepare("UPDATE enquiries SET email_status='failed' WHERE id=?").run(lead.id);
      const error=await response.json().catch(()=>({}));
      const testOnly=response.status===403&&/testing emails|own email|resend\.dev/i.test(error.message||'');
      return json({saved:true,emailSent:false,message:testOnly?'Your enquiry is saved. Confirmation emails are in test mode and currently only reach the site owner’s Resend email.':'Your enquiry is saved, but the confirmation email couldn’t be sent. Please try again in a minute.'},202);
    }
    await db.prepare("UPDATE enquiries SET email_status='sent' WHERE id=?").run(lead.id);
    return json({saved:true,emailSent:true,message:'Congratulations — your enquiry is in! Check your inbox. Someone from Smookyhub will reach out to you by email.'});
  } catch {return json({message:'We couldn’t save your enquiry. Please try again.'},503);}
}
export async function handleUnsubscribe(request,db) {
  if(request.headers.get('origin')&&request.headers.get('origin')!==new URL(request.url).origin) return json({message:'Please use the unsubscribe page on this site.'},403);
  let token;try{const raw=await request.text();if(raw.length>1024)return json({message:'Invalid link.'},400);token=(request.headers.get('content-type')||'').includes('application/json')?JSON.parse(raw)?.token:new URLSearchParams(raw).get('token');}catch{return json({message:'Invalid link.'},400);}
  if(typeof token!=='string'||!/^[a-f0-9]{64}$/.test(token))return json({message:'Please use the private link in your confirmation email.'},400);
  try {
    const lead=await db.prepare('UPDATE enquiries SET unsubscribed_at=COALESCE(unsubscribed_at,?) WHERE unsubscribe_token=? RETURNING id').get(Date.now(),token);
    if(!lead)return json({message:'This link is invalid. Please use the link in your confirmation email.'},404);
    return json({unsubscribed:true,message:'You’re unsubscribed. Your enquiry has been withdrawn and won’t be included in the active follow-up list.'});
  }catch{return json({message:'We couldn’t update your preference. Please try again.'},503);}
}
