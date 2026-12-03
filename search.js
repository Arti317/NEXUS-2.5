const Search={
  norm:s=>String(s).toLowerCase().replace(/\s+/g,''),
  items(){
    const L=[],add=(type,label,sub,page,extra='')=>L.push({type,label,sub,page,hay:this.norm(label+sub+extra)});
    Store.get('tasks',[]).forEach(t=>add('Task',t.title,t.date||'','tasks'));
    Store.get('goals',[]).forEach(g=>add('Goal',g.title,(g.cat||'')+' · '+g.pct+'%','goals'));
    Store.get('projects',[]).forEach(p=>add('Project',p.name,p.deadline||'','projects',(p.desc||'')+(p.notes||'')));
    Store.get('notes',[]).forEach(n=>add('Note',n.title||n.content.slice(0,40),n.tags.map(t=>'#'+t).join(' '),'notes',n.content));
    Store.get('events',[]).forEach(e=>add('Event',e.name,e.date+' '+(e.time||''),'agenda',e.cat+(e.desc||'')));
    Store.get('sessions',[]).forEach(s=>add('Training',s.type,s.com||'','athlete'));
    Object.entries(Store.get('prs',{})).forEach(([k,v])=>{if(v)add('Record',k,v,'athlete')});
    return L;
  },
  open(){this.box.hidden=false;this.inp.value='';this.run();this.inp.focus()},
  close(){this.box.hidden=true},
  run(){
    const q=this.norm(this.inp.value),r=q?this.items().filter(i=>i.hay.includes(q)).slice(0,12):[];
    this.res.innerHTML=r.length?r.map(i=>`<a href="#${i.page}" data-p="${i.page}"><span class="tag">${i.type}</span><span>${esc(i.label)}</span><small>${esc(i.sub)}</small></a>`).join(''):`<p class="empty">${q?'Aucun résultat.':'Tape pour chercher une tâche, un projet, une note, un record…'}</p>`;
    this.res.querySelectorAll('a').forEach(a=>a.onclick=()=>{this.close();if(location.hash.slice(1)===a.dataset.p)go()});
  },
  init(){
    this.box=document.createElement('div');this.box.id='so';this.box.hidden=true;
    this.box.innerHTML='<div class="sbox"><input id="sq" type="search" placeholder="Rechercher dans NEXUS…" aria-label="Recherche"><div id="sr"></div></div>';
    document.body.appendChild(this.box);this.inp=this.box.querySelector('#sq');this.res=this.box.querySelector('#sr');
    this.inp.oninput=()=>this.run();
    this.inp.onkeydown=e=>{if(e.key==='Enter'){const a=this.res.querySelector('a');if(a)a.click()}};
    this.box.onclick=e=>{if(e.target===this.box)this.close()};
    document.getElementById('sbtn').onclick=()=>this.open();
    document.addEventListener('keydown',e=>{
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();this.box.hidden?this.open():this.close()}
      if(e.key==='Escape')this.close()});
  }
};
Search.init();
