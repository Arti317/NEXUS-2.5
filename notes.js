Pages.notes={icon:'📝',title:'Notes',desc:'Garde tes idées et cherche-les instantanément.',
render(el){
  let editing=null,term='';
  const load=()=>Store.get('notes',[]),save=l=>{Store.set('notes',l)};
  el.innerHTML=`<div class="card" style="margin-bottom:16px"><div class="row"><input id="nt" placeholder="Titre" maxlength="80"><input id="ng" placeholder="Tags (séparés par des virgules)" maxlength="80"></div>
    <textarea id="nc" rows="4" placeholder="Contenu" style="width:100%;margin-bottom:12px" maxlength="4000"></textarea><button class="btn" id="ns">Save note</button> <button class="btn ghost" id="nx" hidden>Cancel</button></div>
    <div class="row"><input id="nq" type="search" placeholder="Rechercher une note, un tag…"></div><div class="grid" id="nl"></div>`;
  const q=s=>el.querySelector(s);
  const list=()=>{
    const t=term.toLowerCase(),n=load().filter(x=>!t||(x.title+' '+x.content+' '+x.tags.join(' ')).toLowerCase().includes(t)).sort((a,b)=>b.date-a.date);
    q('#nl').innerHTML=n.length?n.map(x=>`<div class="card"><h3>${new Date(x.date).toLocaleDateString('fr-FR')}</h3><div style="font-weight:600;margin-bottom:6px">${esc(x.title||'Sans titre')}</div>
      <div style="white-space:pre-wrap;color:var(--muted);margin-bottom:10px">${esc(x.content)}</div>${x.tags.map(g=>`<span class="tag">#${esc(g)}</span> `).join('')}
      <div style="margin-top:10px"><button class="btn ghost" data-e="${x.id}">Edit</button> <button class="x" data-d="${x.id}" aria-label="Supprimer">×</button></div></div>`).join(''):'<p class="empty">Aucune note trouvée.</p>';
    el.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const x=load().find(n=>n.id==b.dataset.e);editing=x.id;q('#nt').value=x.title;q('#nc').value=x.content;q('#ng').value=x.tags.join(', ');q('#nx').hidden=false;q('#nt').focus()});
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{save(load().filter(x=>x.id!=b.dataset.d));list()});
  };
  const reset=()=>{editing=null;q('#nt').value=q('#nc').value=q('#ng').value='';q('#nx').hidden=true};
  q('#ns').onclick=()=>{const title=q('#nt').value.trim(),content=q('#nc').value.trim();if(!title&&!content)return;
    const tags=q('#ng').value.split(',').map(s=>s.trim().replace(/^#/,'')).filter(Boolean),all=load();
    save(editing?all.map(x=>x.id===editing?{...x,title,content,tags}:x):[...all,{id:Date.now(),title,content,tags,date:Date.now()}]);reset();list()};
  q('#nx').onclick=reset;q('#nq').oninput=e=>{term=e.target.value;list()};list();}};
