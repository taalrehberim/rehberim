(()=>{
'use strict';
const $=id=>document.getElementById(id), root=$('kpssPage');
if(!root)return;
const labels={'3':'Lisans · P3','2':'Ön lisans · P93','1':'Ortaöğretim · P94'};
const norm=s=>String(s||'').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,' ').trim();
const words=(q,s)=>norm(q).split(' ').filter(Boolean).every(w=>s.includes(w));
const fmt=n=>Number(n).toLocaleString('tr-TR',{minimumFractionDigits:5,maximumFractionDigits:5});
const count=n=>Number(n).toLocaleString('tr-TR');
const el=(tag,t,cl)=>{const n=document.createElement(tag);if(t!=null)n.textContent=t;if(cl)n.className=cl;return n};
const stat=(label,value)=>{const n=el('div',null,'kpss-metric');n.append(el('small',label),el('strong',value));return n};
const button=(txt,cb,cls='career-secondary')=>{const b=el('button',txt,cls);b.type='button';b.onclick=cb;return b};
const sum=(rs,i)=>rs.reduce((a,r)=>a+r[i],0);
let data, records=[], groups=[], limit=18, mode='groups', selected='';
const query=new URLSearchParams(location.search);
function setup(d){
 data=d; const groupNames=new Map();
 groups=d.groups.map((g,i)=>({id:String(i),level:g[0],name:g[1],codes:new Set(g[5])}));
 groups.forEach(g=>g.codes.forEach(c=>groupNames.set(c,g)));
 records=d.rows.map(r=>{
  const g=groupNames.get(r[0]); const parts=r[1].split(' / ');const descriptions=r[8].map(c=>d.descriptions[c]).filter(Boolean);
  return {r,group:g,level:r[0][0],city:parts[1]||'',text:norm([r[0],r[1],r[2],g.name,...r[8],...descriptions].join(' ')),descriptions};
 });
 for(const city of [...new Set(records.map(o=>o.city).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'tr'))) $('kpssCity').append(new Option(city,city));
 for(const g of [...groups].sort((a,b)=>a.name.localeCompare(b.name,'tr'))) $('kpssGroup').append(new Option(g.name+' — '+labels[g.level],g.id));
 const lev=query.get('duzey');if(labels[lev])$('kpssLevel').value=lev;
 $('kpssSearch').value=(query.get('bolum')||'').replace(/\s*\(Ön Lisans\)\s*$/i,'');
 if($('kpssSearch').value) mode='groups';
 for(const id of ['kpssSearch','kpssCity','kpssLevel','kpssSort','kpssGroup']){
  $(id).addEventListener(id==='kpssSearch'?'input':'change',()=>{limit=18;if(id==='kpssGroup'){selected=$('kpssGroup').value;mode=selected?'rows':'groups'}if(id==='kpssLevel'){const g=groups.find(g=>g.id===selected);if(g&&g.level!==$('kpssLevel').value&&$('kpssLevel').value){selected='';$('kpssGroup').value=''}}render()});
 }
 $('kpssGroups').onclick=()=>{mode='groups';selected='';$('kpssGroup').value='';limit=18;render()};
 $('kpssRows').onclick=()=>{mode='rows';limit=18;render()};
 $('kpssReset').onclick=()=>{for(const id of ['kpssSearch','kpssCity','kpssLevel','kpssGroup'])$(id).value='';$('kpssSort').value='count';mode='groups';selected='';limit=18;render()};
 $('kpssMore').onclick=()=>{limit+=18;render()};
 $('kpssLoading').hidden=true; $('kpssControls').hidden=false; render();
}
function filtered(){
 const q=$('kpssSearch').value,lev=$('kpssLevel').value,city=$('kpssCity').value;
 return records.filter(o=>(!lev||o.level===lev)&&(!city||o.city===city)&&(!selected||o.group.id===selected)&&words(q,o.text));
}
function sortItems(items){
 const s=$('kpssSort').value;
 return items.sort((a,b)=>s==='min'?a.lo-b.lo||b.n-a.n:s==='max'?b.hi-a.hi||b.n-a.n:s==='az'?a.name.localeCompare(b.name,'tr'):b.n-a.n||a.lo-b.lo);
}
function render(){
 const matches=filtered(),rs=matches.map(o=>o.r),total=sum(rs,3),placed=sum(rs,4);
 $('kpssStats').replaceChildren(stat('Filtrelenen kontenjan',count(total)),stat('Yerleşen aday',count(placed)),stat('Kadro kodu',count(rs.length)),stat('Doluluk',total?Math.round(placed/total*100)+'%':'—'));
 $('kpssGroups').setAttribute('aria-pressed',String(mode==='groups'));$('kpssRows').setAttribute('aria-pressed',String(mode==='rows'));
 let items;
 if(mode==='groups'){
  const by=new Map();for(const o of matches){if(!by.has(o.group.id))by.set(o.group.id,[]);by.get(o.group.id).push(o.r)}
  items=groups.filter(g=>by.has(g.id)).map(g=>{const r=by.get(g.id);return {g,rs:r,name:g.name,n:sum(r,3),lo:Math.min(...r.map(x=>x[6])),hi:Math.max(...r.map(x=>x[7]))}});
 }else items=matches.map(o=>({o,name:o.r[1],n:o.r[3],lo:o.r[6],hi:o.r[7]}));
 sortItems(items); const out=$('kpssResults');out.replaceChildren();
 $('kpssCount').textContent=count(items.length)+(mode==='groups'?' bölüm grubu':' kadro kaydı')+' · '+count(Math.min(limit,items.length))+' gösteriliyor';
 if(!items.length)out.append(el('p','Aramana uygun kayıt bulunamadı. Farklı bir bölüm adı, nitelik kodu veya il dene. Bu, bölümün hiçbir kamu ataması olmadığı anlamına gelmez.','career-empty'));
 for(const item of items.slice(0,limit))out.append(mode==='groups'?groupCard(item):rowCard(item));
 $('kpssMore').hidden=items.length<=limit;
}
function metrics(n,lo,hi){const m=el('div',null,'kpss-cardstats');m.append(stat('Kontenjan',count(n)),stat('En düşük',fmt(lo)),stat('En yüksek',fmt(hi)));return m}
function groupCard(i){
 const a=el('article',null,'kpss-card');a.append(el('span',labels[i.g.level],'career-tag'),el('h3',i.name),metrics(i.n,i.lo,i.hi),el('p',count(i.rs.length)+' farklı ÖSYM kodu','muted'));
 a.append(button('Kurum ve kadroları incele',()=>{selected=i.g.id;$('kpssGroup').value=selected;mode='rows';limit=18;render();$('kpssResults').scrollIntoView({block:'start',behavior:'smooth'})}));
 return a;
}
function rowCard(i){
 const {o}=i,r=o.r,a=el('article',null,'kpss-card');a.append(el('span',labels[o.level],'career-tag'),el('h3',o.group.name),el('p',r[1],'kpss-inst'),el('p',r[2]+' · ÖSYM kodu '+r[0],'muted'),metrics(i.n,i.lo,i.hi));
 const detail=el('details');detail.append(el('summary','Nitelikler ve yerleşme bilgisi'),el('p','Yerleşen: '+r[4]+' · Boş: '+r[5]),el('p','Nitelik kodları: '+(r[8].join(', ')||'—')));
 for(const c of r[8])if(data.descriptions[c])detail.append(el('p',c+' — '+data.descriptions[c]));
 const link=el('a','Ek koşullar için ÖSYM kılavuzu ↗');link.href='https://www.osym.gov.tr/kpss-20262-bazi-kamu-kurum-ve-kuruluslarinin-kadro-ve-pozisyonlarina-yerlestirme-yapmak-icin-tercih-kilavuzu-ve-tablolar';link.target='_blank';link.rel='noopener';detail.append(link);a.append(detail);return a;
}
let started=false;
async function start(){if(started||root.hidden)return;started=true;try{const res=await fetch('kpss-2026-2.json');if(!res.ok)throw Error();setup(await res.json())}catch{ $('kpssLoading').textContent='Veriler yüklenemedi. Sayfayı yenileyerek tekrar deneyin.';started=false}}
start();window.addEventListener('hashchange',start);window.addEventListener('popstate',start);
})();
