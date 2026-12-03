Pages.projects={icon:'📁',title:'Projects',desc:'Tous tes projets, leur avancement et leurs échéances.',
filter:'all',open:null,
render(el){
  const P=this,load=()=>Store.get('projects',[]),save=l=>{Store.set('projects',l);draw()};
  const ST={progress:'In progress',done:'Terminé',paused:'En pause',idea:'Idée'};
  const draw=()=>{
    const all=load(),cur=all.find(x=>x.id===P.open);
    if(cur){
      el.innerHTML=`<button class="btn ghost" id="back">← Projects</button>
      <div class="card" style="margin-top:16px"><div class="row"><input id="pn" value="${esc(cur.name)}" maxlength="80"><select id="ps">${Object.entries(ST).map(([k,v])=>`<option value="${k}" ${cur.status===k?'selected':''}>${v}</option>`).join('')}</select><input id="pd" type="date" value="${cur.deadline||''}" style="flex:0"></div>
      <div class="bar"><i style="width:${cur.pct}%"></i></div><div class="row" style="margin:12px 0;align-items:center"><input id="pr" type="range" min="0" max="100" value="${cur.pct}" style="flex:1;padding:0"><b>${cur.pct}%</b></div>
      <h3>Description</h3><textarea id="pdesc" rows="4" style="width:100%;margin-bottom:12px" maxlength="1000">${esc(cur.desc||'')}</textarea>
      <h3>Notes</h3><textarea id="pnote" rows="4" style="width:100%;margin-bottom:12px" maxlength="2000">${esc(cur.notes||'')}</textarea>
      <h3>Liens (un par ligne)</h3><textarea id="plinks" rows="3" style="width:100%;margin-bottom:12px">${esc((cur.links||[]).join('\n'))}</textarea>
      <div style="margin-bottom:12px">${(cur.links||[]).filter(l=>/^https?:\/\//.test(l)).map(l=>`<a href="${esc(l)}" target="_blank" rel="noopener" style="color:var(--blue);display:block">${esc(l)}</a>`).join('')}</div>
      <button class="btn" id="psave">Save project</button> <button class="btn ghost" id="pdel">Delete</button></div>`;
      el.querySelector('#back').onclick=()=>{P.open=null;draw()};
      el.querySelector('#pdel').onclick=()=>{P.open=null;save(all.filter(x=>x.id!==cur.id))};
      const q=s=>el.querySelector(s);
      q('#psave').onclick=()=>save(all.map(x=>x.id===cur.id?{...x,name:q('#pn').value.trim()||x.name,status:q('#ps').value,deadline:q('#pd').value,pct:+q('#pr').value,desc:q('#pdesc').value,notes:q('#pnote').value,links:q('#plinks').value.split('\n').map(s=>s.trim()).filter(Boolean),modified:Date.now()}:x));
      return;
    }
    const list=all.filter(x=>P.filter==='all'||x.status===P.filter);
    el.innerHTML=`<div class="row"><input id="pnew" placeholder="Nom du projet" maxlength="80"><button class="btn" id="padd">Add project</button></div>
    <div class="row">${[['all','Tous'],...Object.entries(ST)].map(([k,v])=>`<button class="btn ${P.filter===k?'':'ghost'}" data-f="${k}">${v}</button>`).join('')}</div>
    <div class="grid">${list.length?list.map(x=>`<div class="card" data-o="${x.id}" style="cursor:pointer"><h3>${ST[x.status]}</h3><div style="font-weight:600;margin-bottom:12px">${esc(x.name)}</div><div class="bar"><i style="width:${x.pct}%"></i></div>
      <div style="display:flex;justify-content:space-between;margin-top:10px;color:var(--muted);font-size:13px"><span>${x.pct}%</span><span>${x.deadline?'Deadline '+x.deadline:'Sans deadline'}</span></div>
      <div style="color:var(--muted);font-size:12px;margin-top:4px">Modifié le ${new Date(x.modified).toLocaleDateString('fr-FR')}</div></div>`).join(''):'<p class="empty">Aucun projet ici. Crée-en un ci-dessus.</p>'}</div>`;
    el.querySelector('#padd').onclick=()=>{const v=el.querySelector('#pnew').value.trim();if(!v)return;save([...all,{id:Date.now(),name:v,status:'progress',pct:0,deadline:'',desc:'',notes:'',links:[],modified:Date.now()}])};
    el.querySelector('#pnew').onkeydown=e=>{if(e.key==='Enter')el.querySelector('#padd').click()};
    el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{P.filter=b.dataset.f;draw()});
    el.querySelectorAll('[data-o]').forEach(c=>c.onclick=()=>{P.open=+c.dataset.o;draw()});
  };draw();}};
