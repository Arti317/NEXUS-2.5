Pages.tasks={icon:'✅',title:'Tasks',desc:'Ce que tu dois faire, par priorité.',
render(el){
  const load=()=>Store.get('tasks',[]);
  const draw=()=>{
    const t=load(),ord={critical:0,high:1,medium:2,low:3};
    t.sort((a,b)=>(a.status==='done')-(b.status==='done')||ord[a.prio]-ord[b.prio]);
    el.innerHTML=`<div class="row"><input id="tt" placeholder="Nouvelle tâche" maxlength="120">
      <select id="tp"><option value="low">Low</option><option value="medium" selected>Medium</option><option value="high">High</option><option value="critical">Critical</option></select>
      <input id="td" type="date" style="flex:0"><button class="btn" id="ta">Add task</button></div>
      <div class="card">${t.length?t.map(x=>`<div class="item ${x.status==='done'?'done':''}"><input type="checkbox" data-c="${x.id}" ${x.status==='done'?'checked':''} aria-label="Terminée">
      <div class="grow"><div class="t">${esc(x.title)}</div><small style="color:var(--muted)">${x.date||''}</small></div>
      <button class="tag" data-s="${x.id}">${x.status==='doing'?'En cours':x.status==='done'?'Terminée':'À faire'}</button>
      <span class="tag p-${x.prio}">${x.prio}</span><button class="x" data-d="${x.id}" aria-label="Supprimer">×</button></div>`).join(''):'<p class="empty">Aucune tâche. Ajoutes-en une ci-dessus.</p>'}</div>`;
    const save=l=>{Store.set('tasks',l);draw()};
    el.querySelector('#ta').onclick=()=>{const v=el.querySelector('#tt').value.trim();if(!v)return;
      save([...load(),{id:Date.now(),title:v,prio:el.querySelector('#tp').value,date:el.querySelector('#td').value,status:'todo'}])};
    el.querySelector('#tt').onkeydown=e=>{if(e.key==='Enter')el.querySelector('#ta').click()};
    el.querySelectorAll('[data-c]').forEach(b=>b.onchange=()=>save(load().map(x=>x.id==b.dataset.c?{...x,status:b.checked?'done':'todo',doneAt:b.checked?Date.now():null}:x)));
    el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>save(load().map(x=>x.id==b.dataset.s?{...x,status:{todo:'doing',doing:'done',done:'todo'}[x.status],doneAt:x.status==='doing'?Date.now():null}:x)));
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>save(load().filter(x=>x.id!=b.dataset.d)));
  };draw();}};
