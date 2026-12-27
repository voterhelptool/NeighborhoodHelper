/* Makes the plain listing pages in /en /es /so /hmn, plus sitemap.xml. Run: node build-pages.js */
const fs=require('fs'),vm=require('vm'),D=__dirname+'/',U='https://neighborhoodhelper.pages.dev';
const c={window:{}};vm.createContext(c);const rd=f=>fs.readFileSync(D+f,'utf8');
['translations.js','data-stpaul.js','data-minneapolis.js','data-suburbs.js'].forEach(f=>vm.runInContext(rd(f),c));
const h=rd('index.html');vm.runInContext(h.slice(h.indexOf('var STRINGS'),h.indexOf('var curLang')),c);
let t=h.indexOf('var TILES');vm.runInContext(h.slice(t,h.indexOf('/* ====',t)),c);
const {STRINGS,TILES,tr}=vm.runInContext('({STRINGS,TILES,tr:translateText})',c);const R=vm.runInContext('Object.assign({},SP_R,MPLS_R,SUBURB_R)',c);
const L=['en','es','so','hmn'],NM={en:'English',es:'Español',so:'Soomaali',hmn:'Hmoob'};
const SL={food:'food',housing:'housing',health:'health-care',money:'bills-and-money',legal:'legal-help',kids:'kids-and-child-care',work:'jobs',immig:'immigration',sa:'sexual-violence-support',reentry:'reentry',elder:'seniors-and-veterans'};
const TT={en:{food:'Free Food Shelves and Meals',housing:'Rent Help, Shelter and Housing Help',health:'Free and Low-Cost Clinics, Dental and Mental Health Care',money:'Help With Bills, Energy and Food Benefits',legal:'Free Legal Help',kids:'Help for Kids, Teens and Child Care',work:'Free Job Help and Training',immig:'Immigration Legal Help',sa:'Sexual Violence and Domestic Violence Support',reentry:'Reentry Help After Jail or Prison',elder:'Help for Seniors and Veterans'},
es:{food:'Despensas de alimentos y comidas gratis',housing:'Ayuda con la renta, refugio y vivienda',health:'Clínicas gratis y de bajo costo, dentista y salud mental',money:'Ayuda con facturas, energía y beneficios',legal:'Ayuda legal gratuita',kids:'Ayuda para niños, jóvenes y cuidado infantil',work:'Ayuda gratuita para encontrar trabajo',immig:'Ayuda legal de inmigración',sa:'Apoyo por violencia sexual y doméstica',reentry:'Ayuda después de la cárcel o prisión',elder:'Ayuda para personas mayores y veteranos'}};
const W={en:{all:'All free help in Saint Paul and Minneapolis',go:'Find help near me',near:'Twin Cities and statewide',sub:'Suburbs',in:'in Saint Paul and Minneapolis',d:'phone numbers, addresses and hours. No account needed.'},
es:{all:'Toda la ayuda gratuita en Saint Paul y Minneapolis',go:'Buscar ayuda cerca de mí',near:'Twin Cities y todo el estado',sub:'Suburbios',in:'en Saint Paul y Minneapolis',d:'teléfonos, direcciones y horarios. No necesita cuenta.'},
so:{all:'Gargaar bilaash ah: Saint Paul iyo Minneapolis',go:'Raadi gargaar ii dhow',near:'Twin Cities iyo gobolka oo dhan',sub:'Agagaarka magaalooyinka',in:'- Saint Paul, Minneapolis',d:'taleefanno, cinwaanno iyo saacado. Akoon looma baahna.'},
hmn:{all:'Kev pab dawb hauv Saint Paul thiab Minneapolis',go:'Nrhiav kev pab ze kuv',near:'Twin Cities thiab thoob lub xeev',sub:'Cov nroog ib puag ncig',in:'- Saint Paul, Minneapolis',d:'xov tooj, chaw nyob thiab sij hawm. Tsis tas muaj account.'}};
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const alt=p=>L.map(l=>`<link rel="alternate" hreflang="${l}" href="${U}/${l}/${p}">`).join('\n')+`\n<link rel="alternate" hreflang="x-default" href="${U}/${p?'en/'+p:''}">`;
const page=(l,p,ti,ds,body)=>`<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${e(ti)} | Neighborhood Helper</title>
<meta name="description" content="${e(ds)}">
<link rel="canonical" href="${U}/${l}/${p}">
${alt(p)}
<meta property="og:type" content="website">
<meta property="og:title" content="${e(ti)}">
<meta property="og:description" content="${e(ds)}">
<meta property="og:url" content="${U}/${l}/${p}">
<meta property="og:image" content="${U}/icon-512.png">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'none'; object-src 'none'; base-uri 'self'">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#0d2137">
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header class="hdr"><div class="hdr-in"><a class="logo" href="/">Neighborhood Helper<span>${e(STRINGS[l].tag)}</span></a>
<nav class="langs" aria-label="Language">${L.map(x=>`<a class="lb${x===l?' on':''}" lang="${x}" hreflang="${x}" href="/${x}/${p}" aria-label="${NM[x]}"${x===l?' aria-current="true"':''}>${x.toUpperCase()}</a>`).join('')}</nav></div></header>
<main class="pg">
${body}
</main>
<footer class="ftr"><p>Neighborhood Helper, <a href="https://northstarhr.pages.dev" rel="noopener noreferrer">North Star Human Rights</a><br>${e(STRINGS[l].footerMain)}<br><a href="mailto:northstarhumanrights@protonmail.com?subject=Neighborhood%20Helper">${e(STRINGS[l].footerLink)}</a></p></footer>
</body>
</html>
`;
const card=(r,l)=>{const S=STRINGS[l];return `<article class="rc${r.urg?' urg':''}">
<h3 class="rname">${e(r.name)}</h3>
<p class="rtag">${e(l==='en'?r.tagline:r['tagline_'+l]||r.tagline)}</p>
${r.phone?`<p class="rrow"><a class="rphone" href="tel:${r.phone.replace(/[^0-9+]/g,'')}">${e(r.phone)}</a></p>\n`:''}${r.addr?`<p class="rrow">${e(tr(r.addr,l))}</p>\n`:''}${r.hrs?`<p class="rrow">${e(tr(r.hrs,l))}</p>\n`:''}${r.url?`<a class="rlink" href="${e(r.url)}" rel="noopener noreferrer" aria-label="${e(S.visit+', '+r.name)}">${e(S.visit)}</a>\n`:''}</article>`};
const area=r=>{const d=r.d,s=d.some(x=>x.startsWith('sub_')),m=d.some(x=>x.startsWith('mpls_'));return d.includes('all')||(s&&m)?'near':s?'sub':m?'m':'sp'};
const urls=[''];const today=new Date().toISOString().slice(0,10);
for(const l of L){const S=STRINGS[l],w=W[l];const T=id=>(TT[l]&&TT[l][id])||S[TILES.find(x=>x.id===id).labelKey];
 const go=`<p><a class="go" href="/">${e(w.go)}</a></p>`;
 fs.mkdirSync(D+l,{recursive:true});
 fs.writeFileSync(D+l+'/index.html',page(l,'',w.all,`${w.all}: ${w.d}`,`<div class="box"><h1>${e(w.all)}</h1><p>${e(S.resSub2)}</p>${go}</div>\n<ul class="topics">\n${Object.keys(SL).map(id=>`<li class="rc"><a href="/${l}/${SL[id]}/">${e(T(id))}</a></li>`).join('\n')}\n</ul>`));
 for(const id in SL){const ks=[...new Set([].concat(...Object.values(TILES.find(x=>x.id===id).res)))].filter(k=>R[k]);const p=SL[id]+'/';
  const g={sp:[],m:[],sub:[],near:[]};ks.forEach(k=>g[area(R[k])].push(k));
  const names={sp:'Saint Paul',m:'Minneapolis',sub:w.sub,near:w.near},ord=id==='sa'||id==='immig'?['near','sp','m','sub']:['sp','m','sub','near'];
  const ti=T(id)+' '+w.in;fs.mkdirSync(D+l+'/'+SL[id],{recursive:true});
  fs.writeFileSync(D+l+'/'+p+'index.html',page(l,p,ti,`${T(id)}: ${w.d}`,`<div class="box"><h1>${e(ti)}</h1><p>${e(S.resSub2)}</p>${go}</div>\n${ord.filter(a=>g[a].length).map(a=>`<h2>${e(names[a])}</h2>\n${g[a].map(k=>card(R[k],l)).join('\n')}`).join('\n')}\n<p><a class="rlink" href="/${l}/">${e(w.all)}</a></p>`));}}
const paths=['',...Object.values(SL).map(x=>x+'/')];
const alts=p=>L.map(l=>`<xhtml:link rel="alternate" hreflang="${l}" href="${U}/${l}/${p}"/>`).join('');
fs.writeFileSync(D+'sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
<url><loc>${U}/</loc><lastmod>${today}</lastmod></url>
${L.map(l=>paths.map(p=>`<url><loc>${U}/${l}/${p}</loc><lastmod>${today}</lastmod>${alts(p)}</url>`).join('\n')).join('\n')}
</urlset>
`);
console.log('pages',L.length*paths.length,'listings',Object.keys(R).length);
