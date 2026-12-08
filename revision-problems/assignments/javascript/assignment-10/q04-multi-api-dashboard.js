// Fetch all three collections from this question's own JSON Server database.
"use strict";
const base='http://localhost:3004';
const resources=['users','orders','products'];
Promise.all(resources.map(async resource=>{const response=await fetch(base+'/'+resource);if(!response.ok)throw new Error(resource+' request failed: '+response.status);const data=await response.json();return[resource,data.length];})).then(results=>{for(const[resource,count]of results){const el=document.querySelector('#'+resource+'-total');el.className='value';el.textContent=count;}}).catch(error=>{document.querySelector('#warning').textContent='Some data could not be loaded. '+error.message;for(const resource of resources){const el=document.querySelector('#'+resource+'-total');if(el.classList.contains('skeleton')){el.className='value';el.textContent='Unavailable';}}});
