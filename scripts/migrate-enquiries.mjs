import {fileURLToPath} from 'node:url';
import {openDatabase} from '../server/database.mjs';
import {importLegacyEnquiries} from '../server/migrate.mjs';

// This migration always targets local storage, even if cloud credentials exist.
const db=await openDatabase({});
try {
  const sources=['farm-pilot','vedora'].map(product=>({product,path:fileURLToPath(new URL(`../.archive/product-sites/${product}/.data/enquiries.sqlite`,import.meta.url))}));
  const count=importLegacyEnquiries(db,sources);
  console.log(`Imported ${count} local enquiries. Original databases remain in the ignored archive.`);
} finally {db.close();}
