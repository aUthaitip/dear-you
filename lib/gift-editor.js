import { templates as types } from './templates';
import { promptpayMinimum, minimumMessage, prices, songInfo, letterColors, flowers, giftColors } from './catalog.mjs';

let started = false;
export function startEditor(){
if(started)return;
started=true;
const $=s=>document.querySelector(s), by=id=>document.getElementById(id);
const local=location.protocol==='file:',query=new URLSearchParams(location.search);
const words={
 [minimumMessage]:"PromptPay requires at least 10 THB. Add another extra or select a paid template.",
 'เพลงที่ฝากไว้':'A song for you','เปิดเครื่องเล่น':'Open player','ปิดเครื่องเล่น':'Close player',
 "สีจดหมาย":"Letter color",
 'สีธีม':'Theme color','สีกรอบรูป':'Photo frame color','ขาว':'White',
 'สีดอกไม้':'Flower color','สีหัวใจลอย':'Floating heart color','แตะซองเพื่อเปิดช่อดอกไม้':'Tap to unwrap your bouquet',
 ...Object.fromEntries([...Object.values(flowers),...Object.values(giftColors)].map(([th,en])=>[th,en])),
 ...Object.fromEntries(Object.values(letterColors).map(([th,en])=>[th,en])),
 "คัดลอกข้อความพร้อมลิงก์":"Copy invitation and link",
 "ลองเปิดจดหมายสิ 💌":"Open your letter 💌",
 "ดอกไม้ในช่อ":"Flowers in your bouquet",
 "กุหลาบ":"Roses","ทิวลิป":"Tulips","ทานตะวัน":"Sunflowers",
 "แตะเพื่อแกะริบบิ้น 🎀":"Untie the ribbon 🎀",
 "ช่อนี้สำหรับ":"A bouquet for ",
 "ฝากเพลงให้ฟัง · รวมในของขวัญแบบชำระเงิน":"Add a song · included with any paid gift",
 "เปิดเพลงที่ฝากไว้ ♫":"Listen to your song ♫",
 "ฟังบน ":"Listen on ",
 "วางลิงก์เพลงจาก Spotify หรือวิดีโอจาก YouTube":"Paste a Spotify track or YouTube video link",

 "Dear You ให้คุณสร้างจดหมายดิจิทัลฟรี หรือเลือกอัลบั้มภาพและไดอารีส่วนตัวแบบจ่ายครั้งเดียว แล้วส่งลิงก์ให้คนพิเศษ": "Create a free digital letter or choose a photo album or personal diary for a one-time payment, then share a link with someone special.",
 "ถึงเธอ": "For you",
 "วันนี้อยากบอกอะไร": "What would you like",
 "กับใครสักคน?": "to tell someone?",
 "เลือกแบบของขวัญ": "Choose a gift",
 "ผู้รับและข้อความ": "Recipient and message",
 "อยากส่งให้": "Who is it for?",
 "ถึง": "To",
 "จาก": "From",
 "ข้อความ": "Your message",
 "เล่าเรื่องด้วยภาพ": "Tell your story in photos",
 "เลือกของเสริม": "Choose extras",
 "ข้อความลับ": "Secret message",
 "ยอดรวม": "Total",
 "ลิงก์สำหรับผู้รับ": "Recipient link",
 "คัดลอกลิงก์": "Copy link",
 "ชื่อของคุณ": "Your name",
 "จดหมาย": "Letter",
 "อัลบั้มคู่ภาพ": "Photo pair",
 "ไดอารี 3 ตอน": "Three-part diary",
 "💐 ช่อดอกไม้": "💐 Bouquet",
 "♡ หัวใจลอย": "♡ Floating hearts",
 "✉ จดหมายลับฉบับที่สอง": "✉ Second secret letter",
 "แฟน": "Partner",
 "เพื่อน": "Friend",
 "แม่": "Mum",
 "คนที่ชอบ": "Crush",
 "คนอื่น ๆ": "Someone else",
 "คนโปรด": "My favourite person",
 "ดีใจที่มีเธออยู่ในวันธรรมดาของเรา": "You make my ordinary days feel special.",
 "เพื่อนรัก": "My dear friend",
 "ขอบใจที่คอยอยู่ข้างกัน มีเรื่องสนุกอีกเยอะที่อยากทำด้วยกันนะ": "Thanks for being there. There’s still so much I want us to do together.",
 "ขอบคุณสำหรับทุกมื้ออร่อยและทุกครั้งที่แม่คอยฟัง รักแม่นะ": "Thank you for every meal and for always listening. Love you, Mum.",
 "เธอ": "You",
 "ทุกครั้งที่ได้คุยกัน เราจะยิ้มกว้างขึ้นอีกนิด": "Every time we talk, my smile gets a little bigger.",
 "คนพิเศษ": "Someone special",
 "มีเรื่องหนึ่งที่อยากบอกคุณมานานแล้ว": "There’s something I’ve wanted to tell you for a while.",
 "ความทรงจำในภาพแรก": "Your first photo memory",
 "ความทรงจำในภาพที่สอง": "Your second photo memory",
 "จุดเริ่มต้น": "How it began",
 "ช่วงเวลาที่จำได้": "A moment to remember",
 "สิ่งที่อยากบอกวันนี้": "What I want to say today",
 "เขียนคำบรรยายภาพ": "Write a caption",
 "รูปที่เลือก": "Selected photo",
 "อ่านรูปไม่ได้ ลองเลือกรูป JPG หรือ PNG": "Couldn’t read this photo. Try a JPG or PNG.",
 "ฟรี": "Free",
 "ปิดของขวัญ": "Close gift",
 "เปิดของขวัญ ♡": "Open your gift ♡",
 "ลองเปิดของขวัญ": "Preview gift",
 "ข้อความของคุณ": "Your message",
 "ภาพความทรงจำ": "A photo memory",
 "รูปของคุณ": "Your photo",
 "ก่อนหน้า": "Previous",
 "ถัดไป": "Next",
 "คนที่คิดถึงคุณ": "Someone thinking of you",
 "เปิดจดหมายลับ": "Open secret letter",
 "ข้อความลับของคุณ": "Your secret message",
 "บันทึกจดหมายฟรี": "Save free letter",
 "สร้างลิงก์ฟรี": "Create free link",
 "ลองเปิดตัวอย่างได้ · ร้านยังไม่เปิดรับชำระเงินจริง": "Preview your gift here. Payments aren’t available yet.",
 "ส่งไฟล์ HTML ที่บันทึกให้ผู้รับเปิดในเบราว์เซอร์": "Send the saved HTML file to your recipient to open in a browser.",
 "ใครที่มีลิงก์เปิดอ่านของขวัญนี้ได้": "Anyone with the link can open this gift.",
 "คัดลอกลิงก์แล้ว ♡": "Link copied ♡",
 "เลือกลิงก์แล้ว กดคัดลอกได้เลย": "Link selected. Copy it to share.",
 "เปิดรายการไม่ได้ กรุณาลองใหม่": "Couldn’t open this item. Please try again.",
 "กรุณาใส่ชื่อ ข้อความ และรูปตามช่องของแบบที่เลือกให้ครบ": "Fill in the names, messages and photos for this template.",
 "บันทึกจดหมายแล้ว": "Letter saved.",
 "เปิดของขวัญไม่ได้ กรุณาตรวจสอบลิงก์": "Couldn’t open this gift. Please check the link.",
 "สถานะการชำระเงิน": "Payment status",
 "จ่ายสำเร็จ ส่งลิงก์นี้ให้คนพิเศษได้เลย": "Payment confirmed. Your gift link is ready to share.",
 "รายการหมดอายุ": "Order expired.",
 "กำลังรอยืนยันยอด…": "Waiting for payment confirmation…",
 "ตรวจสอบยอดไม่ได้ กรุณารีเฟรชเพื่อลองอีกครั้ง": "Couldn’t verify the payment. Refresh to try again.",
 "ยกเลิกการชำระแล้ว แก้ไขของขวัญต่อได้": "Payment cancelled. You can keep editing your gift.",
 "ร้านยังไม่ได้เปิดรับชำระเงิน": "Payments aren’t available yet.",
 "กรุณาตรวจสอบรูปและข้อความให้ครบ": "Check that your photos and messages are complete.",
 "จดหมายฟรีสร้างได้ทันที": "You can create a free letter now.",
 "สร้างรายการใหม่หลังแก้ไขการ์ด": "Create a new order after editing your gift.",
 "รายการหมดอายุ กรุณาสร้างรายการใหม่": "This order has expired. Please start a new order.",
 "ติดต่อระบบชำระเงินไม่สำเร็จ กรุณาลองอีกครั้ง": "Couldn’t reach the payment service. Please try again.",
 " บาท": " THB",
 "ถึง ": "To ",
 "จาก ": "From ",
 "ชำระ ": "Pay ",
 "ตอนที่ ": "Part ",
 "0 บาท": "0 THB"
};
let lang='th';
const t=key=>lang==='en'?(words[key]??key):key;
const additions={bouquet:'💐 ช่อดอกไม้',hearts:'♡ หัวใจลอย',second:'✉ จดหมายลับฉบับที่สอง'};
const audiences={'แฟน':['คนโปรด','ดีใจที่มีเธออยู่ในวันธรรมดาของเรา'],'เพื่อน':['เพื่อนรัก','ขอบใจที่คอยอยู่ข้างกัน มีเรื่องสนุกอีกเยอะที่อยากทำด้วยกันนะ'],'แม่':['แม่','ขอบคุณสำหรับทุกมื้ออร่อยและทุกครั้งที่แม่คอยฟัง รักแม่นะ'],'คนที่ชอบ':['เธอ','ทุกครั้งที่ได้คุยกัน เราจะยิ้มกว้างขึ้นอีกนิด'],'คนอื่น ๆ':['คนพิเศษ','มีเรื่องหนึ่งที่อยากบอกคุณมานานแล้ว']};
const captions={album:['ความทรงจำในภาพแรก','ความทรงจำในภาพที่สอง'],story:['จุดเริ่มต้น','ช่วงเวลาที่จำได้','สิ่งที่อยากบอกวันนี้']};
const baht=n=>n?(n/100)+t(' บาท'):t('ฟรี');
const textEl=(tag,str,cls)=>{const el=document.createElement(tag);el.textContent=str;if(cls)el.className=cls;return el};
let type='letter',photos={},reader=null,opened=false,chapter=0,enabled=false,busy=false,previous='แฟน',pendingUploads=0;
function setup(){
 for(const [k,name] of Object.entries(additions)){const l=textEl('label',''),c=document.createElement('input');c.type='checkbox';c.name='addon';c.value=k;l.append(c,textEl('span',name),textEl('strong','+'+baht(prices[k])));by('addons').append(l)}
 for(const k of Object.keys(audiences))by('audience').add(new Option(t(k),k));
 [by('to').value,by('msg').value]=audiences[previous].map(t);
}
function rows(){return photos[type]??=Array.from({length:types[type][2]},()=>({photo:'',caption:''}))}
async function photo(file){
 const img=await createImageBitmap(file);try{const ratio=Math.min(1,900/Math.max(img.width,img.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);for(const q of [.8,.6,.4,.25]){const src=canvas.toDataURL('image/jpeg',q);if(src.length<=450000)return src}throw Error()}finally{img.close()}
}
function slots(){
 by('slots').replaceChildren();by('media').hidden=type==='letter';
 rows().forEach((row,i)=>{const box=textEl('div','','slot'),label=textEl('label',t(captions[type][i])),f=document.createElement('input'),cap=document.createElement('textarea'),thumb=document.createElement('img');
 f.type='file';f.accept='image/*';f.className=cap.className='entry';cap.maxLength=180;cap.value=row.caption;cap.required=true;cap.placeholder=t('เขียนคำบรรยายภาพ');cap.setAttribute('aria-label',t(captions[type][i]));thumb.alt=t('รูปที่เลือก');thumb.hidden=!row.photo;if(row.photo)thumb.src=row.photo;
 f.onchange=async()=>{const file=f.files[0];if(!file)return;pendingUploads++;f.disabled=true;refresh();try{row.photo=await photo(file);thumb.src=row.photo;thumb.hidden=false}catch{status('อ่านรูปไม่ได้ ลองเลือกรูป JPG หรือ PNG')}finally{pendingUploads--;f.disabled=false;refresh()}};
 const frameLabel=textEl('label',t('สีกรอบรูป')+' '+(i+1));
 const select=document.createElement('select');select.className='entry';
 select.add(new Option(t('ขาว'),''));
 for(const [key,[name]] of Object.entries(letterColors))select.add(new Option(t(name),key));
 select.value=row.frame||'';
 select.oninput=()=>{if(select.value)row.frame=select.value;else delete row.frame};
 frameLabel.append(select);
 cap.oninput=()=>{row.caption=cap.value};label.append(f);box.append(label,thumb,cap,frameLabel);by('slots').append(box)})
}
function draft(){return {flowerColor:$('[name=flowerColor]:checked').value,heartColor:$('[name=heartColor]:checked').value,theme:$('[name=themeColor]:checked').value,color:$('[name=letterColor]:checked').value,song:!by('song').disabled?by('song').value.trim():'',flower:by('flower').value,template:type,audience:by('audience').value,to:by('to').value.trim(),from:by('from').value.trim(),msg:by('msg').value.trim(),extra:by('extra').value.trim(),addons:[...document.querySelectorAll('[name=addon]:checked')].map(c=>c.value),lang,slides:rows()}}
function cost(d){return prices[d.template]+d.addons.reduce((s,k)=>s+prices[k],0)}
let notice=''; function status(s){notice=s;by('status').textContent=t(s)}


let unwrapped=false;
function bouquet(d){
 const box=textEl('div','','flower-gift');
 const kind=Object.hasOwn(flowers,d.flower)?d.flower:'rose';
 const color=giftColors[d.flowerColor||d.roseColor];
 const natural={rose:'#bb284c',tulip:'#e786ac',sunflower:'#e7b22f',daisy:'#fff5dd',cherry:'#f4aeca'};
 box.style.setProperty('--petal',color?.[2]||natural[kind]);
 if(!unwrapped){
   const button=textEl('button','','wrapped-bouquet');
   button.type='button';
   const sleeve=textEl('span','🎀','bouquet-packet');sleeve.setAttribute('aria-hidden','true');
   button.append(sleeve,textEl('span',t('แตะซองเพื่อเปิดช่อดอกไม้')));
   button.onclick=()=>{unwrapped=true;const next=bouquet(d);box.replaceWith(next);next.focus({preventScroll:true})};
   box.append(button);
 }else{
   box.tabIndex=-1;
   const stage=textEl('div','','bouquet-reveal');
   stage.setAttribute('role','img');
   stage.setAttribute('aria-label',t(flowers[kind][0])+(color?' · '+t(color[0]):''));
   const petalCount={rose:5,tulip:3,sunflower:15,daisy:11,cherry:5}[kind];
   for(const [i,angle] of [-43,42,-27,27,-12,13,0].entries()){
     const stem=textEl('span','','gift-stem');stem.setAttribute('aria-hidden','true');
     stem.style.setProperty('--angle',angle+'deg');
     stem.style.setProperty('--length',(118+(i%3)*16)+'px');
     stem.style.setProperty('--delay',(i*45)+'ms');
     const bloom=textEl('span','','gift-bloom '+kind);
     for(let j=0;j<petalCount;j++){
       const petal=textEl('i','',kind==='rose'?'rose-petal':'flower-petal');
       petal.style.setProperty('--turn',(j*360/petalCount)+'deg');
       bloom.append(petal);
     }
     stem.append(bloom);stage.append(stem);
   }
   stage.append(textEl('span','🎀','bouquet-wrap'));
   for(let i=0;i<20;i++){
     const petal=textEl('i','','petal-burst');petal.setAttribute('aria-hidden','true');
     const angle=Math.PI*2*i/20;
     petal.style.setProperty('--dx',Math.round(Math.cos(angle)*(68+20*(i%3)))+'px');
     petal.style.setProperty('--dy',Math.round(Math.sin(angle)*66-45)+'px');
     petal.style.setProperty('--spin',(i*29)+'deg');
     stage.append(petal);
   }
   box.append(stage,textEl('strong',t('ช่อนี้สำหรับ')+d.to));
 }
 return box;
}
const songDetails=new Map();
function loadSongDetails(song){
 if(songDetails.has(song.url))return songDetails.get(song.url);
 const endpoint=new URL(song.provider==='Spotify'?'https://open.spotify.com/oembed':'https://www.youtube.com/oembed');
 endpoint.searchParams.set('url',song.url);
 const request=fetch(endpoint,{signal:AbortSignal.timeout(7000)}).then(async response=>{
   if(!response.ok)throw Error();
   return response.json();
 }).catch(()=>{songDetails.delete(song.url);return null});
 songDetails.set(song.url,request);
 return request;
}
function songPlayer(song){
 const box=textEl('section','','gift-song');
 const heading=textEl('div',t('เพลงที่ฝากไว้'),'song-heading');
 const layout=textEl('div','','song-layout'),art=textEl('div','','record-art');
 art.setAttribute('aria-hidden','true');
 const sleeve=textEl('div','♫','record-sleeve');
 art.append(sleeve);
 const info=textEl('div','','song-info'),title=textEl('strong',song.provider,'song-title');
 const credit=textEl('small','','song-credit');
 const details=loadSongDetails(song);
 details.then(data=>{
   if(!data)return;
   title.textContent=data.title||song.provider;
   credit.textContent=data.author_name||'';
   if(data.thumbnail_url?.startsWith('https://')){
     const cover=document.createElement('img');
     cover.alt='';cover.onload=()=>sleeve.replaceChildren(cover);cover.src=data.thumbnail_url;
   }
 });
 const actions=textEl('div','','song-actions');
 const play=textEl('button',t('เปิดเครื่องเล่น'),'song-play');
 play.type='button';play.setAttribute('aria-expanded','false');
 const playerSlot=textEl('div','','song-player-slot');playerSlot.hidden=true;
 play.onclick=()=>{
   const open=playerSlot.hidden;
   playerSlot.hidden=!open;
   play.setAttribute('aria-expanded',String(open));
   play.textContent=t(open?'ปิดเครื่องเล่น':'เปิดเครื่องเล่น');
   if(!open){playerSlot.replaceChildren();return}
   const player=document.createElement('iframe');
   player.title=title.textContent+' · '+song.provider;
   player.src=song.embed+(song.provider==='YouTube'?'?autoplay=1':'');
   player.height=song.provider==='Spotify'?'152':'240';
   player.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';
   player.referrerPolicy='strict-origin-when-cross-origin';
   playerSlot.append(player);
 };
 const link=textEl('a',song.provider+' ↗');link.setAttribute('aria-label',t('ฟังบน ')+song.provider);
 link.href=song.url;link.target='_blank';link.rel='noopener noreferrer';
 actions.append(play,link);info.append(title,credit,actions);layout.append(art,info);
 box.append(heading,layout,playerSlot);return box;
}
function render(){
 const d=reader||draft(),paper=$('.paper'),env=$('.envelope');paper.replaceChildren();env.textContent=t('ถึง ')+(d.to||t('คนพิเศษ'));env.hidden=opened;paper.hidden=!opened;
 const [, , bodyColor, flapColor, paperColor]=letterColors[d.color]||letterColors.rose;
 const stage=$('.stage');
 stage.style.backgroundColor=letterColors[d.theme]?.[3]||'';
 stage.style.setProperty('--envelope-color',bodyColor);
 stage.style.setProperty('--flap-color',flapColor);
 stage.style.setProperty('--paper-color',d.color?paperColor:'#fffdf9');
 by('open').textContent=opened?t('ปิดของขวัญ'):reader?t('เปิดของขวัญ ♡'):t('ลองเปิดของขวัญ');
 document.querySelectorAll('.heart').forEach(el=>el.remove());
 if(!opened)return;
 if(d.addons.includes('hearts'))for(let i=0;i<10;i++){const h=textEl('span','♥','heart');h.setAttribute('aria-hidden','true');h.style.color=giftColors[d.heartColor||'crimson']?.[2]||'#bb284c';h.style.textShadow='0 0 2px #8b5367';h.style.left=(2+i*10)+'%';h.style.animationDelay=(-i*.7)+'s';$('.stage').append(h)}
 if(d.addons.includes('bouquet'))paper.append(bouquet(d));
 paper.append(textEl('h2',t('ถึง ')+(d.to||t('คนพิเศษ'))),textEl('p',d.msg||t('ข้อความของคุณ')));
 if(d.slides.length){const gallery=textEl('div','','gallery '+d.template);chapter=Math.min(chapter,d.slides.length-1);const selected=d.template==='album'?d.slides:[d.slides[chapter]];
 for(const slide of selected){const figure=textEl('figure','','snap');figure.style.backgroundColor=letterColors[slide.frame]?.[3]||'';if(slide.photo){const img=document.createElement('img');img.src=slide.photo;img.alt=slide.caption||t('ภาพความทรงจำ');figure.append(img)}else figure.append(textEl('span',t('รูปของคุณ'),'placeholder'));figure.append(textEl('figcaption',slide.caption));gallery.append(figure)}paper.append(gallery);
 if(d.template==='story'){const nav=textEl('div','','tools');for(const [name,delta] of [[t('ก่อนหน้า'),-1],[t('ถัดไป'),1]]){const b=textEl('button',name);b.disabled=!d.slides[chapter+delta];b.onclick=()=>{chapter+=delta;render()};nav.append(b)}paper.append(textEl('small',t('ตอนที่ ')+(chapter+1)+' / '+d.slides.length),nav)}}
 paper.append(textEl('p',t('จาก ')+(d.from||t('คนที่คิดถึงคุณ')),'signature'));
 const song=songInfo(d.song);if(song)paper.append(songPlayer(song));
 if(d.addons.includes('second')){const b=textEl('button',t('เปิดจดหมายลับ'));b.onclick=()=>b.replaceWith(textEl('p',d.extra||t('ข้อความลับของคุณ')));paper.append(b)}
}
function refresh(){const d=draft(),price=cost(d),belowMinimum=price>0&&price<promptpayMinimum;by('songLabel').hidden=!price;by('song').disabled=!price;by('flowerLabel').hidden=!d.addons.includes('bouquet');by('flowerColorLabel').hidden=by('flowerLabel').hidden;by('heartColorLabel').hidden=!d.addons.includes('hearts');by('extraLabel').hidden=!d.addons.includes('second');by('extra').required=!by('extraLabel').hidden;by('total').textContent=price?baht(price):t('0 บาท');by('submit').disabled=busy||belowMinimum||pendingUploads>0||(price>0&&!enabled);by('submit').textContent=price?t('ชำระ ')+baht(price):local?t('บันทึกจดหมายฟรี'):t('สร้างลิงก์ฟรี');by('hint').textContent=belowMinimum?t(minimumMessage):price&&!enabled?t('ลองเปิดตัวอย่างได้ · ร้านยังไม่เปิดรับชำระเงินจริง'):local?t('ส่งไฟล์ HTML ที่บันทึกให้ผู้รับเปิดในเบราว์เซอร์'):t('ใครที่มีลิงก์เปิดอ่านของขวัญนี้ได้');render()}
function showReader(d){reader=d;if(d.lang==='en'||d.lang==='th')lang=d.lang;translatePage();opened=false;chapter=0;by('editor').hidden=true;$('main').classList.add('solo');by('open').hidden=false;render()}
by('open').onclick=()=>{opened=!opened;unwrapped=false;chapter=0;render()};
$('form').oninput=e=>{
 if(e.target.name==='type'){type=e.target.value;chapter=0;slots()}
 if(e.target.id==='audience'){const next=e.target.value;for(const [i,k] of ['to','msg'].entries()){if((!edited.has(k)&&by(k).value===t(audiences[previous][i]))||!by(k).value){by(k).value=t(audiences[next][i]);edited.delete(k)}}previous=next}
 by('result').hidden=true;status('');refresh()
};
let shareUrl='';
function showLink(url){shareUrl=url;by('url').value=t('ลองเปิดจดหมายสิ 💌')+'\n'+url;by('result').hidden=false}
by('copy').onclick=async()=>{try{await navigator.clipboard.writeText(by('url').value);status('คัดลอกลิงก์แล้ว ♡')}catch{by('url').select();status('เลือกลิงก์แล้ว กดคัดลอกได้เลย')}};
async function api(path,opts){const r=await fetch((process.env.NEXT_PUBLIC_API_ORIGIN||process.env.NEXT_PUBLIC_BASE_PATH||'')+path,opts),d=await r.json();if(!r.ok)throw Error(d.error||t('เปิดรายการไม่ได้ กรุณาลองใหม่'));return d}
function saveFree(d){const doc=document.documentElement.cloneNode(true);doc.querySelector('#slots').replaceChildren();doc.querySelector('.paper').replaceChildren();doc.querySelector('#gift-data').textContent=JSON.stringify(d).replaceAll('<','\\u003c');const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['<!doctype html>'+doc.outerHTML],{type:'text/html;charset=utf-8'}));link.download='dear-you.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)}
$('form').onsubmit=async e=>{
 e.preventDefault();const d=draft();if(busy)return;
 if(!d.to||!d.from||!d.msg||d.addons.includes('second')&&!d.extra||d.slides.some(s=>!s.photo||!s.caption.trim())){status('กรุณาใส่ชื่อ ข้อความ และรูปตามช่องของแบบที่เลือกให้ครบ');return}
 if(cost(d)&&d.song&&!songInfo(d.song)){status('วางลิงก์เพลงจาก Spotify หรือวิดีโอจาก YouTube');by('song').focus();return}
 if(!cost(d)){
 const clean={...d,extra:''};
 if(local){saveFree(clean);status('บันทึกจดหมายแล้ว');return}
 busy=true;refresh();
 try {
   const {id}=await api('/api/letter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(clean)});
   const link=new URL(location.pathname,location.origin);
   link.searchParams.set('card',id);
   showLink(link.href);
 } catch(err){status(err.message)} finally{busy=false;refresh()}
 return}
 if(cost(d)<promptpayMinimum){status(minimumMessage);return}
 if(!enabled)return;busy=true;refresh();
 try{const prev=JSON.parse(sessionStorage.getItem('gift-order')||'null');const id=prev&&JSON.stringify(prev.d)===JSON.stringify(d)?prev.id:crypto.randomUUID();sessionStorage.setItem('gift-order',JSON.stringify({d,id}));const data=await api('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...d,id})});location.assign(data.url)}catch(err){status(err.message);if(err.message.includes('หมดอายุ'))sessionStorage.removeItem('gift-order')}finally{busy=false;refresh()}
};
function legacy(d){return d.template?d:{...d,template:'letter',addons:d.extra?['second']:[],slides:[]}}
function translatePage(){
 document.documentElement.lang=lang;
 document.title=lang==='en'?'Dear You | Free online letters and digital gifts':'Dear You | สร้างจดหมายออนไลน์ฟรีและของขวัญดิจิทัล';
 for(const button of by('language').querySelectorAll('button'))button.setAttribute('aria-pressed',String(button.dataset.lang===lang));
 document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
 by('from').placeholder=t('ชื่อของคุณ');
 document.querySelectorAll('[name=type]').forEach(r=>{const label=r.parentElement;label.querySelector('strong').textContent=t(types[r.value][1]);label.querySelector('small').textContent=baht(prices[r.value])});
 document.querySelectorAll('[name=addon]').forEach(c=>{c.nextElementSibling.textContent=t(additions[c.value]);c.parentElement.querySelector('strong').textContent='+'+baht(prices[c.value])});
 for(const o of by('audience').options)o.text=t(o.value);
 if(shareUrl)by('url').value=t('ลองเปิดจดหมายสิ 💌')+'\n'+shareUrl;
 if(query.has('order'))$('h1').textContent=t('สถานะการชำระเงิน');
 status(notice)
}
const edited=new Set();
for(const id of ['to','msg'])by(id).addEventListener('input',()=>edited.add(id));
by('language').onclick=e=>{
 const next=e.target.closest('button')?.dataset.lang;
 if(!next||next===lang)return;
 const old=lang;lang=next;
 try{localStorage.setItem('gift-ui-language',lang)}catch{}
 translatePage();
 if(reader){render();return}
 if(query.has('order'))return;
 if(query.has('card')){$('.envelope').textContent=t('เปิดของขวัญไม่ได้ กรุณาตรวจสอบลิงก์');return}
 for(const [i,id] of ['to','msg'].entries()){
 const key=audiences[previous][i],before=old==='en'?words[key]:key;
 if(!edited.has(id)&&by(id).value===before)by(id).value=t(key)
 }
 by('result').hidden=true;slots();refresh()
};
async function init(){
 try{lang=localStorage.getItem('gift-ui-language')==='en'?'en':'th'}catch{}
 if(['th','en'].includes(query.get('lang')))lang=query.get('lang');translatePage();

 const hash=new URLSearchParams(location.hash.slice(1));
 if(query.has('card')){by('editor').hidden=true;by('open').hidden=true;try{showReader(legacy(await api('/api/card/'+encodeURIComponent(query.get('card')))))}catch{$('.envelope').textContent=t('เปิดของขวัญไม่ได้ กรุณาตรวจสอบลิงก์')}return}
 if(hash.get('to')&&hash.get('msg')&&hash.get('from')){showReader(legacy({lang:hash.get('lang'),to:hash.get('to'),from:hash.get('from'),msg:hash.get('msg')}));return}
 if(query.has('order')){$('form').hidden=true;by('open').hidden=true;$('h1').textContent=t('สถานะการชำระเงิน');const check=async()=>{try{const data=await api('/api/order/'+encodeURIComponent(query.get('order')));if(data.state==='paid'){showLink(data.link);status('จ่ายสำเร็จ ส่งลิงก์นี้ให้คนพิเศษได้เลย');return}if(data.state==='expired'){status('รายการหมดอายุ');return}status('กำลังรอยืนยันยอด…');setTimeout(check,3500)}catch{status('ตรวจสอบยอดไม่ได้ กรุณารีเฟรชเพื่อลองอีกครั้ง')}};await check();return}
 setup();translatePage();slots();refresh();
 if(!local && (process.env.NEXT_PUBLIC_API_ORIGIN || process.env.NEXT_PUBLIC_STATIC_SITE!=='1')){try{const cfg=await api('/api/config');enabled=cfg.enabled}catch{}}
 if(query.has('cancel')){try{const {d}=JSON.parse(sessionStorage.getItem('gift-order'));type=d.template;document.querySelector('[name=type][value='+type+']').checked=true;for(const c of document.querySelectorAll('[name=addon]'))c.checked=d.addons.includes(c.value);for(const k of ['audience','to','from','msg','extra'])by(k).value=d[k];for(const radio of document.querySelectorAll('[name=letterColor]'))radio.checked=radio.value===(d.color||'rose');for(const radio of document.querySelectorAll('[name=themeColor]'))radio.checked=radio.value===(d.theme||'rose');by('song').value=d.song||'';by('flower').value=d.flower||'rose';for(const name of ['heartColor','flowerColor'])for(const radio of document.getElementsByName(name))radio.checked=radio.value===(d[name]||(name==='flowerColor'&&d.roseColor)||'crimson');previous=d.audience;photos[type]=d.slides;slots();status('ยกเลิกการชำระแล้ว แก้ไขของขวัญต่อได้')}catch{}}
 refresh()
}
init();

}
