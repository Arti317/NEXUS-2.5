const stubs={ai:['🤖','AI Lab','NEXUS 3.0']};
for(const k in stubs){const[i,t,v]=stubs[k];Pages[k]={icon:i,title:t,desc:'Module prévu dans '+v+'.',render(el){el.innerHTML=`<div class="stub">${t} arrive dans ${v}.</div>`}}}
const order=['dashboard','agenda','tasks','goals','athlete','stats','projects','ai','notes','settings'];
const nav=document.getElementById('nav'),side=document.getElementById('sidebar');
nav.innerHTML=order.map(k=>`<a href="#${k}" data-k="${k}" class="${k==='ai'?'ai':''}">${Pages[k].icon} <span>${Pages[k].title}</span></a>`).join('');
const tabs=['dashboard','tasks','agenda','athlete'],tb=document.getElementById('tabbar');
tb.innerHTML=tabs.map(k=>`<a href="#${k}" data-k="${k}"><span class="ico">${Pages[k].icon}</span>${Pages[k].title}</a>`).join('')+'<button id="more" aria-label="Menu"><span class="ico">☰</span>Menu</button>';
const drawer=o=>{side.classList.toggle('open',o);document.body.classList.toggle('drawer',o)};
function go(){
  const k=Pages[location.hash.slice(1)]?location.hash.slice(1):'dashboard',p=Pages[k];
  document.getElementById('title').textContent=p.title;document.getElementById('desc').textContent=p.desc;
  nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.k===k));
  p.render(document.getElementById('view'));drawer(false);tb.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.k===k));document.getElementById('more').classList.toggle('on',!tabs.includes(k));document.title='NEXUS — '+p.title;
}
addEventListener('hashchange',go);
document.getElementById('more').onclick=()=>drawer(!side.classList.contains('open'));
document.getElementById('scrim').onclick=()=>drawer(false);
applyTheme();go();Sync.init();
