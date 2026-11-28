import {DatabaseSync} from 'node:sqlite';
import {existsSync} from 'node:fs';

/** Import once without changing IDs, delivery state, or private withdrawal tokens. */
export function importLegacyEnquiries(db,sources) {
  const columns=['id','email','product','created_at','last_attempt','email_status','unsubscribe_token','unsubscribed_at'];
  const insert=db.prepare(`INSERT INTO enquiries (${columns.join(',')}) VALUES (${columns.map(()=>'?').join(',')})`);
  let imported=0;
  db.exec('BEGIN IMMEDIATE');
  try {
    for (const {path,product} of sources) {
      if (!existsSync(path)) continue;
      const source=new DatabaseSync(path,{readOnly:true});
      try {
        for (const row of source.prepare('SELECT * FROM enquiries').all()) {
          if(row.product!==product) throw new Error('Unexpected product in a legacy database.');
          const existing=db.prepare('SELECT * FROM enquiries WHERE email=? AND product=?').get(row.email,row.product);
          if(existing) {
            if(columns.some(column=>existing[column]!==row[column])) throw new Error('Conflicting enquiry found; original databases have been retained.');
            continue;
          }
          insert.run(...columns.map(column=>row[column]));
          imported++;
        }
      } finally {source.close();}
    }
    db.exec('COMMIT');
    return imported;
  } catch(error) {db.exec('ROLLBACK');throw error;}
}
