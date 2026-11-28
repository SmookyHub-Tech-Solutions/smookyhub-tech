import {openDatabase} from '../server/database.mjs';

const product=process.argv[2];
if(product&&!['farm-pilot','vedora'].includes(product)) throw new Error('Choose farm-pilot or vedora, or omit the product to list both.');
const db=await openDatabase();
try {
  const sql=`SELECT email, product, email_status AS confirmation, datetime(created_at/1000,'unixepoch') AS received_utc FROM enquiries WHERE unsubscribed_at IS NULL${product?' AND product=?':''} ORDER BY created_at DESC`;
  console.table(await db.prepare(sql).all(...(product?[product]:[])));
} finally {db.close();}
