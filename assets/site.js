(()=>{
const P=document.body.dataset.page,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const OMNI='https://trux-ai-workspace.trux.website/',CODE='https://trux-code.trux.website/';
const links=[['Home','/','home'],['TruX-Omni','/omni','omni'],['TruX-Code','/code','code'],['About Us','/about','about'],['Newsroom','https://technology.trux.website/','']];
document.body.insertAdjacentHTML('afterbegin',`<header class="hdr"><div class="wrap nv"><a class="brand" href="/" aria-label="TruX-Technology home"><img src="/icon-48.svg" width="30" height="30" alt="">TruX</a><nav id="nav" aria-label="Main">${links.map(([n,h,k])=>`<a href="${h}"${k===P?' class="on"':''}>${n}</a>`).join('')}<a class="mob" href="${OMNI}">Launch TruX-Omni ↗</a><a class="mob" href="${CODE}">Launch TruX-Code ↗</a></nav><div class="nact"><a class="btn sm cd" href="${CODE}">TruX-Code ↗</a><a class="btn sm pri" href="${OMNI}">TruX-Omni ↗</a><button id="mb" aria-label="Menu" aria-expanded="false"><i></i><i></i></button></div></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer class="wrap ftr"><div>© 2026 TruX-Technology</div><nav><a href="${OMNI}">Launch TruX-Omni</a><a href="${CODE}">Launch TruX-Code</a><a href="https://technology.trux.website/">Newsroom</a><a href="/about">About Us</a><a href="https://privacy.trux.website">Privacy</a><a href="https://www.linkedin.com/in/trux-technology-89a2a9454/" rel="me noopener">LinkedIn</a><a href="mailto:trux-technology@trux.website?subject=TruX%20Support">Support</a></nav></footer>`);
const nav=$('#nav'),mb=$('#mb');
const setMenu=o=>{nav.classList.toggle('o',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>setMenu(!nav.classList.contains('o'));
nav.onclick=e=>{if(e.target.closest('a'))setMenu(false)};
const feed=$('#feed');
if(feed){
const O='https://technology.trux.website';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=v=>{try{const u=new URL(String(v??''),O+'/');return u.origin===O?u.href:null}catch{return null}};
const card=s=>{const u=url(s.url);if(!u||!String(s.headline??'').trim())return'';const d=new Date(s.datePublished),ok=!isNaN(d);return`<a class="card ncard" href="${esc(u)}"><div class="nmeta"><span>${esc(s.category||'Update')}</span><time>${ok?new Intl.DateTimeFormat(undefined,{year:'numeric',month:'short',day:'numeric'}).format(d):''}</time></div><h3>${esc(s.headline)}</h3><p>${esc(s.description||'Read the full update in the newsroom.')}</p></a>`};
const load=async()=>{try{const r=await fetch(O+'/data/news-index.json',{cache:'no-store'});if(!r.ok)throw 0;const a=await r.json();if(!Array.isArray(a))throw 0;const c=a.sort((x,y)=>new Date(y.datePublished)-new Date(x.datePublished)).slice(0,3).map(card).filter(Boolean);feed.innerHTML=c.length?c.join(''):'<p class="empty">No stories published yet. Check the newsroom soon.</p>'}catch{feed.innerHTML='<p class="empty">The live feed is unavailable right now. Open the newsroom for current updates.</p>'}};
load();
}
})();
