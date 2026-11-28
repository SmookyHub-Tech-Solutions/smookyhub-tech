import {mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {initializeDatabase} from './enquiries.mjs';

/** Keep the same SQL and enquiry rules for local SQLite and hosted libSQL. */
export function adaptRemoteClient(client) {
  return {
    exec: sql => client.executeMultiple(sql),
    prepare: sql => ({
      get: async (...args) => (await client.execute({sql,args})).rows[0],
      all: async (...args) => (await client.execute({sql,args})).rows,
      run: (...args) => client.execute({sql,args}),
    }),
    close: () => client.close(),
  };
}

export async function openDatabase(env=process.env) {
  let db;
  if (env.TURSO_DATABASE_URL) {
    if (!/^(libsql|https):\/\//.test(env.TURSO_DATABASE_URL)) throw new Error('Use a hosted libSQL database URL.');
    const {createClient}=await import('@libsql/client/web');
    db=adaptRemoteClient(createClient({url:env.TURSO_DATABASE_URL,authToken:env.TURSO_AUTH_TOKEN}));
  } else {
    // Never acknowledge a saved enquiry using ephemeral serverless storage.
    if (env.VERCEL) throw new Error('Configure TURSO_DATABASE_URL and TURSO_AUTH_TOKEN before accepting enquiries on Vercel.');
    const {DatabaseSync}=await import('node:sqlite');
    const path=env.SMOOKY_DATABASE_PATH||fileURLToPath(new URL('../.data/enquiries.sqlite',import.meta.url));
    mkdirSync(dirname(path),{recursive:true,mode:0o700});
    db=new DatabaseSync(path);
  }
  try {await initializeDatabase(db);return db;} catch(error) {db.close();throw error;}
}
