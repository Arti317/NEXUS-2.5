Pages.athlete={icon:'🏃',title:'Athlete',desc:'Records personnels et séances.',
render(el){
  const defPR={'100 m':'','200 m':'','400 m':'','800 m':'','1000 m':'3:21.81','Triple saut':''};
  const draw=()=>{
    const pr=Store.get('prs',defPR),s=Store.get('sessions',[]);
    el.innerHTML=`<div class="grid"><div class="card"><h3>Personal records</h3><table>${Object.entries(pr).map(([k,v])=>`<tr><th>${esc(k)}</th><td><input data-p="${esc(k)}" value="${esc(v)}" placeholder="—" style="width:110px" aria-label="Record ${esc(k)}"></td><td style="width:32px"><button class="x" data-rm="${esc(k)}" aria-label="Supprimer ${esc(k)}">×</button></td></tr>`).join('')}</table><div class="row" style="margin:12px 0 0"><input id="pne" placeholder="Nouvelle épreuve (ex. 1500 m)" maxlength="30"><button class="btn" id="pna">Add event</button></div></div>
    <div class="card"><h3>Nouvelle séance</h3><div class="row" style="flex-direction:column"><select id="st"><option>Sprint</option><option>Demi-fond</option><option>Sauts</option><option>Musculation</option><option>Récupération</option></select>
    <input id="sd" type="date"><input id="sm" type="number" min="0" placeholder="Durée (min)"><input id="sk" type="number" min="0" step="0.1" placeholder="Distance (km)"><input id="sc" placeholder="Commentaire" maxlength="160"><button class="btn" id="sa">Add training</button></div></div></div>
    <div class="card" style="margin-top:16px"><h3>Historique — ${s.length} séance${s.length>1?'s':''}, ${s.reduce((a,x)=>a+(+x.min||0),0)} min</h3>
    ${s.length?s.map(x=>`<div class="item"><div class="grow"><b>${esc(x.type)}</b> <small style="color:var(--muted)">${x.date?new Date(x.date).toLocaleDateString('fr-FR'):''}</small><div style="color:var(--muted)">${esc(x.com||'')}</div></div><span class="tag">${x.min||0} min</span><span class="tag">${x.km||0} km</span><button class="x" data-d="${x.id}" aria-label="Supprimer">×</button></div>`).join(''):'<p class="empty">Aucune séance enregistrée.</p>'}</div>`;
    el.querySelectorAll('[data-p]').forEach(i=>i.onchange=()=>{const old=pr[i.dataset.p],v=i.value.trim();pr[i.dataset.p]=v;Store.set('prs',pr);if(v&&v!==old&&typeof Notifs!=='undefined')Notifs.push('Nouveau record '+i.dataset.p+' : '+v)});
    const addEv=()=>{const n=el.querySelector('#pne').value.trim();if(!n||Object.keys(pr).some(k=>k.toLowerCase()===n.toLowerCase()))return;pr[n]='';Store.set('prs',pr);draw()};
    el.querySelector('#pna').onclick=addEv;el.querySelector('#pne').onkeydown=e=>{if(e.key==='Enter')addEv()};
    el.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{if(!confirm('Supprimer l’épreuve '+b.dataset.rm+' et son record ?'))return;delete pr[b.dataset.rm];Store.set('prs',pr);draw()});
    el.querySelector('#sa').onclick=()=>{const q=id=>el.querySelector(id).value;
      Store.set('sessions',[{id:Date.now(),type:q('#st'),date:q('#sd')?new Date(q('#sd')).getTime():Date.now(),min:q('#sm'),km:q('#sk'),com:q('#sc')},...s]);draw()};
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{Store.set('sessions',s.filter(x=>x.id!=b.dataset.d));draw()});
  };draw();}};
