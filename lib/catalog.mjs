export const letterColors = {
 rose: ['ชมพู', 'Pink', '#f4b8b6', '#ffdcce', '#fff4f0'],
 lavender: ['ม่วงลาเวนเดอร์', 'Lavender', '#c2abdd', '#e6d9f5', '#f6f0fc'],
 sky: ['ฟ้า', 'Sky blue', '#9cc4da', '#d0e9f5', '#eff8fc'],
 sage: ['เขียวเสจ', 'Sage', '#a9c5ae', '#d8e9da', '#f1f7ee'],
 cream: ['ครีม', 'Cream', '#e7c68f', '#f6e4bf', '#fffae9']
};
export const flowers={
 rose:['กุหลาบ','Roses'],tulip:['ทิวลิป','Tulips'],sunflower:['ทานตะวัน','Sunflowers'],
 daisy:['เดซี่','Daisies'],cherry:['ซากุระ','Cherry blossoms']
};
export const giftColors={
 crimson:['แดงทับทิม','Ruby red','#bb284c'],blush:['ชมพูกุหลาบ','Blush pink','#e4809c'],
 peach:['พีช','Peach','#ed966d'],ivory:['ขาวงาช้าง','Ivory','#f5e5cc'],
 lilac:['ม่วงไลแลค','Lilac','#ae7ac7'],blue:['ฟ้าคราม','Cornflower blue','#689bd0']
};
export const promptpayMinimum=1000;
export const minimumMessage='พร้อมเพย์รับยอดตั้งแต่ 10 บาท กรุณาเพิ่มของเสริมหรือเลือกเทมเพลตแบบชำระเงิน';
export const prices={letter:0,album:1900,story:2900,bouquet:1000,hearts:1000,second:1000};
export function priceOf(d){return prices[d.template]+d.addons.reduce((sum,k)=>sum+prices[k],0)}
export function songInfo(raw) {
 if(typeof raw!=='string'||raw.length>2048)return null;
 let url;
 try { url=new URL(raw); } catch { return null; }
 if(url.protocol!=='https:'||url.username||url.password||url.port)return null;
 const host=url.hostname;
 if(host==='open.spotify.com'){
   const match=url.pathname.match(/^\/(?:intl-[a-zA-Z-]+\/)?track\/([A-Za-z0-9]{22})\/?$/);
   if(match)return {provider:'Spotify',url:'https://open.spotify.com/track/'+match[1],embed:'https://open.spotify.com/embed/track/'+match[1]};
 }
 let id;
 if(host==='youtu.be')id=url.pathname.slice(1);
 if(['www.youtube.com','youtube.com','m.youtube.com','music.youtube.com'].includes(host)){
   id=url.pathname==='/watch'?url.searchParams.get('v'):url.pathname.match(/^\/(?:shorts|embed)\/([^/]+)$/)?.[1];
 }
 if(id&&/^[A-Za-z0-9_-]{11}$/.test(id))return {provider:'YouTube',url:'https://www.youtube.com/watch?v='+id,embed:'https://www.youtube-nocookie.com/embed/'+id};
 return null;
}
export function normalize(d){
 const text=(s,n)=>typeof s==='string' && s.trim().length>0 && s.length<=n;
 if(!d || !['letter','album','story'].includes(d.template)||!Array.isArray(d.addons)||new Set(d.addons).size!==d.addons.length||!d.addons.every(k=>['bouquet','hearts','second'].includes(k)))throw Error();
 if(!text(d.to,50)||!text(d.from,50)||!text(d.msg,450)||!text(d.audience,30))throw Error();
 if(d.addons.includes('second')&&!text(d.extra,450))throw Error();
 const length={letter:0,album:2,story:3}[d.template];
 if(!Array.isArray(d.slides)||d.slides.length!==length)throw Error();
 const slides=d.slides.map(s=>{
 if(!text(s.caption,180)||typeof s.photo!=='string'||s.photo.length>450000||!/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(s.photo))throw Error();
 if(s.frame!==undefined&&!Object.hasOwn(letterColors,s.frame))throw Error();
 return {caption:s.caption,photo:s.photo,...(s.frame?{frame:s.frame}:{})}
 });
 const options={};
 if(d.color!==undefined){
   if(typeof d.color!=='string'||!Object.hasOwn(letterColors,d.color))throw Error();
   options.color=d.color;
 }
 if(d.theme!==undefined){
   if(!Object.hasOwn(letterColors,d.theme))throw Error();
   options.theme=d.theme;
 }
 if(d.song){
   const song=songInfo(d.song);
   if(!song||priceOf(d)===0)throw Error();
   options.song=song.url;
 }
 if(d.flower && d.addons.includes('bouquet')){
   if(!Object.hasOwn(flowers,d.flower))throw Error();
   options.flower=d.flower;
 }
 for(const [field,active] of [['flowerColor',d.addons.includes('bouquet')],['roseColor',d.addons.includes('bouquet')&&(d.flower||'rose')==='rose'],['heartColor',d.addons.includes('hearts')]]){
   if(active && d[field]!==undefined){
     if(typeof d[field]!=='string'||!Object.hasOwn(giftColors,d[field]))throw Error();
     options[field]=d[field];
   }
 }
 return {...options,template:d.template,audience:d.audience,to:d.to,from:d.from,msg:d.msg,addons:d.addons,extra:d.addons.includes('second')?d.extra:'',lang:d.lang==='en'?'en':'th',slides}
}
