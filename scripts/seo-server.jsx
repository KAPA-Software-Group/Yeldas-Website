import React, {StrictMode} from 'react';
import {StaticRouter} from 'react-router-dom';
import {Analytics} from '@vercel/analytics/react';
import {renderToPipeableStream} from 'react-dom/server';
import {PassThrough} from 'node:stream';
import App from '../src/App.jsx';
export function render(url){
 const allowed=new Set(['en','ja'].flatMap(lang=>['','/services','/about','/contact'].map(suffix=>'/'+lang+suffix)));
 if(!allowed.has(url))return Promise.reject(Error('Unapproved static route'));
 return new Promise((resolve,reject)=>{
 const output=new PassThrough(),chunks=[];let errors=[];
 const timeout=setTimeout(()=>{abort();reject(Error('SSR deadline'))},15000);
 output.on('error',error=>{clearTimeout(timeout);reject(error)});
 output.on('data',chunk=>{chunks.push(chunk);if(chunks.reduce((n,c)=>n+c.length,0)>2097152){abort();clearTimeout(timeout);reject(Error('Body size budget exceeded'));}});output.on('end',()=>{clearTimeout(timeout);if(errors.length)reject(Error(errors.join('; ')));else resolve(Buffer.concat(chunks).toString('utf8'))});
 const {pipe,abort}=renderToPipeableStream(<StrictMode><StaticRouter location={url}><App/></StaticRouter><Analytics/></StrictMode>,{onAllReady(){pipe(output)},onError(e){errors.push(e.message)},onShellError(e){clearTimeout(timeout);reject(e)}});
});}
