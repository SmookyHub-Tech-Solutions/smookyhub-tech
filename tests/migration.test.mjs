import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {initializeDatabase} from '../server/enquiries.mjs';
import {importLegacyEnquiries} from '../server/migrate.mjs';

test('migration preserves private tokens and withdrawn state and is repeatable',async t=>{
  const directory=mkdtempSync(join(tmpdir(),'smooky-migration-'));
  t.after(()=>rmSync(directory,{recursive:true,force:true}));
  const destination=new DatabaseSync(':memory:');t.after(()=>destination.close());await initializeDatabase(destination);
  const sources=[];
  for(const [index,product] of ['farm-pilot','vedora'].entries()) {
    const path=join(directory,`${product}.sqlite`);const source=new DatabaseSync(path);await initializeDatabase(source);
    source.prepare('INSERT INTO enquiries(id,email,product,created_at,last_attempt,email_status,unsubscribe_token,unsubscribed_at) VALUES(?,?,?,?,?,?,?,?)').run(product,'same@example.com',product,100,200,'sent',String(index).repeat(64),index===0?300:null);
    source.close();sources.push({path,product});
  }
  assert.equal(importLegacyEnquiries(destination,sources),2);
  assert.equal(importLegacyEnquiries(destination,sources),0);
  assert.equal(destination.prepare("SELECT unsubscribe_token FROM enquiries WHERE product='vedora'").get().unsubscribe_token,'1'.repeat(64));
  assert.equal(destination.prepare("SELECT unsubscribed_at FROM enquiries WHERE product='farm-pilot'").get().unsubscribed_at,300);
  destination.prepare("UPDATE enquiries SET unsubscribe_token=? WHERE product='vedora'").run('f'.repeat(64));
  assert.throws(()=>importLegacyEnquiries(destination,sources),/Conflicting enquiry/);
  assert.equal(destination.prepare('SELECT count(*) AS count FROM enquiries').get().count,2);
});
