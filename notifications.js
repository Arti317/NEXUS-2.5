const Notifs={
  push(msg){Store.set('notif_log',[{id:'log-'+Date.now(),msg},...Store.get('notif_log',[])].slice(0,20))},
  list(){
    const seen=Store.get('notif_seen',[]),today=new Date().toLocaleDateString('sv'),soon=new Date(Date.now()+7*864e5).toLocaleDateString('sv'),out=[];
    Store.get('tasks',[]).filter(t=>t.status!=='done').forEach(t=>{
      if(t.date&&t.date<today)out.push({id:`t-${t.id}-late`,msg:'En retard : '+t.title});
      else if(t.date===today)out.push({id:`t-${t.id}-today`,msg:'Échéance aujourd’hui : '+t.title});
      if(t.prio==='critical')out.push({id:`t-${t.id}-crit`,msg:'Tâche urgente : '+t.title})});
    Store.get('projects',[]).forEach(p=>{
      if(p.status==='done')out.push({id:`p-${p.id}-done`,msg:'Projet terminé : '+p.name});
      else if(p.deadline&&p.deadline>=today&&p.deadline<=soon)out.push({id:`p-${p.id}-dl`,msg:`Deadline proche : ${p.name} (${p.deadline})`})});
    Store.get('goals',[]).filter(g=>g.pct>=100).forEach(g=>out.push({id:'g-'+g.id,msg:'Objectif atteint : '+g.title}));
    Store.get('notif_log',[]).forEach(l=>out.push(l));
    return out.filter(n=>!seen.includes(n.id));
  },
  dismiss(ids){Store.set('notif_seen',[...Store.get('notif_seen',[]),...ids].slice(-300))},
  refresh(){
    const l=this.list(),b=document.getElementById('badge'),p=document.getElementById('npanel');if(!b)return;
    b.hidden=!l.length;b.textContent=l.length>9?'9+':l.length;
    if(!p.hidden)this.draw(l);
  },
  draw(l){
    const p=document.getElementById('npanel');
    p.innerHTML=l.length?l.map(n=>`<div class="item"><div class="grow">${esc(n.msg)}</div><button class="x" data-n="${esc(n.id)}" aria-label="Ignorer">×</button></div>`).join('')+'<button class="btn ghost" id="nclear" style="width:100%;margin-top:8px">Tout effacer</button>':'<p class="empty">Aucune notification.</p>';
    p.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{this.dismiss([b.dataset.n]);this.refresh()});
    const c=p.querySelector('#nclear');if(c)c.onclick=()=>{this.dismiss(l.map(n=>n.id));this.refresh()};
  }
};
document.getElementById('bell').onclick=e=>{e.stopPropagation();const p=document.getElementById('npanel');p.hidden=!p.hidden;if(!p.hidden)Notifs.draw(Notifs.list())};
document.addEventListener('click',e=>{const p=document.getElementById('npanel');if(!p.hidden&&!p.contains(e.target))p.hidden=true});
Notifs.refresh();setInterval(()=>Notifs.refresh(),60000);
