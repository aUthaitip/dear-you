import {promptpayMinimum, minimumMessage, prices,priceOf,normalize} from '../../lib/catalog.mjs';
import {randomUUID,randomBytes} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';

const db=new DatabaseSync(process.env.DB_PATH || 'orders.sqlite');
db.exec("PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY, payload TEXT NOT NULL, session TEXT, public_id TEXT UNIQUE, paid INTEGER DEFAULT 0)");
db.exec('CREATE TABLE IF NOT EXISTS letters(id TEXT PRIMARY KEY, payload TEXT NOT NULL)');
const order=id=>db.prepare('SELECT * FROM orders WHERE id=?').get(id);
const base=new URL(process.env.PUBLIC_URL || 'http://localhost:3000').origin;
const key=process.env.STRIPE_SECRET_KEY;
const enabled=Boolean(key && (!key.startsWith('sk_live_') || (base.startsWith('https:') && process.env.ENABLE_LIVE_PAYMENTS==='yes')));
const reply=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(body))};
async function stripe(path,body,id){
 const headers={Authorization:'Bearer '+key};
 if(body){headers['Content-Type']='application/x-www-form-urlencoded';headers['Idempotency-Key']=id}
 const r=await fetch('https://api.stripe.com/v1/checkout/sessions'+path,{method:body?'POST':'GET',headers,body,signal:AbortSignal.timeout(10000)});
 if(!r.ok)throw Error('provider');
 return r.json();
}
function verified(session,row){
 return session.id===row.session && session.client_reference_id===row.id && session.payment_status==='paid' && session.currency==='thb' && session.amount_total===JSON.parse(row.payload).amount;
}
export const config={api:{bodyParser:false}};
export default async function handler(req,res){
 try{
 const u=new URL(req.url,base);
 if(req.method==='GET' && u.pathname==='/api/config')return reply(res,200,{enabled,prices});
 if(req.method==='POST' && u.pathname==='/api/letter'){
   if(req.headers.origin!==base)return reply(res,403,{});
   const chunks=[];let bytes=0;
   for await(const part of req){bytes+=part.length;if(bytes>8192)return reply(res,413,{});chunks.push(part)}
   let card;
   try{card=normalize(JSON.parse(Buffer.concat(chunks)));if(priceOf(card)!==0)throw Error()}catch{return reply(res,400,{})}
   const id=randomBytes(12).toString('base64url');
   db.prepare('INSERT INTO letters(id,payload) VALUES (?,?)').run(id,JSON.stringify(card));
   return reply(res,201,{id})
 }
 if(req.method==='POST' && u.pathname==='/api/checkout'){
 if(!enabled)return reply(res,503,{error:'ร้านยังไม่ได้เปิดรับชำระเงิน'});
 if(req.headers.origin!==base)return reply(res,403,{});
 const chunks=[];let length=0;
 for await(const part of req){length+=part.length;if(length>1500000)return reply(res,413,{});chunks.push(part)}
 let d;try{d=JSON.parse(Buffer.concat(chunks).toString())}catch{return reply(res,400,{})}
 if(!d||typeof d.id!=='string'||!/^[a-f0-9-]{36}$/.test(d.id))return reply(res,400,{});
 let card;try{card=normalize(d)}catch{return reply(res,400,{error:'กรุณาตรวจสอบรูปและข้อความให้ครบ'})}
 const amount=priceOf(card);
 if(!amount)return reply(res,400,{error:'จดหมายฟรีสร้างได้ทันที'});
 if(amount<promptpayMinimum)return reply(res,400,{error:minimumMessage});
 const payload=JSON.stringify({...card,amount});
 db.prepare('INSERT OR IGNORE INTO orders (id,payload,public_id) VALUES (?,?,?)').run(d.id,payload,randomUUID());
 const row=order(d.id);
 if(row.payload!==payload)return reply(res,409,{error:'สร้างรายการใหม่หลังแก้ไขการ์ด'});
 const params=new URLSearchParams({mode:'payment',locale:card.lang,client_reference_id:d.id,success_url:base+'/?lang='+card.lang+'&order='+d.id,cancel_url:base+'/?cancel=1&lang='+card.lang,'line_items[0][price_data][currency]':'thb','line_items[0][price_data][unit_amount]':String(amount),'line_items[0][price_data][product_data][name]':card.lang==='en'?'Dear You · Digital gift':'Dear You · ของขวัญดิจิทัล','line_items[0][quantity]':'1'});
 const session=row.session?await stripe('/'+row.session):await stripe('',params,d.id);
 db.prepare('UPDATE orders SET session=? WHERE id=?').run(session.id,d.id);
 if(session.status==='expired')return reply(res,410,{error:'รายการหมดอายุ กรุณาสร้างรายการใหม่'});
 return reply(res,200,{url:session.url || base+'/?order='+d.id})
 }
 if(req.method==='GET' && u.pathname.startsWith('/api/order/')){
 const row=order(u.pathname.split('/').pop());if(!row?.session)return reply(res,404,{});
 if(!row.paid){
 const session=await stripe('/'+row.session);
 if(!verified(session,row))return reply(res,200,{state:session.status==='expired'?'expired':'pending'});
 db.prepare('UPDATE orders SET paid=1 WHERE id=?').run(row.id)
 }
 return reply(res,200,{state:'paid',link:base+'/?card='+row.public_id})
 }
 if(req.method==='GET' && u.pathname.startsWith('/api/card/')){
 const id=u.pathname.split('/').pop();
 const row=db.prepare('SELECT payload FROM letters WHERE id=? UNION ALL SELECT payload FROM orders WHERE paid=1 AND public_id=?').get(id,id);
 return reply(res,row?200:404,row?JSON.parse(row.payload):{})
 }
 reply(res,404,{})
 }catch{reply(res,502,{error:'ติดต่อระบบชำระเงินไม่สำเร็จ กรุณาลองอีกครั้ง'})}
}
