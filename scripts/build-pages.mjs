import {readFile,writeFile,mkdir} from 'node:fs/promises';
const root=new URL('../dist/',import.meta.url);
const template=await readFile(new URL('index.html',root),'utf8');
const pages={
  services:['Services','Business websites, custom software, integrations and support from Smookyhub Tech Solutions.'],
  work:['Our work','Explore Farm Pilot and Vedora, licensed software created for Siddiqa Farms and Jay Group.'],
  about:['About the studio','Meet the people and approach behind Smookyhub Tech Solutions.'],
  process:['Our process','From the first conversation to a thoughtful software handover.'],
  contact:['Start a conversation','Talk to Smookyhub about your next website or software project.'],
  'work/farm-pilot':['Farm Pilot — the case study','A poultry operations workspace for Siddiqa Farms, built in a 50–50 partnership with Thriving Tech Solutions.'],
  'work/vedora':['Vedora — the case study','A point-of-sale and operations application created by Smookyhub and licensed to Jay Group.'],
  privacy:['Privacy policy','How Smookyhub Tech Solutions handles enquiries, personal information and privacy requests.'],
  terms:['Terms of use','Terms for using the Smookyhub Tech Solutions portfolio and starting a project enquiry.'],
  cookies:['Cookie information','How the Smookyhub website uses local storage for appearance preferences.'],
  accessibility:['Accessibility','Accessibility features and feedback options for the Smookyhub website.'],
  unsubscribe:['Your enquiry preference','Manage your product enquiry follow-up preference.'],
  'projects/farm-pilot':['Farm Pilot','Explore the Farm Pilot product page.'],
  'projects/vedora':['Vedora','Explore the Vedora product page.'],
};
for(const [path,[title,description]] of Object.entries(pages)){
  const directory=new URL(path+'/',root);await mkdir(directory,{recursive:true});
  let html=template.replace(/<title>.*?<\/title>/,`<title>${title} — Smookyhub Tech Solutions</title>`).replace(/<meta name="description" content="[^"]*"\s*\/>/,`<meta name="description" content="${description}" />`);
  if(path==='unsubscribe')html=html.replace('</head>','<meta name="robots" content="noindex,nofollow" /><meta name="referrer" content="no-referrer" /></head>');
  await writeFile(new URL('index.html',directory),html);
}
await writeFile(new URL('404.html',root),template.replace(/<title>.*?<\/title>/,'<title>Page not found — Smookyhub Tech Solutions</title>'));
console.log('Built Smookyhub, Farm Pilot, Vedora, case study and information pages.');
