import {readFile,writeFile} from 'node:fs/promises';
import {render} from '../.seo-server/seo-server.js';
const results=[];
for(const lang of ['en','ja'])for(const [page,suffix]of [['home',''],['services','/services'],['about','/about'],['contact','/contact']]){
 const url='/'+lang+suffix;
 try{
  const body=await render(url);
  if((body.match(/<h1\b/g)||[]).length!==1||!body.includes('id="main"')||body.includes('id="anwari-analytics-panel"')||/<script\b/i.test(body))throw Error('Unexpected static body');
  if(page==='contact'&&!/<fieldset[^>]*disabled/.test(body))throw Error('Form must stay disabled before hydration');
  const file=new URL('../dist/seo/'+lang+'-'+page+'.html',import.meta.url);let html=await readFile(file,'utf8');
  if(!html.includes('<div id="root"></div>'))throw Error('Root template mismatch');
  html=html.replace('<div id="root"></div>',()=>'<div id="root" data-prerendered="true">'+body+'</div>');await writeFile(file,html);
  results.push({path:url,state:'rendered',bytes:Buffer.byteLength(body),headings:(body.match(/<h1\b/g)||[]).length,has_main:body.includes('id="main"'),consent_panel_snapshotted:body.includes('id="anwari-analytics-panel"')});
 }catch(e){results.push({path:url,state:'held',error:e.message});}
}
await writeFile(new URL('../seo-body-results.json',import.meta.url),JSON.stringify(results,null,2));console.log(JSON.stringify(results));
if(results.some(x=>x.state==='held'))process.exitCode=1;
