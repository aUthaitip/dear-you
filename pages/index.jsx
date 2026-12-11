import Head from 'next/head';
import { useEffect } from 'react';
import { prices, letterColors, flowers, giftColors } from '../lib/catalog.mjs';
import { templates } from '../lib/templates';

const homeUrl = 'https://dearyougift.pages.dev/';
const title = 'Dear You | สร้างจดหมายออนไลน์ฟรีและของขวัญดิจิทัล';
const description = 'เขียนจดหมายออนไลน์ฟรีถึงแฟน เพื่อน หรือครอบครัว เพิ่มช่อดอกไม้ อัลบั้มรูป หรือไดอารี แล้วส่งลิงก์ให้คนพิเศษเปิดบนมือถือได้ทั้งภาษาไทยและอังกฤษ';

export default function Home() {
  useEffect(() => {
    import('../lib/gift-editor').then(({ startEditor }) => startEditor());
  }, []);
  return <>
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={homeUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Dear You" />
      <meta property="og:locale" content="th_TH" />
      <meta property="og:url" content={homeUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={homeUrl + 'dear-you-preview.png'} />
      <meta property="og:image:alt" content="Dear You — ซองจดหมายติดหัวใจ" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="referrer" content="no-referrer" />
    </Head>
<header>
<b>♡ Dear You</b>
<span>
<span data-i18n="ถึงเธอ">ถึงเธอ</span>
</span>
<div id="language" role="group" aria-label="ภาษา / Language">
<button type="button" lang="th" aria-label="ไทย (TH)" aria-pressed="true" data-lang="th">TH</button>
<span aria-hidden="true">/</span>
<button type="button" lang="en" aria-label="English (EN)" aria-pressed="false" data-lang="en">EN</button>
</div>
</header>
<main className="layout">
<aside>
<div className="stage">
<div className="envelope">
</div>
<article className="paper" hidden>
</article>
</div>
<div className="tools">
<button id="open">
<span data-i18n="ลองเปิดของขวัญ">ลองเปิดของขวัญ</span>
</button>
</div>
</aside>
<section id="editor">
<h1>
<span data-i18n="วันนี้อยากบอกอะไร">วันนี้อยากบอกอะไร</span>
<br />
<span data-i18n="กับใครสักคน?">กับใครสักคน?</span>
</h1>
<p className="business" data-i18n="Dear You ให้คุณสร้างจดหมายดิจิทัลฟรี หรือเลือกอัลบั้มภาพและไดอารีส่วนตัวแบบจ่ายครั้งเดียว แล้วส่งลิงก์ให้คนพิเศษ">Dear You ให้คุณสร้างจดหมายดิจิทัลฟรี หรือเลือกอัลบั้มภาพและไดอารีส่วนตัวแบบจ่ายครั้งเดียว แล้วส่งลิงก์ให้คนพิเศษ</p>
<form>
<fieldset>
<legend>
<span data-i18n="เลือกแบบของขวัญ">เลือกแบบของขวัญ</span>
</legend>
<div className="templates" id="templates">{Object.entries(templates).map(([key,[icon,name]])=>
<label className="choice" key={key}>
<input type="radio" name="type" value={key} defaultChecked={key==="letter"} />
<b>{icon}</b>
<strong>{name}</strong>
<small>{prices[key] ? prices[key]/100+" บาท" : "ฟรี"}</small>
</label>)}</div>
</fieldset>
<fieldset>
<legend>
<span data-i18n="ผู้รับและข้อความ">ผู้รับและข้อความ</span>
</legend>
<label>
<span data-i18n="อยากส่งให้">อยากส่งให้</span>
<select id="audience" className="entry">
</select>
</label>
<div className="pair">
<label>
<span data-i18n="ถึง">ถึง</span>
<input id="to" className="entry" required maxLength="50" />
</label>
<label>
<span data-i18n="จาก">จาก</span>
<input id="from" className="entry" required maxLength="50" placeholder="ชื่อของคุณ" />
</label>
</div>
<label>
<span data-i18n="ข้อความ">ข้อความ</span>
<textarea className="entry" id="msg" maxLength="450" required rows="3">
</textarea>
</label>
</fieldset>
{[["letterColor","สีจดหมาย"],["themeColor","สีธีม"]].map(([name,title])=><fieldset key={name} className="letter-palette">
<legend><span data-i18n={title}>{title}</span></legend>
<div className="color-choices">{Object.entries(letterColors).map(([color,[label,,swatch]])=>(
  <label key={color}><input name={name} type="radio" value={color} defaultChecked={color==='rose'} />
    <i aria-hidden="true" style={{backgroundColor:swatch}} /><span data-i18n={label}>{label}</span>
  </label>
))}</div>
</fieldset>)}
<fieldset id="media" hidden>
<legend>
<span data-i18n="เล่าเรื่องด้วยภาพ">เล่าเรื่องด้วยภาพ</span>
</legend>
<div id="slots">
</div>
</fieldset>
<fieldset className="extras">
<legend>
<span data-i18n="เลือกของเสริม">เลือกของเสริม</span>
</legend>
<div id="addons">
</div>
<label hidden id="flowerLabel"><span data-i18n="ดอกไม้ในช่อ">ดอกไม้ในช่อ</span><select id="flower" className="entry">
{Object.entries(flowers).map(([id,[label]])=><option key={id} value={id} data-i18n={label}>{label}</option>)}</select></label>
{[['flowerColor','สีดอกไม้'],['heartColor','สีหัวใจลอย']].map(([name,title])=><fieldset key={name} hidden id={name+'Label'}>
<legend data-i18n={title}>{title}</legend>
<div className="color-choices">{Object.entries(giftColors).map(([value,[label,,color]])=><label key={value}>
<input type="radio" name={name} value={value} defaultChecked={value==='crimson'}/><i aria-hidden="true" style={{backgroundColor:color}}/><span data-i18n={label}>{label}</span>
</label>)}</div></fieldset>)}
<label hidden id="songLabel"><span data-i18n="ฝากเพลงให้ฟัง · รวมในของขวัญแบบชำระเงิน">ฝากเพลงให้ฟัง · รวมในของขวัญแบบชำระเงิน</span><input type="url" id="song" className="entry" placeholder="Spotify / YouTube URL" maxLength="2048" /></label>
<label id="extraLabel" hidden>
<span data-i18n="ข้อความลับ">ข้อความลับ</span>
<textarea id="extra" className="entry" maxLength="450">
</textarea>
</label>
</fieldset>
<div className="total">
<b>
<span data-i18n="ยอดรวม">ยอดรวม</span>
</b>
<output id="total">
</output>
</div>
<button className="primary cta" id="submit">
</button>
<p className="hint" id="hint">
</p>
</form>
<div id="result" hidden>
<label>
<span data-i18n="ลิงก์สำหรับผู้รับ">ลิงก์สำหรับผู้รับ</span>
<textarea id="url" className="entry" rows="3" readOnly />
</label>
<button id="copy">
<span data-i18n="คัดลอกข้อความพร้อมลิงก์">คัดลอกข้อความพร้อมลิงก์</span>
</button>
</div>
<p role="status" id="status" className="feedback">
</p>
</section>
</main>
  </>;
}
