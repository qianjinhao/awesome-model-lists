const {items,releases,strings,updated,taskKeys}=ATLAS;
const $=id=>document.getElementById(id), langs=['en','zh','ja','es'];
const params=new URLSearchParams(location.search);
let L=Math.max(0,langs.indexOf(params.get('lang'))),view=params.get('by')||'tasks';
if(!['tasks','models','dates'].includes(view))view='tasks';
const T=k=>strings[k]?.[L]||k;
let filter=params.get('filter')||'all',kind=params.get('kind')||'kind',order=params.get('order')||'order';
const models=[...new Set(items.flatMap(x=>x.models))].sort((a,b)=>a.localeCompare(b));
const kinds=['kind','examples','tools','skills','research'];
if(!kinds.includes(kind))kind='kind';
if(order!=='latest')order='order';
const opts=()=>view==='dates'?['launch','created']:['all',...(view==='tasks'?taskKeys:models)];
if(!opts().includes(filter))filter=opts()[0];
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
function link(url,cls,text){const a=el('a',cls,text);a.target='_blank';a.rel='noopener noreferrer';a.href=url;return a}
function url(){
 const p=new URLSearchParams({lang:langs[L],by:view,filter});
 if(kind!=='kind')p.set('kind',kind);
 if(order==='latest')p.set('order',order);
 if($('q').value)p.set('q',$('q').value);
 if(location.protocol!=='file:')history.replaceState(null,'','?'+p);
}
const icons={
 tasks:'M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z',
 models:'M1 6l9-5 9 5-9 5zM1 10l9 5 9-5M1 14l9 5 9-5',
 dates:'M10 5v5l4 2M19 10a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
 film:'M2 4h11v12H2zM13 8l5-3v10l-5-3',
 image:'M2 2h16v16H2zM2 15l6-6 4 4 2-2 4 4M13 6h1',
 play:'M6 5h8q3 0 4 6l1 5q-1 3-6-2H7q-5 5-6 2l1-5q1-6 4-6M4 10h5M6.5 7.5v5M13 10h1M15 8h1',
 space:'M10 1l8 4v10l-8 4-8-4V5zM2 5l8 5 8-5M10 10v9',
 world:'M1 10h18M10 1q-9 9 0 18 9-9 0-18M19 10a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
 web:'M2 2h16v16H2zM2 7h16M7 7v11',
 code:'M6 5l-5 5 5 5M14 5l5 5-5 5M12 2L8 18',
 audio:'M2 8v4M6 4v12M10 1v18M14 6v8M18 7v6',
 office:'M3 2h14v16H3zM7 7h6M7 11h5',
 robots:'M2 6h16v11H2zM10 6V2M6 11h1M13 11h1',
 show:'M10 1Q10 10 19 10Q10 10 10 19Q10 10 1 10Q10 10 10 1Z'
};
function icon(id){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 s.setAttribute('width','17');s.setAttribute('height','17');s.setAttribute('viewBox','0 0 20 20');s.setAttribute('aria-hidden','true');
 s.innerHTML='<path fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" d="'+icons[id]+'"/>';return s
}
const colors=[['#eee9ff','#5b35ac'],['#ffeadf','#a63c15'],['#dff5ef','#146451'],['#e2eaff','#234caa'],['#eaf6cf','#456010'],['#ffebf5','#9b3069']];
function card(x){
 const a=link(x.url,'card'),tags=el('div','tags'),chip=el('span','chip',T(x.task));
 const [bg,fg]=colors[taskKeys.indexOf(x.task)%colors.length];
 chip.style.setProperty('--bg',bg);chip.style.setProperty('--fg',fg);
 chip.prepend(icon(x.task));tags.append(chip,el('span','',T(x.kind)));
 const info=el('div','info');info.append(el('span','',x.repo),el('strong','','↗'));
 a.append(tags,el('h3','',x.name),el('p','',x.desc[L]),info);return a
}
function grid(rows){const g=el('div','grid');for(const x of rows)g.append(card(x));$('results').append(g)}
function render(){
 url();const out=$('results');out.replaceChildren();
 const terms=$('q').value.trim().toLowerCase().split(/\s+/);
 const rows=items.filter(x=>{
 const hay=[x.name,x.repo,...x.models,...x.desc,...strings[x.task],...strings[x.kind]].join(' ').toLowerCase();
 return (kind==='kind'||x.kind===kind)&&terms.every(t=>hay.includes(t))&&(view==='dates'||filter==='all'||(view==='models'?x.models.includes(filter):x.task===filter))
 });
 let count=rows.length;
 if(view==='dates'&&filter==='launch'){
 const seen=new Set();
 for(const [date,name,source,ids] of releases){
 const found=ids.map(id=>rows.find(x=>x.id===id)).filter(Boolean);
 if(!found.length)continue;
 const h=el('div','month');h.append(el('time','',date),el('h2','',name),link(source,'',T('source')+' ↗'));
 out.append(h);grid(found);found.forEach(x=>seen.add(x.id))
 }count=seen.size
 }else if(view==='dates'){
 rows.sort((a,b)=>b.created.localeCompare(a.created));
 for(const month of new Set(rows.map(x=>x.created.slice(0,7)))){
 out.append(el('h2','month',month));
 const group=rows.filter(x=>x.created.startsWith(month)),g=el('div','grid');
 for(const x of group){const c=card(x);c.querySelector('.tags span:last-child').textContent=x.created;g.append(c)}out.append(g)
 }
 }else{if(order==='latest')rows.sort((a,b)=>b.created.localeCompare(a.created));grid(rows)}
 $('count').textContent=count?count+' '+T('collections'):T('empty');
}
function select(keys,active,action,label){
 const s=el('select');s.setAttribute('aria-label',T(label));for(const k of keys)s.add(new Option(T(k),k));s.value=active;
 s.onchange=()=>{action(s.value);render()};return s
}
function buttons(id,keys,current,action){
 const container=$(id);container.replaceChildren();
 for(const k of keys){const b=el('button',k===current?'on':'',T(k));if(id==='nav')b.prepend(icon(k));
 b.setAttribute('aria-pressed',String(k===current));b.onclick=()=>{action(k);setup();$(id).children[keys.indexOf(k)].focus({preventScroll:true})};container.append(b)}
}
function setup(){
 document.documentElement.lang=['en','zh-Hans','ja','es'][L];$('lang').value=langs[L];
 document.title='AI Collection Atlas · '+T('headline');
 for(const k of ['star','headline','intro'])$(k).textContent=T(k);
 $('meta').textContent=items.length+' '+T('collections')+'   /   '+taskKeys.length+' '+T('topic')+'   /   4 '+T('langs');
 $('reset').textContent=T('clear');$('q').placeholder=T('find');$('q').setAttribute('aria-label',T('find'));
 $('back').textContent='↑ '+T('back');$('about').textContent=T('reviewed')+' '+updated+' · '+T('policy')+' '+T('call');
 $('submit').textContent=$('suggest').textContent='+ '+T('suggest');
 buttons('nav',['tasks','models','dates'],view,k=>{view=k;filter=opts()[0]});
 const more=$('more');more.replaceChildren();$('filters').replaceChildren();
 if(view==='models')more.append(select(opts(),filter,k=>filter=k,'by'));
 else buttons('filters',opts(),filter,k=>filter=k);
 more.append(select(kinds,kind,k=>kind=k,'kind'));
 if(view!=='dates')more.append(select(['order','latest'],order,k=>order=k,'order'));
 else more.append(el('small','',T(filter==='launch'?'note':'repoNote')));
 render()
}
$('q').value=params.get('q')||'';$('q').oninput=render;
$('lang').onchange=()=>{L=langs.indexOf($('lang').value);setup()};
$('reset').onclick=()=>{$('q').value='';filter=opts()[0];kind='kind';order='order';setup()};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!['INPUT','SELECT'].includes(e.target.tagName)){e.preventDefault();$('q').focus()}});
setup();
