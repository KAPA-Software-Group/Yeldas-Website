// Publish the existing reviewed metadata in initial HTML. No page-copy or tracking changes.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { CONTENT } from '../src/constants/content.js';
const origin = 'https://www.anwarilaw.ca';
const businessData = '<script type="application/ld+json">{"@context":"https://schema.org","@type":"LegalService","@id":"https://www.anwarilaw.ca/en#firm","name":"Anwari Law","url":"https://www.anwarilaw.ca/en","telephone":"+16477049419","email":"contactus@anwarilaw.ca","address":{"@type":"PostalAddress","streetAddress":"151 Yonge Street, 11th Floor","addressLocality":"Toronto","addressRegion":"ON","postalCode":"M5C 2W7","addressCountry":"CA"}}</script>';
const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
if ((template.match(/<title>/g)||[]).length !== 1 || (template.match(/<meta name="description"/g)||[]).length !== 1 || /rel=["']canonical/.test(template)) throw Error('Unexpected built HTML template');
await mkdir(new URL('../dist/seo/', import.meta.url), {recursive:true});
for (const lang of ['en','ja']) {
  for (const [page,suffix] of [['home',''],['services','/services'],['about','/about'],['contact','/contact']]) {
    const meta = CONTENT[lang].META.pages[page];
    if (!meta?.title || !meta?.description) throw Error('Missing reviewed page metadata');
    const canonical = origin + '/' + lang + suffix;
    const links = '<link rel="canonical" href="'+canonical+'">\n' + ['en','ja','x-default'].map(code => '<link rel="alternate" hreflang="'+code+'" href="'+origin+'/'+(code==='x-default'?'en':code)+suffix+'">').join('\n');
    const html = template.replace(/<html lang="[^"]*">/, '<html lang="'+lang+'">')
      .replace(/<title>[\s\S]*?<\/title>/, () => '<title>'+escape(meta.title)+'</title>')
      .replace(/<meta name="description" content="[^"]*"\s*\/?>/, () => '<meta name="description" content="'+escape(meta.description)+'">')
      .replace('</head>', links+(page==='contact'?'\n'+businessData:'')+'\n</head>');
    await writeFile(new URL('../dist/seo/'+lang+'-'+page+'.html', import.meta.url), html);
  }
}
