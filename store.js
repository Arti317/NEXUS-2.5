const Store={
  get(k,d){try{const v=JSON.parse(localStorage.getItem('nexus_'+k));return v??d}catch{return d}},
  set(k,v){try{localStorage.setItem('nexus_'+k,JSON.stringify(v))}catch{}
    if(typeof Notifs!=='undefined')Notifs.refresh();if(typeof Sync!=='undefined')Sync.push(k,v)}
};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const Pages={};
