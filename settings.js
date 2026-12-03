function applyTheme(){document.documentElement.style.setProperty('--blue',Store.get('settings',{}).accent||'#246BFF')}
Pages.settings={icon:'⚙️',title:'Settings',desc:'Profil, apparence et données.',
render(el){
  const s=Store.get('settings',{}),u=Sync.user;
  el.innerHTML=`<div class="grid"><div class="card"><h3>Profil</h3><div class="row" style="flex-direction:column"><input id="sn" value="${esc(s.name||'')}" placeholder="Nom affiché" maxlength="40" aria-label="Nom affiché">
    <small style="color:var(--muted)">${u?esc(u.email)+' · synchronisé':'Mode local · aucune synchronisation'}</small><button class="btn" id="ss">Save profile</button></div></div>
    <div class="card"><h3>Couleur principale</h3><div class="row" style="align-items:center"><input id="sc" type="color" value="${s.accent||'#246bff'}" style="padding:2px;width:56px;height:40px" aria-label="Couleur"><button class="btn ghost" id="scr">Reset color</button></div></div>
    <div class="card"><h3>Données</h3><div class="row"><button class="btn ghost" id="sx">Export JSON</button>${u?'<button class="btn ghost" id="sl">Logout</button>':''}</div></div></div>`;
  const q=i=>el.querySelector(i),set=o=>{Store.set('settings',{...Store.get('settings',{}),...o});applyTheme();Auth.render()};
  q('#ss').onclick=()=>{const name=q('#sn').value.trim();set({name});if(u)u.updateProfile({displayName:name}).catch(()=>{});q('#ss').textContent='Saved ✓'};
  q('#sc').onchange=e=>set({accent:e.target.value});
  q('#scr').onclick=()=>{set({accent:''});q('#sc').value='#246bff'};
  q('#sx').onclick=()=>{const d={};Object.keys(localStorage).filter(k=>k.startsWith('nexus_')).forEach(k=>{try{d[k.slice(6)]=JSON.parse(localStorage.getItem(k))}catch{}});
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));a.download='nexus-export.json';a.click();URL.revokeObjectURL(a.href)};
  const l=q('#sl');if(l)l.onclick=()=>Sync.logout();
}};
