Pages.goals={icon:'🎯',title:'Goals',desc:'Tes objectifs et leur progression.',
render(el){
  const load=()=>Store.get('goals',[{id:1,title:'Terminer NEXUS V1',cat:'Programmation',pct:10}]);
  const draw=()=>{
    const g=load(),save=l=>{Store.set('goals',l);draw()};
    el.innerHTML=`<div class="row"><input id="gt" placeholder="Nouvel objectif" maxlength="120"><input id="gc" placeholder="Catégorie (Sport, École…)" maxlength="30"><button class="btn" id="ga">Add goal</button></div>
    <div class="grid">${g.map(x=>`<div class="card"><h3>${esc(x.cat||'Général')}</h3><div style="font-weight:600;margin-bottom:12px">${esc(x.title)}</div>
      <div class="bar"><i style="width:${x.pct}%"></i></div><div class="row" style="margin:12px 0 0;align-items:center">
      <input type="range" data-r="${x.id}" min="0" max="100" value="${x.pct}" style="flex:1;padding:0"><b>${x.pct}%</b><button class="x" data-d="${x.id}" aria-label="Supprimer">×</button></div></div>`).join('')}</div>`;
    el.querySelector('#ga').onclick=()=>{const v=el.querySelector('#gt').value.trim();if(!v)return;save([...g,{id:Date.now(),title:v,cat:el.querySelector('#gc').value.trim(),pct:0}])};
    el.querySelectorAll('[data-r]').forEach(r=>r.onchange=()=>save(g.map(x=>x.id==r.dataset.r?{...x,pct:+r.value}:x)));
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>save(g.filter(x=>x.id!=b.dataset.d)));
  };draw();}};
