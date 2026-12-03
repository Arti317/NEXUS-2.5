Pages.agenda={icon:'📅',title:'Agenda',desc:'Entraînements, cours, devoirs et rendez-vous.',
view:'week',cur:new Date(),editing:null,
render(el){
  const A=this,CATS=['Entraînement','Cours','Devoir','Rendez-vous','Projet'];
  const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const load=()=>Store.get('events',[]),save=l=>{Store.set('events',l);draw()};
  const on=k=>[...load().filter(e=>e.date===k),...Store.get('tasks',[]).filter(t=>t.date===k&&t.status!=='done').map(t=>({id:'t'+t.id,name:t.title,time:'',dur:0,cat:'Tâche',task:true}))].sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
  const ev=e=>`<div class="item" style="padding:8px 0"><div class="grow"><div class="t">${e.time?`<b>${e.time}</b> `:''}${esc(e.name)}</div><small style="color:var(--muted)">${e.cat}${e.dur?' · '+e.dur+' min':''}</small>${e.desc?`<details><summary>Description</summary><div class="desc">${esc(e.desc)}</div></details>`:''}</div>${e.task?'':`<button class="x" data-e="${e.id}" aria-label="Modifier">✎</button><button class="x" data-d="${e.id}" aria-label="Supprimer">×</button>`}</div>`;
  const shift=n=>{const d=new Date(A.cur);A.view==='month'?d.setMonth(d.getMonth()+n):d.setDate(d.getDate()+n*(A.view==='week'?7:1));A.cur=d;draw()};
  const draw=()=>{
    const c=A.cur,k0=key(c),E=load().find(e=>e.id==A.editing)||{};let body='',label='';
    if(A.view==='day'){label=c.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});const l=on(k0);body=`<div class="card">${l.length?l.map(ev).join(''):'<p class="empty">Rien de prévu ce jour.</p>'}</div>`}
    if(A.view==='week'){const m=new Date(c);m.setDate(m.getDate()-((m.getDay()+6)%7));label='Semaine du '+m.toLocaleDateString('fr-FR',{day:'numeric',month:'long'});
      body='<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">'+[...Array(7)].map((_,i)=>{const d=new Date(m);d.setDate(m.getDate()+i);const l=on(key(d));
      return `<div class="card" style="padding:14px;${key(d)===key(new Date())?'border-color:var(--blue)':''}"><h3>${d.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'})}</h3>${l.map(ev).join('')||'<small class="empty">—</small>'}</div>`}).join('')+'</div>'}
    if(A.view==='month'){const f=new Date(c.getFullYear(),c.getMonth(),1),n=new Date(c.getFullYear(),c.getMonth()+1,0).getDate(),off=(f.getDay()+6)%7;
      label=c.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
      body='<div class="card"><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center">'+['L','M','M','J','V','S','D'].map(x=>`<small style="color:var(--muted)">${x}</small>`).join('')+[...Array(off)].map(()=>'<i></i>').join('')+
      [...Array(n)].map((_,i)=>{const d=new Date(f.getFullYear(),f.getMonth(),i+1),k=key(d),cnt=on(k).length;
      return `<button class="btn ghost" data-g="${k}" style="padding:8px 2px;${k===key(new Date())?'border-color:var(--blue)':''}">${i+1}<div style="font-size:10px;color:var(--blue);min-height:14px">${cnt?'●'.repeat(Math.min(cnt,3)):''}</div></button>`}).join('')+'</div></div>'}
    el.innerHTML=`<div class="row" style="align-items:center"><button class="btn ghost" id="pv" aria-label="Précédent">‹</button><button class="btn ghost" id="td">Aujourd’hui</button><button class="btn ghost" id="nx" aria-label="Suivant">›</button>
      <b style="flex:1;text-transform:capitalize">${label}</b>${['day','week','month'].map(v=>`<button class="btn ${A.view===v?'':'ghost'}" data-v="${v}">${{day:'Jour',week:'Semaine',month:'Mois'}[v]}</button>`).join('')}</div>${body}
      <div class="card" style="margin-top:16px"><h3>${A.editing?'Modifier l’événement':'Nouvel événement'}</h3><div class="row"><input id="en" placeholder="Nom" maxlength="80" value="${esc(E.name||'')}"><input id="ed" type="date" value="${E.date||k0}" style="flex:0"><input id="et" type="time" value="${E.time||''}" style="flex:0">
      <input id="eu" type="number" min="0" value="${E.dur||''}" placeholder="Durée (min)" style="flex:0 0 130px"><select id="ec">${CATS.map(x=>`<option ${x===E.cat?'selected':''}>${x}</option>`).join('')}</select></div>
      <div class="row" style="margin:0"><input id="ex" placeholder="Description (optionnel)" maxlength="160" value="${esc(E.desc||'')}"><button class="btn" id="ea">${A.editing?'Save event':'Add event'}</button>${A.editing?'<button class="btn ghost" id="ecx">Cancel</button>':''}</div></div>`;
    const q=s=>el.querySelector(s);
    q('#pv').onclick=()=>shift(-1);q('#nx').onclick=()=>shift(1);q('#td').onclick=()=>{A.cur=new Date();draw()};
    el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{A.view=b.dataset.v;draw()});
    el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{A.cur=new Date(b.dataset.g+'T12:00');A.view='day';draw()});
    el.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{A.editing=b.dataset.e;draw();q('#en').focus()});
    const cx=q('#ecx');if(cx)cx.onclick=()=>{A.editing=null;draw()};
    el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>save(load().filter(x=>x.id!=b.dataset.d)));
    q('#ea').onclick=()=>{const name=q('#en').value.trim();if(!name||!q('#ed').value)return;
      const o={name,date:q('#ed').value,time:q('#et').value,dur:+q('#eu').value||0,cat:q('#ec').value,desc:q('#ex').value.trim()},id=A.editing;A.editing=null;
      save(id?load().map(e=>e.id==id?{...e,...o}:e):[...load(),{id:Date.now(),...o}])};
  };draw();}};
