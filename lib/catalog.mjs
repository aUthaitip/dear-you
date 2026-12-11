export const prices={letter:0,album:4900,story:5900,bouquet:1900,hearts:1900,second:3900};
export function priceOf(d){return prices[d.template]+d.addons.reduce((sum,k)=>sum+prices[k],0)}
export function normalize(d){
 const text=(s,n)=>typeof s==='string' && s.trim().length>0 && s.length<=n;
 if(!d || !['letter','album','story'].includes(d.template)||!Array.isArray(d.addons)||new Set(d.addons).size!==d.addons.length||!d.addons.every(k=>['bouquet','hearts','second'].includes(k)))throw Error();
 if(!text(d.to,50)||!text(d.from,50)||!text(d.msg,450)||!text(d.audience,30))throw Error();
 if(d.addons.includes('second')&&!text(d.extra,450))throw Error();
 const length={letter:0,album:2,story:3}[d.template];
 if(!Array.isArray(d.slides)||d.slides.length!==length)throw Error();
 const slides=d.slides.map(s=>{
 if(!text(s.caption,180)||typeof s.photo!=='string'||s.photo.length>450000||!/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(s.photo))throw Error();
 return {caption:s.caption,photo:s.photo}
 });
 return {template:d.template,audience:d.audience,to:d.to,from:d.from,msg:d.msg,addons:d.addons,extra:d.addons.includes('second')?d.extra:'',lang:d.lang==='en'?'en':'th',slides}
}
