Pages.stats={icon:'📊',title:'Statistics',desc:'Tes données transformées en progression visible.',
render(el){
  const tasks=Store.get('tasks',[]),goals=Store.get('goals',[]),ses=Store.get('sessions',[]),proj=Store.get('projects',[]);
  const day=d=>d.toISOString().slice(0,10),now=new Date();
  const days=[...Array(7)].map((_,i)=>{const d=new Date(now);d.setDate(d.getDate()-6+i);return d});
  const dayData=days.map(d=>tasks.filter(t=>t.doneAt&&day(new Date(t.doneAt))===day(d)).length);
  const mon=d=>{const m=new Date(d);m.setHours(0,0,0,0);m.setDate(m.getDate()-((m.getDay()+6)%7));return m.getTime()};
  const weeks=[...Array(6)].map((_,i)=>{const d=new Date(now);d.setDate(d.getDate()-7*(5-i));return mon(d)});
  const weekData=weeks.map(w=>ses.filter(s=>mon(s.date)===w).length);
  const chart=(data,labels,title)=>{const max=Math.max(...data,1),w=100/data.length;
    return `<div class="card"><h3>${title}</h3><svg viewBox="0 0 300 140" role="img" aria-label="${title}" style="width:100%">${data.map((v,i)=>{const h=v/max*100;
      return `<g><title>${labels[i]} : ${v}</title><rect x="${i*(300/data.length)+6}" y="${110-h}" width="${300/data.length-12}" height="${h}" rx="4" fill="#246BFF" opacity="${v?1:.25}"/>
      <text x="${i*(300/data.length)+(300/data.length)/2}" y="${105-h}" text-anchor="middle" fill="#EAF0FA" font-size="11">${v||''}</text>
      <text x="${i*(300/data.length)+(300/data.length)/2}" y="128" text-anchor="middle" fill="#8A97AD" font-size="10">${labels[i]}</text></g>`}).join('')}</svg></div>`};
  const num=(v,l)=>`<div class="card"><h3>${l}</h3><div class="big">${v}</div></div>`;
  const mins=ses.reduce((a,s)=>a+(+s.min||0),0),km=ses.reduce((a,s)=>a+(+s.km||0),0);
  const avg=goals.length?Math.round(goals.reduce((a,g)=>a+g.pct,0)/goals.length):0;
  el.innerHTML=`<div class="grid">${num(tasks.filter(t=>t.status==='done').length+' / '+tasks.length,'Tâches terminées')}${num(avg+' %','Progression moyenne des objectifs')}
    ${num(ses.length,'Séances')}${num(Math.floor(mins/60)+'h'+String(mins%60).padStart(2,'0'),'Temps d’entraînement')}${num(km.toFixed(1)+' km','Distance totale')}${num(proj.filter(p=>p.status==='progress').length,'Projets en cours')}</div>
    <div class="grid" style="margin-top:16px">${chart(dayData,days.map(d=>d.toLocaleDateString('fr-FR',{weekday:'short'})),'Tasks completed — 7 jours')}${chart(weekData,weeks.map(w=>new Date(w).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'})),'Training frequency — 6 semaines')}</div>`;}};
